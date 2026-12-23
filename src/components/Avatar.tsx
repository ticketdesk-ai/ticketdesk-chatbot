import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { initials, readableTextColor } from '../utils/helper';

interface AvatarProps {
  /** AI agent: brand color with a sparkle; otherwise the person's photo or initials */
  ai?: boolean;
  /** The chatbot itself (welcome message): initials on the brand color */
  brand?: boolean;
  name?: string;
  src?: string;
  color?: string;
  /** Icon / initials color; defaults to black or white for `color` */
  foreground?: string;
  size?: number;
  className?: string;
}

export function Avatar({
  ai,
  brand,
  name,
  src,
  color,
  foreground,
  size = 28,
  className = '',
}: AvatarProps) {
  const [broken, setBroken] = useState(false);
  const style = { width: size, height: size, fontSize: size * 0.4 };

  const colored = ai || brand;
  if (!colored && src && !broken) {
    return (
      <img
        src={src}
        alt=""
        onError={() => setBroken(true)}
        style={style}
        className={`rounded-full object-cover flex-shrink-0 bg-gray-100 ${className}`}
      />
    );
  }

  return (
    <span
      aria-hidden="true"
      style={{
        ...style,
        backgroundColor: colored ? color : '#e5e7eb',
        color: foreground ?? (colored ? readableTextColor(color) : '#374151'),
      }}
      className={`rounded-full flex items-center justify-center flex-shrink-0 font-semibold select-none ${className}`}
    >
      {ai ? (
        <Sparkles style={{ width: size * 0.5, height: size * 0.5 }} />
      ) : (
        initials(name)
      )}
    </span>
  );
}
