import { useEffect, useState } from 'react';
import root from 'react-shadow';
import { ChatButton } from './components/ChatButton';
import { ChatWindow } from './components/ChatWindow';
import { useChatHook } from './hooks/useChatHook';
import styles from './index.css?inline';
import { parseTicketdeskId, storageKeys } from './lib/config';
import { getLocalStorage } from './utils/helper';

// Tailwind targets :root; inside a shadow root that has to be :host.
// rem is relative to the page's <html> font size even inside a shadow root,
// and many sites change it (Shopify's Dawn themes use 62.5%, so 1rem = 10px),
// which shrank the whole widget. Tailwind's sizes assume 1rem = 16px, so they
// become px here and the widget looks the same on every site.
function normalizeTailwind(css: string): string {
  return css
    .replace(/:root\b/g, ':host')
    .replace(
      /(^|[^\w.-])(-?\d*\.?\d+)rem\b/g,
      (_, before: string, n: string) =>
        `${before}${parseFloat((parseFloat(n) * 16).toFixed(4))}px`
    )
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
    -webkit-font-smoothing: antialiased;
    display: block;
  }

  *, *::before, *::after {
    box-sizing: border-box;
  }
`;

const shadowStyles = HOST_STYLES + normalizeTailwind(styles);

export function ChatWidget({
  ticketdeskId,
  inline = false,
}: {
  ticketdeskId: string;
  /** Render the chat open, filling its container (no launcher button) */
  inline?: boolean;
}) {
  const parsed = parseTicketdeskId(ticketdeskId);
  if (!parsed) {
    console.warn(
      `[Ticketdesk AI] Invalid Ticketdesk ID "${ticketdeskId}". Copy it from Settings > Chatbots; it looks like "d-xxxxxx_s-xxxxxxxx".`
    );
    return null;
  }
  return (
    <ChatWidgetInner
      roomId={parsed.roomId}
      chatbotId={parsed.chatbotId}
      inline={inline}
    />
  );
}

function ChatWidgetInner({
  roomId,
  chatbotId,
  inline,
}: {
  roomId: string;
  chatbotId: string;
  inline: boolean;
}) {
  const [open, setIsOpen] = useState(false);
  const [isMaximized, setIsMaximized] = useState(false);
  const isOpen = inline || open;
  const chat = useChatHook({ roomId, chatbotId, isOpen });
  const { isLoading, loadSession } = chat;

  // Inline: always open, so join the stored session as soon as connected
  useEffect(() => {
    if (inline && !isLoading) {
      loadSession(getLocalStorage(storageKeys(chatbotId).sessionId));
    }
  }, [inline, isLoading, loadSession, chatbotId]);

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
    <root.div style={{ display: 'block', height: inline ? '100%' : undefined }}>
      <style>{shadowStyles}</style>
      {!inline && (
        <ChatButton
          isOpen={isOpen}
          onClick={() => toggleChatbox(!isOpen)}
          config={chat.config}
          unreadCount={chat.unreadCount}
          preview={chat.unreadPreview}
        />
      )}
      <ChatWindow
        chatbotId={chatbotId}
        inline={inline}
        isOpen={isOpen}
        isMaximized={isMaximized}
        isConnected={chat.isConnected}
        config={chat.config}
        chatState={chat.chatState}
        messages={chat.messages}
        sessions={chat.sessions}
        sessionId={chat.sessionId}
        selectedSession={chat.selectedSession}
        missingFields={chat.missingFields}
        isJoining={chat.isJoining}
        soundEnabled={chat.soundEnabled}
        onToggleSound={chat.toggleSound}
        onStartNewChat={chat.startNewChat}
        onEndChat={chat.endCurrentChat}
        onLoadSession={chat.loadSession}
        onGetRecentChats={chat.getRecentChats}
        onRate={chat.rateMessage}
        onTyping={chat.sendTyping}
        errorMessage={chat.errorMessage}
        setErrorMessage={chat.setErrorMessage}
        onClose={() => setIsOpen(false)}
        onToggleMaximize={() => setIsMaximized(!isMaximized)}
        onSendMessage={chat.sendMessage}
      />
    </root.div>
  );
}
