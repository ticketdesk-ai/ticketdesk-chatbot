import r2wc from '@r2wc/react-to-web-component';
import { ChatWidget } from './ChatWidget';
import { initChatbot, type ChatbotHandle, type ChatbotOptions } from './widget-init';

export const version: string = __TICKETDESK_CHATBOT_VERSION__;

declare global {
  interface Window {
    TICKETDESK_ID?: string;
    ticketdesk?: {
      initChatbot: typeof initChatbot;
      version?: string;
    };
  }
}

function setup() {
  // The script was already loaded on this page (e.g. added twice, or by a
  // tag manager): keep the first copy so only one widget runs.
  if (window.ticketdesk?.initChatbot) return;

  // <ticketdesk-chatbot ticketdesk-id="d-xxxxxx_s-xxxxxxxx"></ticketdesk-chatbot>
  if (window.customElements && !customElements.get('ticketdesk-chatbot')) {
    customElements.define(
      'ticketdesk-chatbot',
      r2wc(ChatWidget, { props: { ticketdeskId: 'string' } })
    );
  }

  window.ticketdesk = { initChatbot, version };

  // Auto-start when the embed code set an ID.
  if (window.TICKETDESK_ID) {
    initChatbot(window.TICKETDESK_ID);
  }
}

// Importing during server-side rendering does nothing.
if (typeof window !== 'undefined') {
  setup();
}

export { initChatbot };
export type { ChatbotHandle, ChatbotOptions };
