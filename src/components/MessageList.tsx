import { useEffect, useRef, type ReactNode } from 'react';
import { Circle } from 'lucide-react';
import type {
  ChatBotConfig,
  ChatState,
  CustomerProfile,
  Message,
  Suggestion,
} from '../types/widget';
import { MessageStatus } from './MessageStatus';
import { DynamicForm } from './DynamicForm';

interface MessageListProps {
  messages: Message[];
  onFormSubmit: (data: CustomerProfile) => void;
  config: ChatBotConfig;
  chatState: ChatState;
  onSendMessage: (message: Message) => void;
}

const URL_PATTERN = /(https?:\/\/[^\s<>"')]+[^\s<>"').,;:!?])/g;

// Renders plain text with URLs as links. React escapes everything else.
function linkify(text: string): ReactNode[] {
  return text.split(URL_PATTERN).map((part, i) =>
    i % 2 === 1 ? (
      <a
        key={i}
        href={part}
        target="_blank"
        rel="noopener noreferrer nofollow"
        className="underline underline-offset-2 break-all"
      >
        {part}
      </a>
    ) : (
      part
    )
  );
}

export function MessageList({
  messages,
  onFormSubmit,
  config,
  chatState,
  onSendMessage,
}: MessageListProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, chatState.isTyping]);

  const handleSuggestionClick = (suggestion: Suggestion) => {
    onSendMessage({
      from: 'user',
      content: suggestion.message || suggestion.label,
      type: 'text',
      timestamp: Date.now(),
      status: 'sent',
    });
  };

  const renderMessageContent = (message: Message) => {
    if (message.file?.url) {
      const isImage = message.file.type?.startsWith('image/');
      const isAudio = message.file.type?.startsWith('audio/');

      if (isImage) {
        return (
          <a href={message.file.url} target="_blank" rel="noopener noreferrer">
            <img
              src={message.file.url}
              alt={message.file.name || 'Image'}
              loading="lazy"
              className="max-w-full w-64 rounded-lg"
            />
          </a>
        );
      }
      if (isAudio) {
        return (
          <audio controls preload="metadata" className="max-w-[240px]">
            <source src={message.file.url} type={message.file.type} />
            <a href={message.file.url}>Download audio</a>
          </audio>
        );
      }
      return (
        <a
          href={message.file.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:text-blue-800 underline break-all"
          download
        >
          {message.file.name || 'Download file'}
        </a>
      );
    }

    if (message.type === 'form') {
      return (
        <>
          <span>{message.content}</span>
          <DynamicForm
            onSubmit={onFormSubmit}
            config={config}
            fields={message.fields}
          />
        </>
      );
    }

    return linkify(message.content || '');
  };

  return (
    <div
      className="flex-1 overflow-y-auto p-6 space-y-4"
      role="log"
      aria-live="polite"
      aria-relevant="additions"
    >
      {!!config.suggestions?.length && (
        <div className="flex flex-wrap gap-2">
          {config.suggestions.map((suggestion, index) => (
            <button
              key={index}
              type="button"
              className="rounded-full border bg-white px-3 py-1.5 text-sm text-gray-700 transition-colors hover:bg-gray-100"
              onClick={() => handleSuggestionClick(suggestion)}
            >
              {suggestion.label}
            </button>
          ))}
        </div>
      )}

      {messages.map((message, index) => {
        const isUser = message.from === 'user';
        const isBubble = message.type === 'text' || message.type === 'form';
        return (
          <div
            key={message.id || index}
            className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
          >
            <div className="flex flex-col gap-1 max-w-[85%] min-w-0">
              <div
                className={`rounded-2xl whitespace-pre-wrap break-words ${
                  isBubble
                    ? isUser
                      ? 'p-4 bg-gray-100 text-gray-800 rounded-br-sm'
                      : 'p-4 text-white rounded-bl-sm'
                    : ''
                }`}
                style={
                  !isUser && isBubble
                    ? { backgroundColor: config.color }
                    : undefined
                }
              >
                {renderMessageContent(message)}
              </div>

              {message.channel === 'email' && (
                <span className={`px-2 text-[11px] text-gray-500 ${isUser ? 'text-right' : ''}`}>
                  by email
                </span>
              )}
              <div className="px-2">
                <MessageStatus
                  status={isUser ? message.status : undefined}
                  timestamp={message.timestamp}
                  align={isUser ? 'end' : 'start'}
                  onRetry={
                    message.status === 'failed'
                      ? () => onSendMessage(message)
                      : undefined
                  }
                />
              </div>
            </div>
          </div>
        );
      })}

      {chatState.isTyping && (
        <div
          className="inline-flex items-center gap-1 text-white px-3 py-2 rounded-full"
          style={{ backgroundColor: config.color }}
          aria-label="Typing"
        >
          <Circle className="size-2 animate-bounce [animation-delay:-0.2s] stroke-none fill-current" />
          <Circle className="size-2 animate-bounce [animation-delay:-0.1s] stroke-none fill-current" />
          <Circle className="size-2 animate-bounce stroke-none fill-current" />
        </div>
      )}

      <div ref={messagesEndRef} />
    </div>
  );
}
