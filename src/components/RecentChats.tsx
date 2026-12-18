import { MessageCircle, User, Bot } from 'lucide-react';
import type { ChatBotConfig, ChatSession } from '../types/widget';

interface RecentChatsProps {
  sessions: ChatSession[];
  currentSessionId: string | null;
  onLoadSession: (sessionId: string) => void;
  config: ChatBotConfig;
}

const formatDate = (timestamp: number) => {
  const date = new Date(timestamp);
  const diffInHours = (Date.now() - date.getTime()) / (1000 * 60 * 60);

  if (diffInHours < 24) {
    return date.toLocaleTimeString(undefined, {
      hour: 'numeric',
      minute: '2-digit',
    });
  }
  if (diffInHours < 24 * 7) {
    return date.toLocaleDateString(undefined, { weekday: 'short' });
  }
  return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
};

const STATE_STYLES: Record<string, { label: string; className: string }> = {
  open: { label: 'Open', className: 'text-green-700 bg-green-100' },
  unresolved: { label: 'Open', className: 'text-green-700 bg-green-100' },
  pending: { label: 'Pending', className: 'text-yellow-700 bg-yellow-100' },
  resolved: { label: 'Resolved', className: 'text-gray-600 bg-gray-100' },
};

export function RecentChats({
  sessions,
  currentSessionId,
  onLoadSession,
  config,
}: RecentChatsProps) {
  if (sessions.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-gray-500">
        <MessageCircle className="h-12 w-12 mb-4 opacity-50" />
        <p>No recent chats found</p>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto divide-y">
      {sessions.map((session) => {
        const fromUser = session.last_message_from === 'user';
        const state = STATE_STYLES[session.state] ?? {
          label: session.state,
          className: 'text-gray-600 bg-gray-100',
        };
        const isCurrent = session.session_id === currentSessionId;
        return (
          <button
            type="button"
            key={session.session_id}
            onClick={() => onLoadSession(session.session_id)}
            aria-current={isCurrent || undefined}
            className={`w-full flex items-center gap-3 p-4 hover:bg-gray-50 transition-colors text-left ${
              isCurrent ? 'bg-gray-50' : ''
            }`}
          >
            <div className="flex-shrink-0">
              {fromUser ? (
                <User className="h-8 w-8 text-gray-400" />
              ) : (
                <Bot className="h-8 w-8" style={{ color: config.color }} />
              )}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex justify-start items-center gap-3 mb-1">
                <span className="font-medium truncate">
                  {fromUser ? 'You' : config.name}
                </span>
                <span className="text-xs text-gray-500 flex-shrink-0">
                  {formatDate(session.last_message_at || session.updated_at)}
                </span>
              </div>
              <p className="text-sm text-gray-600 truncate">
                {session.last_message || 'No messages yet'}
              </p>
            </div>

            <span
              className={`px-2 py-1 rounded-full text-xs font-medium flex-shrink-0 ${state.className}`}
            >
              {state.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
