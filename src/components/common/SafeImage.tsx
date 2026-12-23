import { useState } from 'react';
import { Gem } from 'lucide-react';

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackTitle?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  ...rest
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#FAF5F7] text-[#8A7D82] p-4 text-center ${className}`}
        role="img"
        aria-label={alt || fallbackTitle || 'Solara jewelry image'}
      >
        <Gem className="w-7 h-7 opacity-40 mb-1.5" strokeWidth={1.25} />
        {fallbackTitle && (
          <span className="text-[11px] tracking-wide font-medium line-clamp-2">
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
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      {...rest}
    />
  );
}