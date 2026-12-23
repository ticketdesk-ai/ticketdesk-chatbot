import { ChevronRight, MessageCircle, Plus } from 'lucide-react';
import type { ChatBotConfig, ChatSession } from '../types/widget';
import { readableTextColor } from '../utils/helper';
import { Avatar } from './Avatar';

interface RecentChatsProps {
  sessions: ChatSession[];
  currentSessionId: string | null;
  onLoadSession: (sessionId: string) => void;
  onStartNewChat: () => void;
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

export function RecentChats({
  sessions,
  currentSessionId,
  onLoadSession,
  onStartNewChat,
  config,
}: RecentChatsProps) {
  const newChatButton = (
    <button
      type="button"
      onClick={onStartNewChat}
      className="inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium shadow-sm hover:opacity-90 transition-opacity"
      style={{ backgroundColor: config.color, color: readableTextColor(config.color) }}
    >
      <Plus className="h-4 w-4" /> New chat
    </button>
  );

  if (sessions.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center gap-3 text-gray-500 p-6 text-center">
        <MessageCircle className="h-10 w-10 opacity-40" />
        <p className="text-sm">No previous chats yet</p>
        {newChatButton}
      </div>
    );
  }

  return (
    <div className="flex-1 min-h-0 flex flex-col">
      <div className="flex-1 overflow-y-auto p-2">
        {sessions.map((session) => {
          const fromUser = session.last_message_from === 'user';
          const ended = session.state === 'resolved';
          const isCurrent = session.session_id === currentSessionId;
          return (
            <button
              type="button"
              key={session.session_id}
              onClick={() => onLoadSession(session.session_id)}
              aria-current={isCurrent || undefined}
              className={`w-full flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors text-left ${
                isCurrent ? 'bg-gray-50' : ''
              }`}
            >
              <Avatar
                ai={session.last_message_from === 'ai'}
                brand={session.last_message_from !== 'ai'}
                name={config.name}
                color={config.color}
                size={36}
              />

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="text-sm font-medium text-gray-900 truncate">
                    {config.name}
                  </span>
                  <span
                    className={`px-1.5 py-px rounded-full text-[10px] font-medium flex-shrink-0 ${
                      ended ? 'bg-gray-100 text-gray-500' : 'bg-green-50 text-green-700'
                    }`}
                  >
                    {ended ? 'Ended' : 'Open'}
                  </span>
                  <span className="ml-auto text-[11px] text-gray-400 flex-shrink-0">
                    {formatDate(session.last_message_at || session.updated_at)}
                  </span>
                </div>
                <p className="text-sm text-gray-500 truncate">
                  {fromUser && <span className="text-gray-400">You: </span>}
                  {session.last_message || 'No messages yet'}
                </p>
              </div>
              <ChevronRight className="h-4 w-4 text-gray-300 flex-shrink-0" />
            </button>
          );
        })}
      </div>
      <div className="border-t border-gray-100 p-3 flex justify-center">{newChatButton}</div>
    </div>
  );
}
