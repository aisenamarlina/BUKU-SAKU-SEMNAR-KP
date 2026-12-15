import { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import type { DefenseProfile, PresentationSection } from '../types/handbook';
import { FigureLightbox } from './FigureLightbox';

interface NaskahModeViewProps {
  profile: DefenseProfile;
  sections: PresentationSection[];
  activeIndex: number;
  isFocusMode: boolean;
  onChangeIndex: (index: number) => void;
  onExitFocusMode?: () => void;
}

function formatClock(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function NaskahModeView({
  profile,
  sections,
  activeIndex,
  isFocusMode,
  onChangeIndex,
  onExitFocusMode,
}: NaskahModeViewProps) {
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [largeText, setLargeText] = useState(true);
  const [readMode, setReadMode] = useState<'naskah' | 'poin'>('naskah');
  const [showQuickDetails, setShowQuickDetails] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isCardPickerOpen, setIsCardPickerOpen] = useState(false);
  const cardPickerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isCardPickerOpen) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (
        cardPickerRef.current &&
        !cardPickerRef.current.contains(e.target as Node)
      ) {
        setIsCardPickerOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    return () => document.removeEventListener('mousedown', handlePointerDown);
  }, [isCardPickerOpen]);

  const safeIndex = Math.min(Math.max(0, activeIndex), Math.max(0, sections.length - 1));
  const current = sections[safeIndex];

  useEffect(() => {
    setShowQuickDetails(false);
  }, [safeIndex]);

  useEffect(() => {
    if (!isRunning) return;
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isRunning]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT')
      ) {
        return;
      }
      if (e.key === 'ArrowRight' && safeIndex < sections.length - 1) {
        onChangeIndex(safeIndex + 1);
      } else if (e.key === 'ArrowLeft' && safeIndex > 0) {
        onChangeIndex(safeIndex - 1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [safeIndex, sections.length, onChangeIndex]);

  if (!current) {
    return (
      <section className="mx-auto max-w-4xl px-4 py-12 text-center">
        <p className="text-sm text-[#57534E]">
          Belum ada bagian materi. Tambahkan materi di tab Materi terlebih dahulu.
        </p>
      </section>
    );
  }

  const targetTotalSeconds = (profile.targetDurationMinutes || 15) * 60;
  const isOverTime = elapsedSeconds > targetTotalSeconds;
  const cumulativeTargetBefore = sections
    .slice(0, safeIndex + 1)
    .reduce((acc, s) => acc + (Number(s.durationMinutes) || 0), 0);

  return (
    <section className={isFocusMode ? 'py-4 sm:py-10' : 'py-6 sm:py-10'}>
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-5 flex flex-col gap-3.5 rounded-xl border border-[#E5DFD5] bg-white p-4 sm:mb-6 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:px-6">
          <div className="flex items-center justify-between gap-4 sm:justify-start">
            <div>
              <p className="text-xs text-[#57534E]">Waktu Berjalan</p>
              <p
                className={`font-mono text-2xl font-semibold tabular-nums ${
                  isOverTime ? 'text-[#9A3412]' : 'text-[#1C1917]'
                }`}
              >
                {formatClock(elapsedSeconds)}
                <span className="ml-2 text-xs font-normal text-[#57534E]">
                  / {formatClock(targetTotalSeconds)}
                </span>
              </p>
            </div>
            <div className="border-l border-[#E5DFD5] pl-3 sm:pl-4">
              <p className="text-[11px] text-[#57534E] sm:text-xs">Ritme Kartu</p>
              <p className="mt-0.5 text-xs font-medium text-[#1C1917]">
                {isOverTime
                  ? 'Melebihi batas — ringkas'
                  : `Target menit ke-${cumulativeTargetBefore}`}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center">
            <button
              type="button"
              onClick={() => setIsRunning((prev) => !prev)}
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-[#1E3A8A] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#172554] whitespace-nowrap shrink-0 sm:min-h-[40px]"
            >
              {isRunning ? (
                <>
                  <Pause className="h-3.5 w-3.5" />
                  Jeda
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" />
                  Mulai Timer
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                setIsRunning(false);
                setElapsedSeconds(0);
              }}
              aria-label="Atur ulang timer"
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-[#D6CEBE] bg-white px-3 py-2 text-xs font-medium text-[#1C1917] hover:bg-[#F3EFE7] whitespace-nowrap shrink-0 sm:min-h-[40px]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Ulang
            </button>
            <button
              type="button"
              onClick={() =>
                setReadMode((prev) => (prev === 'naskah' ? 'poin' : 'naskah'))
              }
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] px-3 py-2 text-xs font-semibold text-[#1E3A8A] hover:bg-[#F3EFE7] whitespace-nowrap shrink-0 sm:min-h-[40px]"
            >
              {readMode === 'naskah' ? 'Mode: Kalimat Lengkap' : 'Mode: Poin Singkat'}
            </button>
            <button
              type="button"
              onClick={() => setLargeText((prev) => !prev)}
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#D6CEBE] bg-white px-3 py-2 text-xs font-medium text-[#1C1917] hover:bg-[#F3EFE7] whitespace-nowrap shrink-0 sm:min-h-[40px]"
            >
              {largeText ? 'Huruf Besar' : 'Huruf Normal'}
            </button>
          </div>
        </div>

        {/* Pemilih Kartu ringkas (dropdown) khusus layar HP */}
        <div ref={cardPickerRef} className="relative mb-4 sm:hidden">
          <div className="flex items-center gap-1 rounded-xl border border-[#E5DFD5] bg-white p-1">
            <button
              type="button"
              aria-expanded={isCardPickerOpen}
              aria-haspopup="listbox"
              onClick={() => setIsCardPickerOpen((prev) => !prev)}
              className="flex min-h-[44px] min-w-0 flex-1 items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left transition-colors hover:bg-[#FBF9F5]"
            >
              <div className="flex min-w-0 items-center gap-2">
                <span className="inline-flex shrink-0 items-center rounded bg-[#F3EFE7] px-2 py-0.5 font-mono text-[11px] font-semibold tabular-nums text-[#1E3A8A]">
                  {String(safeIndex + 1).padStart(2, '0')}/
                  {String(sections.length).padStart(2, '0')}
                </span>
                <span className="truncate text-xs font-semibold text-[#1C1917]">
                  {current.title}
                </span>
              </div>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-[#57534E] transition-transform duration-150 ${
                  isCardPickerOpen ? 'rotate-180 text-[#1E3A8A]' : ''
                }`}
              />
            </button>

            <div className="flex shrink-0 items-center border-l border-[#E5DFD5] pl-1">
              <button
                type="button"
                aria-label="Kartu sebelumnya"
                disabled={safeIndex <= 0}
                onClick={() => {
                  if (safeIndex > 0) {
                    setLightboxIndex(null);
                    setIsCardPickerOpen(false);
                    onChangeIndex(safeIndex - 1);
                  }
                }}
                className="inline-flex min-h-[44px] min-w-[40px] items-center justify-center rounded-lg text-[#57534E] hover:bg-[#F3EFE7] hover:text-[#1C1917] disabled:opacity-35"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Kartu berikutnya"
                disabled={safeIndex >= sections.length - 1}
                onClick={() => {
                  if (safeIndex < sections.length - 1) {
                    setLightboxIndex(null);
                    setIsCardPickerOpen(false);
                    onChangeIndex(safeIndex + 1);
                  }
                }}
                className="inline-flex min-h-[44px] min-w-[40px] items-center justify-center rounded-lg text-[#57534E] hover:bg-[#F3EFE7] hover:text-[#1C1917] disabled:opacity-35"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {isCardPickerOpen ? (
            <div
              role="listbox"
              aria-label="Pilih Kartu Sidang"
              className="absolute left-0 right-0 top-full z-30 mt-1.5 max-h-[55vh] overflow-y-auto divide-y divide-[#F3EFE7] rounded-xl border border-[#D6CEBE] bg-white shadow-lg"
            >
              {sections.map((sec, idx) => {
                const active = idx === safeIndex;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    role="option"
                    aria-selected={active}
                    onClick={() => {
                      setLightboxIndex(null);
                      setIsCardPickerOpen(false);
                      onChangeIndex(idx);
                    }}
                    className={`flex min-h-[48px] w-full items-start justify-between gap-3 px-3.5 py-2.5 text-left transition-colors ${
                      active
                        ? 'bg-[#F3EFE7] text-[#1C1917]'
                        : 'bg-white text-[#1C1917] hover:bg-[#FBF9F5]'
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5 text-[11px] text-[#57534E]">
                        <span className="font-mono font-semibold tabular-nums text-[#1E3A8A]">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="truncate">{sec.slideRef}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">
                          {sec.durationMinutes} mnt
                        </span>
                      </div>
                      <p
                        className={`mt-0.5 text-xs leading-snug ${
                          active ? 'font-semibold text-[#1C1917]' : 'font-medium'
                        }`}
                      >
                        {sec.title}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          ) : null}
        </div>

        <div className="mb-4 hidden flex-wrap items-center gap-1.5 sm:flex">
          {sections.map((sec, idx) => {
            const active = idx === safeIndex;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => {
                  setLightboxIndex(null);
                  onChangeIndex(idx);
                }}
                className={`min-h-[40px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#1C1917] text-white'
                    : 'border border-[#E5DFD5] bg-white text-[#57534E] hover:bg-[#F3EFE7] hover:text-[#1C1917]'
                }`}
              >
                <span className="font-mono tabular-nums mr-1.5">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                {sec.slideRef}
              </button>
            );
          })}
        </div>

        <article className="rounded-xl border border-[#E5DFD5] bg-white p-4 sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5DFD5] pb-3.5 text-xs text-[#57534E] sm:pb-4">
            <span className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
              <span>
                Kartu{' '}
                <span className="font-mono font-semibold tabular-nums text-[#1E3A8A]">
                  {String(safeIndex + 1).padStart(2, '0')}
                </span>{' '}
                dari{' '}
                <span className="font-mono tabular-nums">
                  {String(sections.length).padStart(2, '0')}
                </span>
              </span>
              <span aria-hidden="true" className="text-[#A8A29E]">
                ·
              </span>
              <span>{current.slideRef}</span>
              <span aria-hidden="true" className="text-[#A8A29E]">
                ·
              </span>
              <span className="font-mono tabular-nums">
                {current.durationMinutes} mnt
              </span>
            </span>
            <span>{current.isMastered ? 'Sudah dikuasai' : 'Perlu fokus'}</span>
          </div>

          <h2
            className={`mt-4 font-serif font-semibold leading-tight text-[#1C1917] sm:mt-5 ${
              largeText ? 'text-xl sm:text-4xl' : 'text-lg sm:text-3xl'
            }`}
          >
            {current.title}
          </h2>

          {readMode === 'naskah' ? (
            <div className="mt-5 space-y-4">
              {safeIndex === 0 ? (
                <div className="rounded-xl border border-[#E5DFD5] bg-[#FBF9F5] p-4 sm:p-5">
                  <p className="text-xs font-semibold text-[#1E3A8A]">
                    1. Salam Pembuka (Baca Pertama)
                  </p>
                  <p
                    className={`mt-2 whitespace-pre-line leading-[1.75] text-[#1C1917] ${
                      largeText ? 'text-base sm:text-lg' : 'text-sm sm:text-base'
                    }`}
                  >
                    {profile.openingGreeting}
                  </p>
                </div>
              ) : null}

              <div className="rounded-xl border border-[#D6CEBE] bg-[#FBF9F5] p-4 sm:p-6">
                <p className="text-xs font-semibold text-[#1E3A8A]">
                  {safeIndex === 0
                    ? '2. Lanjut Baca Materi Slide Ini'
                    : 'Yang Diucapkan Sekarang'}
                </p>
                <p
                  className={`mt-2.5 max-w-prose whitespace-pre-line leading-[1.8] text-[#1C1917] ${
                    largeText ? 'text-[17px] sm:text-xl' : 'text-[15px] sm:text-base'
                  }`}
                >
                  {current.scriptNotes.trim() || current.keyMessage}
                </p>
              </div>
            </div>
          ) : (
            <div className="mt-5 space-y-5">
              <p
                className={`font-serif italic leading-relaxed text-[#1E3A8A] ${
                  largeText ? 'text-lg sm:text-xl' : 'text-base sm:text-lg'
                }`}
              >
                “{current.keyMessage}”
              </p>

              <div>
                <h3 className="text-xs font-semibold tracking-wide text-[#57534E]">
                  Poin Singkat yang Perlu Disampaikan
                </h3>
                <ul className="mt-3 space-y-3">
                  {current.talkingPoints.map((pt, idx) => (
                    <li
                      key={idx}
                      className={`flex items-start gap-3 leading-relaxed text-[#1C1917] ${
                        largeText ? 'text-base sm:text-lg' : 'text-sm sm:text-base'
                      }`}
                    >
                      <span className="mt-1 font-mono text-xs font-semibold tabular-nums text-[#1E3A8A]">
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {current.evidenceOrData ||
          (current.references && current.references.length > 0) ? (
            <div className="mt-5 rounded-xl border border-[#E5DFD5] bg-[#FBF9F5]">
              <button
                type="button"
                aria-expanded={showQuickDetails}
                onClick={() => setShowQuickDetails((prev) => !prev)}
                className="flex min-h-[44px] w-full items-center justify-between gap-2 px-4 py-2.5 text-left"
              >
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1C1917]">
                  <BookOpen className="h-3.5 w-3.5 text-[#1E3A8A]" />
                  Data Angka &amp; Rujukan (Buka Jika Ditanya Penguji)
                </span>
                <ChevronDown
                  className={`h-4 w-4 text-[#57534E] transition-transform duration-150 ${
                    showQuickDetails ? 'rotate-180 text-[#1E3A8A]' : ''
                  }`}
                />
              </button>
              {showQuickDetails ? (
                <div className="space-y-3 border-t border-[#E5DFD5] px-4 py-3.5">
                  {current.evidenceOrData ? (
                    <div>
                      <p className="text-[11px] font-semibold text-[#1C1917]">
                        Angka &amp; Bukti Cepat
                      </p>
                      <p className="mt-1 font-mono text-xs leading-relaxed text-[#57534E] break-words">
                        {current.evidenceOrData}
                      </p>
                    </div>
                  ) : null}
                  {current.references && current.references.length > 0 ? (
                    <div>
                      <p className="text-[11px] font-semibold text-[#1C1917]">
                        Rujukan Laporan &amp; Pustaka
                      </p>
                      <ol className="mt-1.5 space-y-1">
                        {current.references.map((refItem, refIdx) => (
                          <li
                            key={refIdx}
                            className="flex items-start gap-2 text-xs leading-relaxed text-[#57534E]"
                          >
                            <span className="font-mono text-[11px] font-semibold tabular-nums text-[#1E3A8A] shrink-0">
                              [{refIdx + 1}]
                            </span>
                            <span className="break-words">{refItem}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  ) : null}
                </div>
              ) : null}
            </div>
          ) : null}

          {current.figures && current.figures.length > 0 ? (
            <div className="mt-6 border-t border-[#E5DFD5] pt-5">
              <div className="flex items-center justify-between gap-2">
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#57534E]">
                  <ImageIcon className="h-3.5 w-3.5 text-[#1E3A8A]" />
                  Visual Pendukung Kartu Ini ({current.figures.length})
                </p>
                <span className="text-[11px] text-[#57534E]">
                  Ketuk gambar untuk layar penuh
                </span>
              </div>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {current.figures.map((fig, figIdx) => (
                  <button
                    key={fig.id}
                    type="button"
                    onClick={() => setLightboxIndex(figIdx)}
                    className="group flex items-center gap-3 rounded-xl border border-[#E5DFD5] bg-[#FBF9F5] p-2.5 text-left transition-colors hover:bg-[#F3EFE7]"
                  >
                    <img
                      src={fig.src}
                      alt={fig.title}
                      className="h-16 w-24 rounded-lg border border-[#E5DFD5] bg-white object-contain p-1 shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-[#1C1917] line-clamp-1 group-hover:text-[#1E3A8A]">
                        {fig.title}
                      </p>
                      <p className="mt-0.5 font-serif text-[11px] italic text-[#57534E] line-clamp-2">
                        {fig.caption}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {safeIndex === sections.length - 1 ? (
            <div className="mt-6 rounded-xl border border-[#E5DFD5] bg-[#FBF9F5] p-4 sm:p-5">
              <p className="text-xs font-semibold text-[#1E3A8A]">Kalimat Penutup</p>
              <p
                className={`mt-2 whitespace-pre-line leading-[1.75] text-[#1C1917] ${
                  largeText ? 'text-base sm:text-lg' : 'text-sm sm:text-base'
                }`}
              >
                {profile.closingStatement}
              </p>
            </div>
          ) : null}

          <div className="mt-7 grid grid-cols-2 gap-2.5 border-t border-[#E5DFD5] pt-5 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:justify-between sm:pt-6">
            <button
              type="button"
              onClick={() => {
                setLightboxIndex(null);
                onChangeIndex(safeIndex - 1);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              disabled={safeIndex === 0}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#D6CEBE] bg-white px-4 py-2 text-sm font-medium text-[#1C1917] disabled:opacity-40 hover:bg-[#F3EFE7] whitespace-nowrap shrink-0"
            >
              <ChevronLeft className="h-4 w-4" />
              Sebelumnya
            </button>

            <button
              type="button"
              onClick={() => {
                setLightboxIndex(null);
                onChangeIndex(safeIndex + 1);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              disabled={safeIndex === sections.length - 1}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#1E3A8A] px-5 py-2 text-sm font-semibold text-white disabled:opacity-40 hover:bg-[#172554] whitespace-nowrap shrink-0 sm:order-3"
            >
              Berikutnya
              <ChevronRight className="h-4 w-4" />
            </button>

            {isFocusMode && onExitFocusMode ? (
              <button
                type="button"
                onClick={onExitFocusMode}
                className="col-span-2 min-h-[44px] rounded-lg px-3 py-2 text-xs font-medium text-[#57534E] hover:text-[#1C1917] whitespace-nowrap shrink-0 sm:order-2 sm:col-span-1"
              >
                Kembali ke Ringkasan
              </button>
            ) : null}
          </div>
        </article>
      </div>

      <FigureLightbox
        figures={current.figures || []}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </section>
  );
}
