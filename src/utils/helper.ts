// localStorage throws in some sandboxed iframes and privacy modes, so every
// access goes through these wrappers.
export const setLocalStorage = (key: string, value: string): void => {
  try {
    localStorage.setItem(key, value);
  } catch (error) {
    console.warn('[Ticketdesk AI] Failed to save to localStorage:', error);
  }
};

export const getLocalStorage = (key: string): string | null => {
  try {
    return localStorage.getItem(key);
  } catch (error) {
    console.warn('[Ticketdesk AI] Failed to read from localStorage:', error);
    return null;
  }
};

export const generateId = (): string => {
  return `m_` + crypto.randomUUID();
};

const capitalize = (str: string) => str.charAt(0).toUpperCase() + str.slice(1);

// ["name", "email"] -> "Name and Email"
export const formatFieldList = (fields: string[]): string => {
  const pretty = fields.map(capitalize);
  if (pretty.length <= 1) return pretty.join('');
  return `${pretty.slice(0, -1).join(', ')} and ${pretty.at(-1)}`;
};

const relativeTime = (() => {
  try {
    return new Intl.RelativeTimeFormat(undefined, { numeric: 'auto' });
  } catch {
    return null;
  }
})();

// "5 minutes ago", "yesterday". Replaces date-fns' formatDistanceToNow.
export const formatTimeAgo = (timestamp: number): string => {
  const seconds = Math.round((timestamp - Date.now()) / 1000);
  const units: [Intl.RelativeTimeFormatUnit, number][] = [
    ['year', 31536000],
    ['month', 2592000],
    ['week', 604800],
    ['day', 86400],
    ['hour', 3600],
    ['minute', 60],
  ];
  for (const [unit, size] of units) {
    if (Math.abs(seconds) >= size) {
      const value = Math.round(seconds / size);
      return relativeTime
        ? relativeTime.format(value, unit)
        : `${Math.abs(value)} ${unit}${Math.abs(value) === 1 ? '' : 's'} ago`;
    }
  }
  return relativeTime ? relativeTime.format(0, 'second') : 'just now';
};

export const formatClockTime = (timestamp: number): string =>
  new Intl.DateTimeFormat(undefined, {
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(timestamp));

const sameDay = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();

// "Today", "Yesterday", "Mon, Dec 21" or "Dec 21, 2025"
export const formatDayLabel = (timestamp: number): string => {
  const date = new Date(timestamp);
  const now = new Date();
  if (sameDay(date, now)) return 'Today';
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  if (sameDay(date, yesterday)) return 'Yesterday';
  return date.toLocaleDateString(undefined, {
    weekday: date.getFullYear() === now.getFullYear() ? 'short' : undefined,
    month: 'short',
    day: 'numeric',
    year: date.getFullYear() === now.getFullYear() ? undefined : 'numeric',
  });
};

export const isSameDay = (a: number, b: number) =>
  sameDay(new Date(a), new Date(b));

// Black or white, whichever reads better on the brand color (WCAG luminance).
export const readableTextColor = (color?: string): string => {
  const hex = (color || '').replace('#', '');
  const full =
    hex.length === 3 ? hex.split('').map((c) => c + c).join('') : hex;
  if (!/^[0-9a-f]{6}$/i.test(full)) return '#ffffff';
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(full.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return luminance > 0.45 ? '#111827' : '#ffffff';
};

export const initials = (name?: string): string =>
  (name || '')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('') || '?';

// Copies text, with a fallback for pages where the Clipboard API is blocked
// (insecure origins, some iframes).
export const copyText = async (text: string): Promise<boolean> => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const el = document.createElement('textarea');
      el.value = text;
      el.setAttribute('readonly', '');
      el.style.position = 'fixed';
      el.style.opacity = '0';
      document.body.appendChild(el);
      el.select();
      const ok = document.execCommand('copy');
      el.remove();
      return ok;
    } catch {
      return false;
    }
  }
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^\+?[0-9\s().-]{6,20}$/;

// Error text for a contact field, or null when it's valid.
export const validateField = (
  field: string,
  value: string | undefined
): string | null => {
  const v = (value || '').trim();
  if (!v) return 'Required';
  if (field === 'email' && !EMAIL_PATTERN.test(v)) return 'Enter a valid email';
  if (field === 'phone' && !PHONE_PATTERN.test(v)) return 'Enter a valid phone number';
  if (field === 'name' && v.length > 64) return 'Name is too long';
  return null;
};
