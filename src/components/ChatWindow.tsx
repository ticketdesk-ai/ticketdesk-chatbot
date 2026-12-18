import { useState } from 'react';
import { AlertCircle, X } from 'lucide-react';
import type {
  Message,
  ChatSession,
  ChatState,
  ChatBotConfig,
  CustomerProfile,
} from '../types/widget';
import { Header } from './Header';
import { MessageList } from './MessageList';
import { MessageInput } from './MessageInput';
import { RecentChats } from './RecentChats';
import { EmailWarning } from './EmailWarning';
import { Z_INDEX } from '../lib/config';
import { windowPositionClasses } from '../lib/position';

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
  onStartNewChat: () => void;
  onEndChat: () => void;
  onLoadSession: (sessionId: string) => void;
  onGetRecentChats: () => void;
  onUpdateProfile: (profile: CustomerProfile) => void;
  errorMessage: string | null;
  setErrorMessage: (value: string | null) => void;
  onClose: () => void;
  onToggleMaximize: () => void;
  onSendMessage: (message: Message) => void;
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
  onStartNewChat,
  onEndChat,
  onLoadSession,
  onGetRecentChats,
  onUpdateProfile,
  errorMessage,
  setErrorMessage,
  onClose,
  onToggleMaximize,
  onSendMessage,
}: ChatWindowProps) {
  const [currentView, setCurrentView] = useState<'chat' | 'recent-chats'>(
    'chat'
  );
  if (!isOpen) return null;

  const windowClasses = inline
    ? 'relative w-full h-full min-h-0'
    : isMaximized
    ? 'fixed inset-4 w-auto h-auto max-w-none max-h-none min-h-0'
    : `fixed ${windowPositionClasses(config.position)} w-[400px] max-w-[calc(100vw-3rem)] h-[75vh] max-h-[800px] min-h-[400px]`;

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

  const handleProfileUpdate = (profile: CustomerProfile) => {
    onUpdateProfile(profile);
    setCurrentView('chat');
  };

  // Nudge for an email after a couple of messages, unless the chatbot
  // doesn't collect email or a contact form is already on screen.
  const asksForEmail = config.fields?.includes('email');
  const hasEmailWarning =
    asksForEmail &&
    selectedSession &&
    !selectedSession.email &&
    !messages.some((m) => m.type === 'form') &&
    messages.filter((m) => m.from === 'user').length > 1;

  return (
    <div
      role="dialog"
      aria-label={config.name}
      style={inline ? undefined : { zIndex: Z_INDEX }}
      className={`${windowClasses} bg-white flex flex-col ${inline ? '' : 'rounded-lg shadow-2xl animate-slide-up'}`}
    >
      <Header
        inline={inline}
        onClose={onClose}
        onToggleMaximize={onToggleMaximize}
        isMaximized={isMaximized}
        isConnected={isConnected}
        chatState={chatState}
        currentView={currentView}
        onBackToChat={() => setCurrentView('chat')}
        onStartNewChat={handleStartNewChat}
        onEndChat={onEndChat}
        onViewRecentChats={handleViewRecentChats}
        config={config}
      />

      {currentView === 'chat' && (
        <>
          <MessageList
            messages={messages}
            onFormSubmit={handleProfileUpdate}
            config={config}
            chatState={chatState}
            onSendMessage={onSendMessage}
          />

          {hasEmailWarning && (
            <EmailWarning config={config} onFormSubmit={handleProfileUpdate} />
          )}

          {errorMessage && (
            <div
              role="alert"
              className="px-6 py-3 bg-red-100 text-sm border-t border-red-200 text-red-800 flex items-center gap-2 text-left"
            >
              <AlertCircle className="h-4 w-4 flex-shrink-0 text-red-600" />
              <span className="flex-1">{errorMessage}</span>
              <button
                type="button"
                onClick={() => setErrorMessage(null)}
                aria-label="Dismiss"
                className="p-1 rounded hover:bg-red-200 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )}

          <MessageInput
            chatbotId={chatbotId}
            sessionId={sessionId}
            config={config}
            onSendMessage={onSendMessage}
            onError={setErrorMessage}
          />
        </>
      )}

      {currentView === 'recent-chats' && (
        <RecentChats
          sessions={sessions}
          currentSessionId={sessionId}
          onLoadSession={handleLoadSession}
          config={config}
        />
      )}
    </div>
  );
}
