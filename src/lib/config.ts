// Ticketdesk AI endpoints. `npm run dev` talks to a local API (wrangler dev
// on :8787); builds talk to production.
export const API_HOST = import.meta.env.PROD
  ? 'https://api.ticketdesk.ai'
  : 'http://localhost:8787';

export const UPLOAD_URL = `${API_HOST}/v1/public/upload`;
export const NOTIFICATION_SOUND_URL =
  'https://ticketdesk.ai/sounds/pop-up-off.mp3';

export const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;

// Above anything a host site is likely to use (max is 2147483647).
export const Z_INDEX = 2147483000;

export interface ParsedTicketdeskId {
  roomId: string;
  chatbotId: string;
}

// A Ticketdesk ID is "<room id>_<chatbot id>", e.g. "d-abc123_s-xyz789".
export function parseTicketdeskId(
  ticketdeskId: string | undefined | null
): ParsedTicketdeskId | null {
  const parts = (ticketdeskId || '').trim().split('_');
  if (parts.length !== 2 || !parts[0] || !parts[1]) return null;
  return { roomId: parts[0], chatbotId: parts[1] };
}

export const storageKeys = (chatbotId: string) => ({
  sessionId: `ti_${chatbotId}_session_id`,
  clientId: `ti_${chatbotId}_client_id`,
  // "off" when the visitor muted new-reply sounds
  sound: `ti_${chatbotId}_sound`,
});
