export interface ChatbotHandle {
  /** Unmounts the widget and removes its container from the page. */
  close: () => void;
}

export interface ChatbotOptions {
  /**
   * Render the chat inside this element, open and filling it, instead of
   * as a floating button and window.
   */
  container?: HTMLElement;
  /** Open this chat session (with its clientId), e.g. from an email link. */
  sessionId?: string;
  clientId?: string;
}

/**
 * Starts the chat widget. Only one widget runs at a time: calling this again
 * with the same ID returns the running widget, and with another ID replaces
 * it. Does nothing during server-side rendering.
 *
 * @param ticketdeskId Your Ticketdesk ID from Settings > Chatbots,
 *   e.g. "d-xxxxxx_s-xxxxxxxx".
 * @param options Optional: render inline in a container, or open a given
 *   chat session.
 */
export function initChatbot(
  ticketdeskId: string,
  options?: ChatbotOptions
): ChatbotHandle;

/** The package version. */
export const version: string;

declare global {
  interface Window {
    /** Set before the script loads to start the widget automatically. */
    TICKETDESK_ID?: string;
    ticketdesk?: {
      initChatbot: typeof initChatbot;
      version?: string;
    };
  }

  namespace JSX {
    interface IntrinsicElements {
      'ticketdesk-chatbot': { 'ticketdesk-id': string };
    }
  }
}
