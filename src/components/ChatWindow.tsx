import { useEffect, useState } from 'react';
import { AlertCircle, X } from 'lucide-react';
import type {
  Message,
  ChatSession,
  ChatState,
  ChatBotConfig,
  CustomerProfile,
  FeedbackRating,
  ProfileField,
} from '../types/widget';
import { Header } from './Header';
import { MessageList } from './MessageList';
import { MessageInput } from './MessageInput';
import { RecentChats } from './RecentChats';
import { Z_INDEX } from '../lib/config';
import { windowPositionClasses } from '../lib/position';
import { readableTextColor } from '../utils/helper';

interface ChatWindowProps {
  chatbotId: string;
  /** Fills its container on a page instead of floating over it */
  inline?: boolean;
  isOpen: boolean;
  isMaximized: boolean;
  isConnected: boolean;
  config: ChatBotConfig;
  messages: Message[];
  sessions: ChatSession[];
  chatState: ChatState;
  sessionId: string | null;
  selectedSession: ChatSession | null;
  missingFields: ProfileField[];
  isJoining: boolean;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onStartNewChat: () => void;
  onEndChat: () => void;
  onLoadSession: (sessionId: string) => void;
  onGetRecentChats: () => void;
  onRate: (messageId: string, rating: FeedbackRating) => void;
  onTyping: () => void;
  errorMessage: string | null;
  setErrorMessage: (value: string | null) => void;
  onClose: () => void;
  onToggleMaximize: () => void;
  onSendMessage: (message: Message, profile?: CustomerProfile) => boolean;
}

export function ChatWindow({
  chatbotId,
  inline,
  isOpen,
  isMaximized,
  isConnected,
  config,
  messages,
  sessions,
  chatState,
  sessionId,
  selectedSession,
  missingFields,
  isJoining,
  soundEnabled,
  onToggleSound,
  onStartNewChat,
  onEndChat,
  onLoadSession,
  onGetRecentChats,
  onRate,
  onTyping,
  errorMessage,
  setErrorMessage,
  onClose,
  onToggleMaximize,
  onSendMessage,
}: ChatWindowProps) {
  const [currentView, setCurrentView] = useState<'chat' | 'recent-chats'>(
    'chat'
  );
  const [confirmEnd, setConfirmEnd] = useState(false);
  const [prefill, setPrefill] = useState<{ text: string; nonce: number } | null>(
    null
  );

  // A different conversation was opened: drop the pending confirmation
  useEffect(() => setConfirmEnd(false), [sessionId]);

  if (!isOpen) return null;

  const ended = selectedSession?.state === 'resolved';

  const windowClasses = inline
    ? 'relative w-full h-full min-h-0'
    : isMaximized
      ? 'fixed inset-4 w-auto h-auto max-w-none max-h-none min-h-0 rounded-2xl'
      : `fixed ${windowPositionClasses(config.position)} w-[400px] max-w-[calc(100vw-3rem)] h-[min(720px,calc(100vh-8rem))] min-h-[420px] rounded-2xl`;
  // Phones: the chat takes the whole screen
  const mobileClasses = inline
    ? ''
    : 'max-sm:inset-0 max-sm:w-full max-sm:max-w-none max-sm:h-full max-sm:min-h-0 max-sm:rounded-none';

  const handleViewRecentChats = () => {
    setCurrentView('recent-chats');
    onGetRecentChats();
  };

  const handleLoadSession = (id: string) => {
    onLoadSession(id);
    setCurrentView('chat');
  };

  const handleStartNewChat = () => {
    onStartNewChat();
    setCurrentView('chat');
  };

  // Suggestions send right away, unless contact details are still needed:
  // then the text goes into the composer, next to the form.
  const handleSuggestion = (message: Message) => {
    if (missingFields.length) {
      setPrefill({ text: message.content, nonce: Date.now() });
      return;
    }
    onSendMessage(message);
  };

  const buttonText = readableTextColor(config.color);

  return (
    <div
      role="dialog"
      aria-label={config.name}
      style={inline ? undefined : { zIndex: Z_INDEX }}
      className={`${windowClasses} ${mobileClasses} bg-white flex flex-col overflow-hidden ${
        inline ? '' : 'shadow-[0_12px_48px_rgba(0,0,0,0.18)] ring-1 ring-black/5 animate-slide-up'
      }`}
    >
      <Header
        inline={inline}
        onClose={onClose}
        onToggleMaximize={onToggleMaximize}
        isMaximized={isMaximized}
        isConnected={isConnected}
        chatState={chatState}
        currentView={currentView}
        ended={ended}
        soundEnabled={soundEnabled}
        onToggleSound={onToggleSound}
        onBackToChat={() => setCurrentView('chat')}
        onStartNewChat={handleStartNewChat}
        onEndChat={() => setConfirmEnd(true)}
        onViewRecentChats={handleViewRecentChats}
        config={config}
      />

      {currentView === 'chat' && (
        <>
          <MessageList
            // Fresh scroll position for each conversation
            key={sessionId ?? 'new'}
            messages={messages}
            config={config}
            chatState={chatState}
            onSuggestion={handleSuggestion}
            onRetry={(message) => onSendMessage(message)}
            onRate={onRate}
            showSuggestions={!isJoining}
            ended={ended}
          />

          {errorMessage && (
            <div
              role="alert"
              className="mx-3 mb-2 px-3 py-2 rounded-xl bg-red-50 text-sm text-red-800 flex items-center gap-2 animate-fade-in"
            >
              <AlertCircle className="h-4 w-4 flex-shrink-0 text-red-600" />
              <span className="flex-1">{errorMessage}</span>
              <button
                type="button"
                onClick={() => setErrorMessage(null)}
                aria-label="Dismiss"
                className="p-1 rounded-full hover:bg-red-100 transition-colors"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          )}

          <MessageInput
            chatbotId={chatbotId}
            sessionId={sessionId}
            config={config}
            onSendMessage={onSendMessage}
            onTyping={onTyping}
            onError={setErrorMessage}
            missingFields={missingFields}
            ended={ended}
            isJoining={isJoining}
            onStartNewChat={handleStartNewChat}
            prefill={prefill}
          />
        </>
      )}

      {currentView === 'recent-chats' && (
        <RecentChats
          sessions={sessions}
          currentSessionId={sessionId}
          onLoadSession={handleLoadSession}
          onStartNewChat={handleStartNewChat}
          config={config}
        />
      )}

      {confirmEnd && (
        <div
          className="absolute inset-0 z-50 flex items-end sm:items-center justify-center bg-black/30 p-4 animate-fade-in"
          onClick={() => setConfirmEnd(false)}
        >
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="td-end-title"
            className="w-full max-w-xs rounded-2xl bg-white p-5 shadow-xl animate-pop-in"
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => e.key === 'Escape' && setConfirmEnd(false)}
          >
            <h4 id="td-end-title" className="text-base font-semibold text-gray-900">
              End this chat?
            </h4>
            <p className="mt-1 text-sm text-gray-600">
              The conversation will be closed. You can start a new chat any time.
            </p>
            <div className="mt-4 flex gap-2">
              <button
                type="button"
                autoFocus
                onClick={() => setConfirmEnd(false)}
                className="flex-1 rounded-xl border border-gray-200 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  onEndChat();
                  setConfirmEnd(false);
                }}
                className="flex-1 rounded-xl px-3 py-2 text-sm font-medium hover:opacity-90"
                style={{ backgroundColor: config.color, color: buttonText }}
              >
                End chat
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
