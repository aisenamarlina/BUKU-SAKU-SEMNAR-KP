import { useState } from 'react';
import { BookOpen, Maximize2 } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  caption?: string;
  aspectClass?: string;
  fit?: 'cover' | 'contain';
  className?: string;
  onZoom?: () => void;
}

export function EditorialImage({
  src,
  alt,
  caption,
  aspectClass = 'aspect-[4/3]',
  fit = 'cover',
  className = '',
  onZoom,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  const imgClass =
    fit === 'contain'
      ? 'h-full w-full object-contain p-2 sm:p-3'
      : 'h-full w-full object-cover';

  return (
    <figure className={`m-0 ${className}`}>
      <div
        className={`group relative overflow-hidden rounded-xl border border-[#E5DFD5] ${
          fit === 'contain' ? 'bg-white' : 'bg-[#F3EFE7]'
        } ${aspectClass}`}
      >
        {!hasError ? (
          onZoom ? (
            <button
              type="button"
              onClick={onZoom}
              aria-label={`Perbesar gambar: ${alt}`}
              className="block h-full w-full cursor-zoom-in text-left focus:outline-none"
            >
              <img
                src={src}
                alt={alt}
                referrerPolicy="no-referrer"
                onError={() => setHasError(true)}
                className={`${imgClass} transition-transform duration-200 group-hover:scale-[1.01]`}
              />
              <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-md border border-[#D6CEBE] bg-[#FBF9F5]/95 px-2 py-1 text-[11px] font-medium text-[#1C1917] shadow-xs">
                <Maximize2 className="h-3 w-3 text-[#1E3A8A]" />
                Perbesar
              </span>
            </button>
          ) : (
            <img
              src={src}
              alt={alt}
              referrerPolicy="no-referrer"
              onError={() => setHasError(true)}
              className={imgClass}
            />
          )
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[#F3EFE7] p-6 text-center text-[#57534E]">
            <BookOpen className="h-8 w-8 stroke-[1.5] text-[#1E3A8A]" />
            <p className="max-w-xs font-serif text-sm italic text-[#1C1917]">{alt}</p>
          </div>
        )}
      </div>
      {caption ? (
        <figcaption className="mt-2 font-serif text-xs italic text-[#57534E]">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
