import React, { useEffect, useState } from 'react';
import { isSafeMediaSrc } from '../lib/safeUrl';
import { BrandMark } from './BrandMark';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export const ImageWithFallback: React.FC<ImageWithFallbackProps> = ({
  src,
  alt,
  className = '',
  fallbackLabel,
}) => {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed || !isSafeMediaSrc(src)) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-dark-surface-container text-dark-on-surface-variant ${className}`}
      >
        <BrandMark className="w-10 h-10 text-dark-on-surface/70" />
        {fallbackLabel && (
          <span className="font-mono text-xs text-dark-on-surface-variant px-4 text-center">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
