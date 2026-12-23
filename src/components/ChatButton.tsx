import { useEffect, useState } from 'react';
import { MessageCircle, Sparkles, X } from 'lucide-react';
import type { ChatBotConfig, Message } from '../types/widget';
import { Z_INDEX } from '../lib/config';
import { buttonPositionClasses, windowPositionClasses } from '../lib/position';
import { readableTextColor } from '../utils/helper';
import { Avatar } from './Avatar';

interface ChatButtonProps {
  isOpen: boolean;
  onClick: () => void;
  config: ChatBotConfig;
  unreadCount: number;
  /** Latest reply that arrived while the chat was closed */
  preview: Message | null;
}

export function ChatButton({
  isOpen,
  onClick,
  config,
  unreadCount,
  preview,
}: ChatButtonProps) {
  const [dismissedId, setDismissedId] = useState<string | null>(null);
  // A newer reply shows again after the visitor closed the last preview
  useEffect(() => {
    if (preview?.id !== dismissedId) setDismissedId(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preview?.id]);

  const label = isOpen
    ? 'Close chat'
    : unreadCount > 0
      ? `Open chat, ${unreadCount} unread`
      : 'Open chat';
  const iconColor = readableTextColor(config.color);
  const showPreview =
    !isOpen && !!preview && !!preview.id && preview.id !== dismissedId;
  const isAi = preview?.from === 'ai';
  const author = isAi
    ? config.name
    : preview?.meta?.author_name || config.name;
  const previewText = preview?.file?.url
    ? `Sent ${preview.file.type?.startsWith('image/') ? 'an image' : 'a file'}`
    : preview?.content;

  return (
    <>
      {showPreview && (
        <div
          style={{ zIndex: Z_INDEX }}
          className={`fixed ${windowPositionClasses(config.position)} w-[300px] max-w-[calc(100vw-3rem)] animate-slide-up`}
        >
          <div className="relative group">
            <button
              type="button"
              onClick={onClick}
              className="w-full text-left rounded-2xl bg-white p-3.5 shadow-[0_8px_32px_rgba(0,0,0,0.16)] ring-1 ring-black/5 hover:shadow-[0_10px_36px_rgba(0,0,0,0.2)] transition-shadow"
            >
              <div className="flex items-center gap-2 mb-1.5">
                <Avatar
                  ai={isAi}
                  name={author}
                  src={preview?.meta?.author_avatar}
                  color={config.color}
                  size={24}
                />
                <span className="text-xs font-medium text-gray-700 truncate">
                  {author}
                </span>
                {isAi && (
                  <span className="inline-flex items-center gap-0.5 px-1.5 py-px rounded-full bg-gray-100 text-[10px] font-semibold uppercase text-gray-600">
                    <Sparkles className="w-2.5 h-2.5" /> AI
                  </span>
                )}
              </div>
              <p className="text-sm text-gray-800 line-clamp-2 break-words">
                {previewText}
              </p>
            </button>
            <button
              type="button"
              onClick={() => setDismissedId(preview!.id!)}
              aria-label="Dismiss message preview"
              className="absolute -top-2 -right-2 p-1 rounded-full bg-white text-gray-500 shadow ring-1 ring-black/5 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={onClick}
        aria-label={label}
        aria-expanded={isOpen}
        title={label}
        style={{ backgroundColor: config.color, color: iconColor, zIndex: Z_INDEX }}
        className={`fixed ${buttonPositionClasses(config.position)} w-14 h-14 flex items-center justify-center shadow-[0_6px_24px_rgba(0,0,0,0.2)] transition-transform duration-200 hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-4 focus-visible:ring-black/20 ${
          config.shape === 'square' ? 'rounded-2xl' : 'rounded-full'
        } ${isOpen ? 'max-sm:hidden' : ''}`}
      >
        <span
          className={`absolute transition-all duration-200 ${
            isOpen ? 'opacity-0 rotate-90 scale-50' : 'opacity-100 rotate-0 scale-100'
          }`}
        >
          <MessageCircle className="h-6 w-6" />
        </span>
        <span
          className={`absolute transition-all duration-200 ${
            isOpen ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-50'
          }`}
        >
          <X className="h-6 w-6" />
        </span>
        {!isOpen && unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-red-500 text-white text-xs font-semibold flex items-center justify-center ring-2 ring-white animate-pop-in">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>
    </>
  );
}
