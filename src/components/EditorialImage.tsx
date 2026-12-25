import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  caption?: string;
  aspectClass?: string;
  priority?: boolean;
  darkSurface?: boolean;
}

export function EditorialImage({
  src,
  alt,
  caption,
  aspectClass = 'aspect-[16/9]',
  priority = false,
  darkSurface = false,
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className="w-full">
      <div
        className={`relative w-full overflow-hidden ${aspectClass} ${
          darkSurface
            ? 'bg-[#241F1A] border border-[#C9A962]/20'
            : 'bg-[#EBE4D6] border border-[#D8CEBB]'
        }`}
      >
        {!failed ? (
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding={priority ? 'sync' : 'async'}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.015]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 px-6 text-center bg-gradient-to-br from-[#2B241E] via-[#1E1A16] to-[#2F271E] text-[#DEC996]">
            <BookOpen className="h-7 w-7 opacity-70" strokeWidth={1.35} />
            <p className="font-display text-lg italic tracking-wide text-[#FAF7F2]/90">
              {alt}
            </p>
          </div>
        )}
      </div>
      {caption && (
        <figcaption
          className={`mt-3 text-center text-[13px] italic leading-relaxed ${
            darkSurface ? 'text-[#C8BFA9]' : 'text-[#5D5349]'
          }`}
        >
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
