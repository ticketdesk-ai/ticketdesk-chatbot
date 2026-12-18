import { Check, CheckCheck, AlertCircle } from 'lucide-react';
import { formatClockTime } from '../utils/helper';

interface MessageStatusProps {
  status?: 'sent' | 'read' | 'failed';
  timestamp: number;
  align?: 'start' | 'end';
  onRetry?: () => void;
}

export function MessageStatus({
  status,
  timestamp,
  align = 'end',
  onRetry,
}: MessageStatusProps) {
  const icon =
    status === 'sent' ? (
      <Check className="w-3 h-3 text-gray-500" />
    ) : status === 'read' ? (
      <CheckCheck className="w-3 h-3 text-blue-500" />
    ) : status === 'failed' ? (
      <AlertCircle className="w-3 h-3 text-red-500" />
    ) : null;

  return (
    <div
      className={`flex items-center gap-1 text-xs text-gray-500 ${
        align === 'end' ? 'justify-end' : 'justify-start'
      }`}
    >
      {timestamp ? <span>{formatClockTime(timestamp)}</span> : null}
      {icon}
      {status === 'failed' && onRetry && (
        <>
          <span className="text-red-500">Not sent</span>
          <button
            type="button"
            onClick={onRetry}
            className="text-blue-500 hover:text-blue-700 underline ml-1"
          >
            Retry
          </button>
        </>
      )}
    </div>
  );
}
