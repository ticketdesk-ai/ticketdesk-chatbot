import {
  X,
  Maximize2,
  Minimize2,
  MoreVertical,
  Plus,
  MessageSquare,
  Power,
  ArrowLeft,
} from 'lucide-react';
import { useCallback, useRef, useState, type ReactNode } from 'react';
import type { ChatBotConfig, ChatState } from '../types/widget';
import { formatTimeAgo } from '../utils/helper';
import { useDismiss } from '../hooks/useDismiss';

interface HeaderProps {
  /** Inline on a page: no close / maximize controls */
  inline?: boolean;
  onClose: () => void;
  onToggleMaximize: () => void;
  isMaximized: boolean;
  isConnected: boolean;
  chatState: ChatState;
  currentView: 'chat' | 'recent-chats';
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

  const isOnline = chatState.operators?.length > 0;

  const status = (() => {
    if (!isConnected) return { text: 'Connecting...', dot: 'bg-yellow-300' };
    if (isOnline) return { text: 'Online', dot: 'bg-green-400' };
    if (chatState.lastActive) {
      return {
        text: `Last seen ${formatTimeAgo(chatState.lastActive)}`,
        dot: 'bg-gray-300',
      };
    }
    return { text: 'Offline', dot: 'bg-gray-300' };
  })();

  const menuItem = (icon: ReactNode, label: string, action: () => void) => (
    <button
      type="button"
      role="menuitem"
      onClick={() => {
        action();
        closeMenu();
      }}
      className="w-full px-4 py-2 text-left text-gray-700 hover:bg-gray-100 flex items-center gap-2"
    >
      {icon}
      {label}
    </button>
  );

  return (
    <div
      style={{ backgroundColor: config.color }}
      className="p-6 rounded-t-lg text-white"
    >
      <div className="flex justify-between items-center gap-2">
        <div className="flex items-center gap-3 min-w-0">
          {currentView !== 'chat' && (
            <button
              type="button"
              onClick={onBackToChat}
              aria-label="Back to chat"
              className="p-1 hover:bg-white/10 rounded-full transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
          )}
          <div className="min-w-0">
            <h3 className="font-semibold text-lg truncate">
              {currentView === 'recent-chats' ? 'Recent chats' : config.name}
            </h3>
            {currentView === 'chat' && (
              <div className="flex items-center gap-2 mt-1">
                <div className={`w-2 h-2 rounded-full ${status.dot}`} />
                <p className="text-sm opacity-90" aria-live="polite">
                  {status.text}
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-1">
          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => setShowDropdown(!showDropdown)}
              aria-label="Chat options"
              aria-haspopup="menu"
              aria-expanded={showDropdown}
              className="p-2 hover:bg-white/10 rounded-full transition-colors"
            >
              <MoreVertical className="h-4 w-4" />
            </button>

            {showDropdown && (
              <div
                role="menu"
                className="absolute right-0 top-full mt-2 bg-white rounded-lg shadow-lg py-2 min-w-48 z-50"
              >
                {menuItem(<Plus className="h-4 w-4" />, 'Start new chat', onStartNewChat)}
                {menuItem(<Power className="h-4 w-4" />, 'End chat', onEndChat)}
                {menuItem(
                  <MessageSquare className="h-4 w-4" />,
                  'View recent chats',
                  onViewRecentChats
                )}
                {!inline && (
                  <>
                    <hr className="my-1" />
                    {menuItem(
                      isMaximized ? (
                        <Minimize2 className="h-4 w-4" />
                      ) : (
                        <Maximize2 className="h-4 w-4" />
                      ),
                      isMaximized ? 'Minimize' : 'Maximize',
                      onToggleMaximize
                    )}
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
              className="p-2 hover:bg-white/10 rounded-full transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
