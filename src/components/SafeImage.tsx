import { useState } from 'react';

interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  fallbackTitle?: string;
  fallbackBg?: string;
  loading?: 'eager' | 'lazy';
}

/**
 * Resilient editorial image wrapper enforcing referrerPolicy="no-referrer"
 * and a styled warm fallback plate if an image asset fails to load.
 */
export function SafeImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  objectPosition = 'center center',
  fallbackTitle = 'Frosty Zesty',
  fallbackBg = '#F2E9DD',
  loading = 'lazy',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-[#664D43]"
        style={{
          background: `radial-gradient(circle at 30% 25%, #FAF5EE 0%, ${fallbackBg} 70%, #E6D8C7 100%)`,
        }}
        role="img"
        aria-label={alt}
      >
        <img
          src="/assets/brand/fz_logo.png"
          alt=""
          className="w-10 h-10 rounded-full object-cover mb-3 opacity-75"
        />
        <p className="font-display text-lg text-[#2A1A14]">{fallbackTitle}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      style={{ objectPosition }}
    />
  );
}
