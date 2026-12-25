import { useEffect } from 'react';
import { X } from 'lucide-react';

interface ConfigNoticeModalProps {
  isOpen: boolean;
  title: string;
  message: string;
  onClose: () => void;
}

export function ConfigNoticeModal({
  isOpen,
  title,
  message,
  onClose,
}: ConfigNoticeModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#14110E]/75 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="config-notice-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md border border-[#C9A962]/45 bg-[#FAF7F2] p-7 sm:p-8 text-[#1E1914] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close notice"
          className="absolute right-4 top-4 cursor-pointer p-2 text-[#5D5349] transition-colors hover:text-[#1E1914] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A7B3C]"
        >
          <X className="h-5 w-5" />
        </button>

        <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#7A5E26]">
          Configuration Required
        </p>
        <h3
          id="config-notice-title"
          className="mt-2 font-display text-2xl font-semibold leading-snug text-[#1E1914]"
        >
          {title}
        </h3>
        <p className="mt-3 text-[15px] leading-relaxed text-[#4B4239]">{message}</p>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[42px] cursor-pointer bg-[#1F6F4A] px-6 py-2 font-display text-sm font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#185A3B] active:bg-[#12472E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B8A5C] focus-visible:ring-offset-2"
          >
            Understood
          </button>
        </div>
      </div>
    </div>
  );
}
