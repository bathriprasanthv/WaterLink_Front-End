import { useState } from 'react';
import { Droplets } from 'lucide-react';

export function MediaImage({
  src,
  fallbackSrc = '/images/placeholders/water-placeholder.svg',
  alt,
  className = '',
  label,
}) {
  const [failed, setFailed] = useState(false);
  const [fallbackFailed, setFallbackFailed] = useState(false);

  if (failed && fallbackFailed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`bg-gradient-to-br from-navy-900 via-navy-800 to-aqua-700 text-white flex flex-col items-center justify-center p-4 text-center ${className}`}
      >
        <Droplets className="w-8 h-8 text-aqua-300 mb-2" />
        <span className="text-xs font-medium text-aqua-100">{label || alt}</span>
      </div>
    );
  }

  return (
    <img
      src={failed ? fallbackSrc : src}
      alt={alt}
      loading="lazy"
      onError={() => {
        if (!failed) setFailed(true);
        else setFallbackFailed(true);
      }}
      className={className}
    />
  );
}
