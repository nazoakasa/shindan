import { useState } from 'react';
import { Scale, Sparkles } from 'lucide-react';

interface EditorialArtworkProps {
  src: string;
  alt: string;
  caption: string;
  aspectClass?: string;
  accentColor?: string;
  fallbackTitle?: string;
  imageClassName?: string;
}

export function EditorialArtwork({
  src,
  alt,
  caption,
  aspectClass = 'aspect-[4/3]',
  accentColor = '#1C1917',
  fallbackTitle = '恋愛イデオロギー図版',
  imageClassName = 'object-cover',
}: EditorialArtworkProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className="flex flex-col">
      <div
        className={`relative w-full overflow-hidden rounded-xl border border-[#E6DCDA] bg-[#F4ECEA] ${aspectClass}`}
      >
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className={`h-full w-full ${imageClassName}`}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[#F4ECEA] p-8 text-center">
            <div
              className="flex h-12 w-12 items-center justify-center border border-[#D6CEBE] bg-[#FCFBF8]"
              style={{ color: accentColor }}
            >
              {accentColor === '#1C1917' ? (
                <Scale className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Sparkles className="h-5 w-5" aria-hidden="true" />
              )}
            </div>
            <p className="font-editorial text-lg font-medium text-[#1C1917]">
              {fallbackTitle}
            </p>
            <p className="max-w-xs text-xs leading-relaxed text-[#57534E]">
              {alt}
            </p>
          </div>
        )}
      </div>
      <figcaption className="mt-2.5 text-xs tracking-wide text-[#57534E]">
        {caption}
      </figcaption>
    </figure>
  );
}
