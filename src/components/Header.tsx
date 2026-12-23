import {
  X,
  Maximize2,
  Minimize2,
  MoreHorizontal,
  Plus,
  MessageSquare,
  Power,
  ArrowLeft,
  Bell,
  BellOff,
} from 'lucide-react';
import { useCallback, useRef, useState, type ReactNode } from 'react';
import type { ChatBotConfig, ChatState } from '../types/widget';
import { formatTimeAgo, readableTextColor } from '../utils/helper';
import { useDismiss } from '../hooks/useDismiss';
import { Avatar } from './Avatar';

interface HeaderProps {
  /** Inline on a page: no close / maximize controls */
  inline?: boolean;
  onClose: () => void;
  onToggleMaximize: () => void;
  isMaximized: boolean;
  isConnected: boolean;
  chatState: ChatState;
  currentView: 'chat' | 'recent-chats';
  /** The current chat is closed: "End chat" is not offered */
  ended: boolean;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onBackToChat: () => void;
  onStartNewChat: () => void;
  onEndChat: () => void;
  onViewRecentChats: () => void;
  config: ChatBotConfig;
}

export function Header({
  inline,
  onClose,
  onToggleMaximize,
  isMaximized,
  isConnected,
  chatState,
  currentView,
  ended,
  soundEnabled,
  onToggleSound,
  onBackToChat,
  onStartNewChat,
  onEndChat,
  onViewRecentChats,
  config,
}: HeaderProps) {
  const [showDropdown, setShowDropdown] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const closeMenu = useCallback(() => setShowDropdown(false), []);
  useDismiss(menuRef, showDropdown, closeMenu);

  const textColor = readableTextColor(config.color);
  const operators = chatState.operators ?? [];
  const isOnline = operators.length > 0;

  // AI answers right away unless it only steps in after the team is silent
  const aiInstant =
    !!config.ai?.is_enabled && config.ai.reply_mode !== 'fallback';
  const status = (() => {
    if (!isConnected) return { text: 'Connecting...', dot: '#facc15' };
    if (isOnline) return { text: "We're online", dot: '#4ade80' };
    if (aiInstant) return { text: 'AI agent replies instantly', dot: '#4ade80' };
    if (chatState.lastActive) {
      return {
        text: `Team last seen ${formatTimeAgo(chatState.lastActive)}`,
        dot: '#d1d5db',
      };
    }
    return { text: "We'll reply as soon as we can", dot: '#d1d5db' };
  })();

  const iconButton =
    'p-2 rounded-full transition-colors hover:bg-black/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-current';

  const menuItem = (
    icon: ReactNode,
    label: string,
    action: () => void,
    danger = false
  ) => (
    <button
      type="button"
      role="menuitem"
      onClick={() => {
        action();
        closeMenu();
      }}
      className={`w-full px-3 py-2 text-left text-sm flex items-center gap-2.5 rounded-lg transition-colors ${
        danger ? 'text-red-600 hover:bg-red-50' : 'text-gray-700 hover:bg-gray-100'
      }`}
    >
      {icon}
      {label}
    </button>
  );

  return (
    <div
      style={{
        backgroundColor: config.color,
        color: textColor,
        backgroundImage:
          'linear-gradient(135deg, rgba(255,255,255,0.14), rgba(0,0,0,0.08))',
      }}
      className={`px-4 py-3.5 ${inline ? '' : 'rounded-t-[inherit]'}`}
    >
      <div className="flex justify-between items-center gap-2">
        <div className="flex items-center gap-3 min-w-0">
          {currentView !== 'chat' && (
            <button
              type="button"
              onClick={onBackToChat}
              aria-label="Back to chat"
              className={iconButton}
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
          )}

          {currentView === 'chat' && (
            <div className="relative flex-shrink-0 flex -space-x-2">
              {isOnline ? (
                operators.slice(0, 3).map((op) => (
                  <Avatar
                    key={op.user_id}
                    name={op.name}
                    src={op.avatar}
                    size={36}
                    className="ring-2 ring-white/70"
                  />
                ))
              ) : (
                <span className="rounded-full bg-white/20 p-0.5">
                  <Avatar
                    ai={!!config.ai?.is_enabled}
                    brand={!config.ai?.is_enabled}
                    name={config.name}
                    color="rgba(255,255,255,0.22)"
                    foreground={textColor}
                    size={34}
                  />
                </span>
              )}
              <span
                className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full ring-2"
                style={{
                  backgroundColor: status.dot,
                  // ring matches the header so the dot reads as a badge
                  ['--tw-ring-color' as string]: config.color,
                }}
              />
            </div>
          )}

          <div className="min-w-0">
            <h3 className="font-semibold text-base leading-tight truncate">
              {currentView === 'recent-chats' ? 'Your conversations' : config.name}
            </h3>
            {currentView === 'chat' && (
              <p className="text-xs opacity-80 truncate mt-0.5" aria-live="polite">
                {status.text}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center flex-shrink-0">
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Mute new message sound' : 'Turn on new message sound'}
            aria-pressed={!soundEnabled}
            title={soundEnabled ? 'Sound on: click to mute' : 'Sound off: click to unmute'}
            className={iconButton}
          >
            {soundEnabled ? (
              <Bell className="h-4 w-4" />
            ) : (
              <BellOff className="h-4 w-4 opacity-70" />
            )}
          </button>

          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => setShowDropdown(!showDropdown)}
              aria-label="Chat options"
              aria-haspopup="menu"
              aria-expanded={showDropdown}
              className={iconButton}
            >
              <MoreHorizontal className="h-4 w-4" />
            </button>

            {showDropdown && (
              <div
                role="menu"
                className="absolute right-0 top-full mt-2 bg-white rounded-xl shadow-xl ring-1 ring-black/5 p-1.5 min-w-52 z-50 animate-pop-in origin-top-right"
              >
                {menuItem(<Plus className="h-4 w-4" />, 'New chat', onStartNewChat)}
                {menuItem(
                  <MessageSquare className="h-4 w-4" />,
                  'Previous chats',
                  onViewRecentChats
                )}
                {!inline &&
                  menuItem(
                    isMaximized ? (
                      <Minimize2 className="h-4 w-4" />
                    ) : (
                      <Maximize2 className="h-4 w-4" />
                    ),
                    isMaximized ? 'Exit full screen' : 'Full screen',
                    onToggleMaximize
                  )}
                {currentView === 'chat' && !ended && (
                  <>
                    <div className="my-1 h-px bg-gray-100" />
                    {menuItem(<Power className="h-4 w-4" />, 'End chat', onEndChat, true)}
                  </>
                )}
              </div>
            )}
          </div>

          {!inline && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close chat"
              className={iconButton}
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
