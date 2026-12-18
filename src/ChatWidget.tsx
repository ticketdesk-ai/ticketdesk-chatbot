import { useState } from 'react';
import root from 'react-shadow';
import { ChatButton } from './components/ChatButton';
import { ChatWindow } from './components/ChatWindow';
import { useChatHook } from './hooks/useChatHook';
import styles from './index.css?inline';
import { parseTicketdeskId, storageKeys } from './lib/config';
import { getLocalStorage } from './utils/helper';

// Tailwind targets :root; inside a shadow root that has to be :host.
function normalizeTailwind(css: string): string {
  return css
    .replace(/:root\b/g, ':host')
    .replaceAll('((-webkit-hyphens:none)) and ', '')
    .replaceAll('(-webkit-hyphens: none) and ', '');
}

const HOST_STYLES = `
  :host {
    all: initial;
    font-family: system-ui, -apple-system, BlinkMacSystemFont,
      "Segoe UI", Roboto, sans-serif;
    font-size: 14px;
    line-height: 1.5;
    color: #111;
    display: block;
  }

  *, *::before, *::after {
    box-sizing: border-box;
  }
`;

const shadowStyles = HOST_STYLES + normalizeTailwind(styles);

export function ChatWidget({ ticketdeskId }: { ticketdeskId: string }) {
  const parsed = parseTicketdeskId(ticketdeskId);
  if (!parsed) {
    console.warn(
      `[Ticketdesk AI] Invalid Ticketdesk ID "${ticketdeskId}". Copy it from Settings > Chatbots; it looks like "d-xxxxxx_s-xxxxxxxx".`
    );
    return null;
  }
  return <ChatWidgetInner roomId={parsed.roomId} chatbotId={parsed.chatbotId} />;
}

function ChatWidgetInner({
  roomId,
  chatbotId,
}: {
  roomId: string;
  chatbotId: string;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [isMaximized, setIsMaximized] = useState(false);
  const chat = useChatHook({ roomId, chatbotId, isOpen });

  const toggleChatbox = (open: boolean) => {
    if (open) {
      chat.loadSession(getLocalStorage(storageKeys(chatbotId).sessionId));
    }
    setIsOpen(open);
  };

  // Hidden until the server sends the config. It never does for domains the
  // chatbot isn't enabled on, so the widget stays invisible there.
  if (chat.isLoading) {
    return null;
  }

  return (
    <root.div style={{ display: 'block' }}>
      <style>{shadowStyles}</style>
      <ChatButton
        isOpen={isOpen}
        onClick={() => toggleChatbox(!isOpen)}
        config={chat.config}
        unreadCount={chat.unreadCount}
      />
      <ChatWindow
        chatbotId={chatbotId}
        isOpen={isOpen}
        isMaximized={isMaximized}
        isConnected={chat.isConnected}
        config={chat.config}
        chatState={chat.chatState}
        messages={chat.messages}
        sessions={chat.sessions}
        sessionId={chat.sessionId}
        selectedSession={chat.selectedSession}
        onStartNewChat={chat.startNewChat}
        onEndChat={chat.endCurrentChat}
        onLoadSession={chat.loadSession}
        onGetRecentChats={chat.getRecentChats}
        onUpdateProfile={chat.updateProfile}
        errorMessage={chat.errorMessage}
        setErrorMessage={chat.setErrorMessage}
        onClose={() => setIsOpen(false)}
        onToggleMaximize={() => setIsMaximized(!isMaximized)}
        onSendMessage={chat.sendMessage}
      />
    </root.div>
  );
}
