import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import {
  ArrowDown,
  Check,
  Copy,
  FileText,
  Mail,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
} from 'lucide-react';
import type {
  ChatBotConfig,
  ChatState,
  FeedbackRating,
  Message,
  Suggestion,
} from '../types/widget';
import { MessageStatus } from './MessageStatus';
import { Avatar } from './Avatar';
import { InlineText, Markdown } from './Markdown';
import {
  copyText,
  formatClockTime,
  formatDayLabel,
  isSameDay,
  readableTextColor,
} from '../utils/helper';

interface MessageListProps {
  messages: Message[];
  config: ChatBotConfig;
  chatState: ChatState;
  /** A suggestion chip was picked */
  onSuggestion: (message: Message) => void;
  /** Send a failed message again */
  onRetry: (message: Message) => void;
  onRate: (messageId: string, rating: FeedbackRating) => void;
  /** Suggestion chips are offered until the visitor writes something */
  showSuggestions: boolean;
  /** The chat is closed: no suggestions or rating changes */
  ended: boolean;
}

// Messages from the same sender within this gap share one name / avatar.
const GROUP_GAP_MS = 5 * 60 * 1000;

type Sender = 'user' | 'ai' | 'operator' | 'bot' | 'system';

const senderOf = (m: Message): Sender =>
  m.from === 'user'
    ? 'user'
    : m.from === 'ai'
      ? 'ai'
      : m.from === 'operator'
        ? 'operator'
        : m.from === 'agent'
          ? 'bot'
          : 'system';

// Same speaker: same kind, and for the team the same person.
const sameSpeaker = (a: Message, b: Message) =>
  senderOf(a) === senderOf(b) &&
  (senderOf(a) !== 'operator' || a.meta?.author_id === b.meta?.author_id);

export function MessageList({
  messages,
  config,
  chatState,
  onSuggestion,
  onRetry,
  onRate,
  showSuggestions,
  ended,
}: MessageListProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const atBottomRef = useRef(true);
  const [showJump, setShowJump] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const scrollToBottom = (behavior: ScrollBehavior = 'smooth') => {
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior });
  };

  // First render of a conversation: jump straight to the end.
  useLayoutEffect(() => {
    scrollToBottom('auto');
  }, []);

  // Follow new messages when the visitor is at the bottom or just wrote;
  // otherwise offer a "new messages" button instead of yanking the view.
  const lastMessage = messages[messages.length - 1];
  useEffect(() => {
    if (atBottomRef.current || lastMessage?.from === 'user') {
      scrollToBottom();
    } else if (lastMessage) {
      setShowJump(true);
    }
    // Only new messages (or the typing bubble) move the view, not edits
    // such as a rating.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [messages.length, lastMessage?.id, chatState.isTyping]);

  const onScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const atBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 48;
    atBottomRef.current = atBottom;
    if (atBottom) setShowJump(false);
  };

  const handleCopy = async (message: Message) => {
    if (await copyText(message.content)) {
      setCopiedId(message.id ?? null);
      setTimeout(() => setCopiedId((id) => (id === message.id ? null : id)), 1500);
    }
  };

  const handleSuggestionClick = (suggestion: Suggestion) => {
    onSuggestion({
      from: 'user',
      content: suggestion.message || suggestion.label,
      type: 'text',
      timestamp: Date.now(),
      status: 'sent',
    });
  };

  const userText = readableTextColor(config.color);
  const lastReplyId = [...messages]
    .reverse()
    .find((m) => m.from === 'ai' || m.from === 'operator')?.id;

  const renderFile = (message: Message): ReactNode => {
    const file = message.file!;
    if (file.type?.startsWith('image/')) {
      return (
        <a href={file.url} target="_blank" rel="noopener noreferrer" className="block">
          <img
            src={file.url}
            alt={file.name || 'Image'}
            loading="lazy"
            className="max-w-full w-60 rounded-2xl border border-black/5"
          />
        </a>
      );
    }
    if (file.type?.startsWith('audio/')) {
      return (
        <audio controls preload="metadata" className="max-w-[240px] h-10">
          <source src={file.url} type={file.type} />
          <a href={file.url}>Download audio</a>
        </audio>
      );
    }
    return (
      <a
        href={file.url}
        target="_blank"
        rel="noopener noreferrer"
        download
        className="flex items-center gap-2 px-3 py-2.5 rounded-2xl border border-gray-200 bg-white hover:bg-gray-50 text-sm transition-colors max-w-[240px]"
      >
        <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-gray-100 text-gray-600 flex-shrink-0">
          <FileText className="w-4 h-4" />
        </span>
        <span className="truncate text-gray-800 font-medium">
          {file.name || 'Download file'}
        </span>
      </a>
    );
  };

  const items: ReactNode[] = [];
  messages.forEach((message, index) => {
    const prev = messages[index - 1];
    const next = messages[index + 1];
    const sender = senderOf(message);

    if (!prev || !isSameDay(prev.timestamp, message.timestamp)) {
      items.push(
        <div
          key={`day-${message.id ?? index}`}
          className="flex items-center gap-3 py-1 text-[11px] font-medium text-gray-400"
        >
          <span className="flex-1 h-px bg-gray-100" />
          {formatDayLabel(message.timestamp)}
          <span className="flex-1 h-px bg-gray-100" />
        </div>
      );
    }

    // Notes from the server, e.g. "Email updated successfully"
    if (sender === 'system') {
      items.push(
        <div
          key={message.id || index}
          className="text-center text-xs text-gray-500 px-6 animate-fade-in"
        >
          {message.content}
        </div>
      );
      return;
    }

    const startsGroup =
      !prev ||
      !sameSpeaker(prev, message) ||
      message.timestamp - prev.timestamp > GROUP_GAP_MS ||
      !isSameDay(prev.timestamp, message.timestamp);
    const endsGroup =
      !next ||
      !sameSpeaker(next, message) ||
      next.timestamp - message.timestamp > GROUP_GAP_MS ||
      !isSameDay(next.timestamp, message.timestamp);

    const isUser = sender === 'user';
    const hasFile = !!message.file?.url;
    const isText = !hasFile;
    const authorName = message.meta?.author_name || 'Support team';
    const canRate =
      !!message.id &&
      isText &&
      (sender === 'ai' || sender === 'operator');
    const feedback = message.meta?.feedback as FeedbackRating | undefined;
    const isLatestReply = message.id === lastReplyId;

    if (isUser) {
      items.push(
        <div
          key={message.id || index}
          className={`flex flex-col items-end ${startsGroup ? 'mt-3' : ''} animate-fade-in`}
        >
          {hasFile ? (
            renderFile(message)
          ) : (
            <div
              className={`max-w-[85%] px-3.5 py-2.5 rounded-[20px] whitespace-pre-wrap break-words ${
                endsGroup ? 'rounded-br-md' : ''
              }`}
              style={{ backgroundColor: config.color, color: userText }}
            >
              <InlineText text={message.content || ''} />
            </div>
          )}
          {message.channel === 'email' && (
            <span className="mt-1 inline-flex items-center gap-1 text-[11px] text-gray-400">
              <Mail className="w-3 h-3" /> Sent by email
            </span>
          )}
          {(endsGroup || message.status === 'failed') && (
            <div className="mt-1 px-1">
              <MessageStatus
                status={message.status}
                timestamp={message.timestamp}
                align="end"
                onRetry={
                  message.status === 'failed'
                    ? () => onRetry(message)
                    : undefined
                }
              />
            </div>
          )}
        </div>
      );
      return;
    }

    const actions =
      isText && sender !== 'bot' ? (
        <>
                  <ActionButton
                    label={copiedId === message.id ? 'Copied' : 'Copy'}
                    onClick={() => handleCopy(message)}
                  >
                    {copiedId === message.id ? (
                      <Check className="w-3.5 h-3.5 text-green-600" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </ActionButton>
                  {canRate && (
                    <>
                      <ActionButton
                        label="Helpful"
                        pressed={feedback === 'like'}
                        disabled={ended}
                        onClick={() => onRate(message.id!, 'like')}
                      >
                        <ThumbsUp
                          className="w-3.5 h-3.5"
                          style={
                            feedback === 'like'
                              ? { color: config.color, fill: 'currentColor' }
                              : undefined
                          }
                        />
                      </ActionButton>
                      <ActionButton
                        label="Not helpful"
                        pressed={feedback === 'dislike'}
                        disabled={ended}
                        onClick={() => onRate(message.id!, 'dislike')}
                      >
                        <ThumbsDown
                          className="w-3.5 h-3.5"
                          style={
                            feedback === 'dislike'
                              ? { color: '#dc2626', fill: 'currentColor' }
                              : undefined
                          }
                        />
                      </ActionButton>
                    </>
                  )}
        </>
      ) : null;
    // Shown under the bubble at the end of a group, and on rated replies
    const inlineActions = endsGroup || !!feedback;

    // From the AI, a team member or the chatbot's welcome
    items.push(
      <div
        key={message.id || index}
        className={`group flex items-end gap-2 ${startsGroup ? 'mt-3' : ''} animate-fade-in`}
      >
        <div className="w-7 flex-shrink-0">
          {endsGroup && (
            <Avatar
              ai={sender === 'ai'}
              brand={sender === 'bot'}
              name={sender === 'operator' ? authorName : config.name}
              src={message.meta?.author_avatar}
              color={config.color}
            />
          )}
        </div>
        <div className="flex flex-col items-start min-w-0 max-w-[85%]">
          {startsGroup && (
            <div className="mb-1 px-1 flex items-center gap-1.5 text-xs text-gray-500">
              <span className="font-medium text-gray-700 truncate">
                {sender === 'operator' ? authorName : config.name}
              </span>
              {sender === 'ai' && (
                <span
                  className="inline-flex items-center gap-0.5 px-1.5 py-px rounded-full bg-gray-100 text-[10px] font-semibold uppercase tracking-wide text-gray-600"
                  title="This reply was written by AI"
                >
                  <Sparkles className="w-2.5 h-2.5" /> AI
                </span>
              )}
              {sender === 'operator' && (
                <span className="text-[11px] text-gray-400">Support</span>
              )}
            </div>
          )}

          <div className="relative min-w-0 max-w-full">
            {hasFile ? (
              renderFile(message)
            ) : (
              <div
                className={`px-3.5 py-2.5 rounded-[20px] bg-gray-100 text-gray-900 break-words min-w-0 max-w-full ${
                  endsGroup ? 'rounded-bl-md' : ''
                }`}
              >
                <Markdown text={message.content || ''} />
              </div>
            )}
            {/* Mid-group: a floating toolbar on hover, so it takes no space */}
            {actions && !inlineActions && (
              <div className="absolute -bottom-3 right-2 z-10 flex items-center gap-0.5 rounded-full bg-white px-1 text-gray-400 shadow-sm ring-1 ring-black/5 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
                {actions}
              </div>
            )}
          </div>

          {message.channel === 'email' && (
            <span className="mt-1 px-1 inline-flex items-center gap-1 text-[11px] text-gray-400">
              <Mail className="w-3 h-3" /> Replied by email
            </span>
          )}

          {inlineActions && (
            <div className="mt-1 px-1 flex items-center gap-0.5 h-6 text-gray-400">
              {endsGroup && (
                <span className="text-[11px] mr-1.5">
                  {formatClockTime(message.timestamp)}
                </span>
              )}
              {actions && (
                <div
                  className={`flex items-center gap-0.5 transition-opacity ${
                    isLatestReply || feedback
                      ? 'opacity-100'
                      : 'opacity-0 group-hover:opacity-100 focus-within:opacity-100'
                  }`}
                >
                  {actions}
                </div>
              )}
            </div>
          )}
          {feedback && isLatestReply && (
            <span className="px-1 text-[11px] text-gray-400 animate-fade-in">
              Thanks for your feedback!
            </span>
          )}
        </div>
      </div>
    );
  });

  const hasUserMessage = messages.some((m) => m.from === 'user');

  return (
    <div className="relative flex-1 min-h-0">
      <div
        ref={scrollRef}
        onScroll={onScroll}
        className="h-full overflow-y-auto overscroll-contain px-4 pt-4 pb-3 space-y-1 text-[14px] leading-relaxed"
        role="log"
        aria-live="polite"
        aria-relevant="additions"
      >
        {items}

        {showSuggestions && !ended && !hasUserMessage && !!config.suggestions?.length && (
          <div className="flex flex-col items-end gap-1.5 pt-3 animate-fade-in">
            {config.suggestions.map((suggestion, index) => (
              <button
                key={index}
                type="button"
                className="max-w-[85%] rounded-full border-[1.5px] bg-white px-3.5 py-1.5 text-sm font-medium text-gray-800 text-left transition-colors hover:bg-gray-50"
                style={{ borderColor: config.color }}
                onClick={() => handleSuggestionClick(suggestion)}
              >
                {suggestion.label}
              </button>
            ))}
          </div>
        )}

        {chatState.isTyping && (
          <div className="flex items-end gap-2 mt-3 animate-fade-in">
            <Avatar ai color={config.color} />
            <div
              className="px-4 py-3 rounded-[20px] rounded-bl-md bg-gray-100 flex items-center gap-1"
              role="status"
              aria-label="Typing"
            >
              <span className="typing-dot" />
              <span className="typing-dot [animation-delay:0.15s]" />
              <span className="typing-dot [animation-delay:0.3s]" />
            </div>
          </div>
        )}
      </div>

      {showJump && (
        <button
          type="button"
          onClick={() => {
            scrollToBottom();
            setShowJump(false);
          }}
          className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-medium text-gray-700 shadow-md ring-1 ring-black/5 hover:bg-gray-50 animate-fade-in"
        >
          <ArrowDown className="w-3.5 h-3.5" /> New messages
        </button>
      )}
    </div>
  );
}

function ActionButton({
  label,
  onClick,
  pressed,
  disabled,
  children,
}: {
  label: string;
  onClick: () => void;
  pressed?: boolean;
  disabled?: boolean;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-pressed={pressed}
      title={label}
      disabled={disabled}
      className="p-1 rounded-md hover:bg-gray-100 hover:text-gray-700 transition-colors disabled:pointer-events-none disabled:opacity-60"
    >
      {children}
    </button>
  );
}
