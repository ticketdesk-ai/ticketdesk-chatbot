import { createRoot, type Root } from 'react-dom/client';
import { ChatWidget } from './ChatWidget';

export interface ChatbotHandle {
  /** Unmounts the widget and removes its container from the page. */
  close: () => void;
}

interface Instance {
  ticketdeskId: string;
  root: Root | null;
  container: HTMLElement | null;
  handle: ChatbotHandle;
}

const CONTAINER_ID = 'ticketdesk-ai';
let current: Instance | null = null;

function mount(instance: Instance) {
  if (current !== instance) return; // closed before the page finished loading
  const container = document.createElement('div');
  container.id = CONTAINER_ID;
  container.setAttribute('style', 'color-scheme: light;');
  document.body.appendChild(container);
  instance.container = container;
  instance.root = createRoot(container);
  instance.root.render(<ChatWidget ticketdeskId={instance.ticketdeskId} />);
}

/**
 * Starts the chat widget. Only one widget runs at a time: calling this again
 * with the same ID returns the running widget, and with another ID replaces
 * it.
 */
export function initChatbot(ticketdeskId: string): ChatbotHandle {
  if (typeof document === 'undefined') return { close: () => {} };

  if (current) {
    if (current.ticketdeskId === ticketdeskId) return current.handle;
    current.handle.close();
  }

  const instance: Instance = {
    ticketdeskId,
    root: null,
    container: null,
    handle: {
      close: () => {
        instance.root?.unmount();
        instance.container?.remove();
        instance.root = null;
        instance.container = null;
        // A stale handle must not close a newer widget.
        if (current === instance) current = null;
      },
    },
  };
  current = instance;

  if (document.body) {
    mount(instance);
  } else {
    // Script loaded in <head> without defer.
    document.addEventListener('DOMContentLoaded', () => mount(instance), {
      once: true,
    });
  }
  return instance.handle;
}
