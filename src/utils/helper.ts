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
