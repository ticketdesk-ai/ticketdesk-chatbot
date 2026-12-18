import { MessageCircle, X } from 'lucide-react';
import type { ChatBotConfig } from '../types/widget';
import { Z_INDEX } from '../lib/config';
import { buttonPositionClasses } from '../lib/position';

interface ChatButtonProps {
  isOpen: boolean;
  onClick: () => void;
  config: ChatBotConfig;
  unreadCount: number;
}

export function ChatButton({
  isOpen,
  onClick,
  config,
  unreadCount,
}: ChatButtonProps) {
  const label = isOpen
    ? 'Close chat'
    : unreadCount > 0
      ? `Open chat, ${unreadCount} unread`
      : 'Open chat';

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-expanded={isOpen}
      title={label}
      style={{ backgroundColor: config.color, zIndex: Z_INDEX }}
      className={`fixed ${buttonPositionClasses(config.position)} p-4 text-white shadow-lg transition-all duration-300 hover:scale-105 focus:outline-none focus-visible:ring-4 focus-visible:ring-black/20 ${
        config.shape === 'square' ? 'rounded-lg' : 'rounded-full'
      }`}
    >
      {isOpen ? (
        <X className="h-6 w-6" />
      ) : (
        <MessageCircle className="h-6 w-6" />
      )}
      {!isOpen && unreadCount > 0 && (
        <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-red-500 text-white text-xs font-semibold flex items-center justify-center ring-2 ring-white">
          {unreadCount > 9 ? '9+' : unreadCount}
        </span>
      )}
    </button>
  );
}
