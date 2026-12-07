import { useState } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  fallbackTitle?: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export function SafeImage({
  src,
  alt,
  fallbackTitle,
  className = '',
  loading = 'lazy',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#141720] via-[#0E1118] to-[#1A1310] ${className}`}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 120 120"
          className="h-20 w-20 text-[#E86A28]/25"
          fill="none"
        >
          <circle cx="60" cy="60" r="46" stroke="currentColor" strokeWidth="1.2" />
          <path
            d="M60 28 C78 28 88 42 86 58 C84 74 70 84 54 82 C40 80 32 68 35 55 C38 44 48 38 58 41 C66 43 70 51 67 58 C65 64 58 66 53 63"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path d="M84 62 L98 54" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
        {fallbackTitle && (
          <span className="absolute bottom-4 left-4 text-xs tracking-wide text-[#A1A6B3]">
            {fallbackTitle}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
