import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { SectionFigure } from '../types/handbook';

interface FigureLightboxProps {
  figures: SectionFigure[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function FigureLightbox({
  figures,
  activeIndex,
  onClose,
  onChangeIndex,
}: FigureLightboxProps) {
  const isOpen = activeIndex !== null && figures[activeIndex] !== undefined;
  const current = isOpen ? figures[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && activeIndex < figures.length - 1) {
        onChangeIndex(activeIndex + 1);
      } else if (e.key === 'ArrowLeft' && activeIndex > 0) {
        onChangeIndex(activeIndex - 1);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, activeIndex, figures.length, onClose, onChangeIndex]);

  if (!isOpen || !current || activeIndex === null) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1917]/80 p-3 sm:p-6 no-print"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#D6CEBE] bg-[#FBF9F5] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 border-b border-[#E5DFD5] px-4 py-3 sm:px-6">
          <div className="min-w-0">
            <p className="font-mono text-xs tabular-nums text-[#57534E]">
              Gambar {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(figures.length).padStart(2, '0')}
            </p>
            <h3 className="truncate font-serif text-base font-semibold text-[#1C1917] sm:text-lg">
              {current.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup tampilan gambar"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#D6CEBE] bg-white text-[#1C1917] hover:bg-[#F3EFE7] shrink-0"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-auto bg-white p-3 sm:p-6 flex items-center justify-center">
          <img
            src={current.src}
            alt={current.caption || current.title}
            className="max-h-[68vh] w-auto max-w-full rounded-lg object-contain"
          />
        </div>

        <div className="flex flex-col gap-3 border-t border-[#E5DFD5] bg-[#FBF9F5] px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p className="font-serif text-xs italic text-[#57534E] sm:text-sm">
            {current.caption}
          </p>

          {figures.length > 1 ? (
            <div className="grid grid-cols-2 gap-2 shrink-0 sm:flex sm:items-center">
              <button
                type="button"
                disabled={activeIndex === 0}
                onClick={() => onChangeIndex(activeIndex - 1)}
                className="inline-flex min-h-[44px] items-center justify-center gap-1 rounded-lg border border-[#D6CEBE] bg-white px-3 py-1.5 text-xs font-medium text-[#1C1917] disabled:opacity-40 hover:bg-[#F3EFE7] sm:min-h-[40px]"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                Sebelumnya
              </button>
              <button
                type="button"
                disabled={activeIndex === figures.length - 1}
                onClick={() => onChangeIndex(activeIndex + 1)}
                className="inline-flex min-h-[44px] items-center justify-center gap-1 rounded-lg bg-[#1E3A8A] px-3 py-1.5 text-xs font-semibold text-white disabled:opacity-40 hover:bg-[#172554] sm:min-h-[40px]"
              >
                Berikutnya
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
