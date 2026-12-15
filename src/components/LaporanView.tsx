import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUp,
  BookOpen,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  List,
  Printer,
  Search,
  Type,
  X,
} from 'lucide-react';
import { FULL_REPORT_DATA } from '../data/fullReportData';
import type {
  ReportChapter,
  ReportChapterKey,
  ReportContentBlock,
  ReportTableBlock,
  SectionFigure,
} from '../types/handbook';
import { EditorialImage } from './EditorialImage';
import { FigureLightbox } from './FigureLightbox';

export type LaporanFilter = 'all' | ReportChapterKey | 'pustaka';

interface LaporanViewProps {
  initialFilter?: LaporanFilter;
}

const FILTER_OPTIONS: {
  id: LaporanFilter;
  code: string;
  shortLabel: string;
  fullLabel: string;
  pageSpan: string;
}[] = [
  {
    id: 'all',
    code: '00',
    shortLabel: 'Semua Bab',
    fullLabel: 'Semua Bab (1–5) & Daftar Pustaka',
    pageSpan: 'hal. i–108',
  },
  {
    id: '1',
    code: '01',
    shortLabel: 'Bab 1 · Pendahuluan',
    fullLabel: 'Bab 1 · Pendahuluan',
    pageSpan: 'hal. 1–8',
  },
  {
    id: '2',
    code: '02',
    shortLabel: 'Bab 2 · Landasan Teori',
    fullLabel: 'Bab 2 · Landasan Teori',
    pageSpan: 'hal. 9–40',
  },
  {
    id: '3',
    code: '03',
    shortLabel: 'Bab 3 · Metodologi',
    fullLabel: 'Bab 3 · Metodologi Pekerjaan',
    pageSpan: 'hal. 41–50',
  },
  {
    id: '4',
    code: '04',
    shortLabel: 'Bab 4 · Hasil & Pembahasan',
    fullLabel: 'Bab 4 · Hasil dan Pembahasan',
    pageSpan: 'hal. 51–102',
  },
  {
    id: '5',
    code: '05',
    shortLabel: 'Bab 5 · Kesimpulan & Saran',
    fullLabel: 'Bab 5 · Kesimpulan dan Saran',
    pageSpan: 'hal. 103–104',
  },
  {
    id: 'pustaka',
    code: '06',
    shortLabel: 'Daftar Pustaka',
    fullLabel: 'Daftar Pustaka',
    pageSpan: 'hal. 105–108',
  },
];

function blockMatchesQuery(block: ReportContentBlock, q: string): boolean {
  if (!q) return true;
  if (block.type === 'paragraph') {
    return block.text.toLowerCase().includes(q);
  }
  if (block.type === 'subheading') {
    return (
      block.title.toLowerCase().includes(q) ||
      (block.code || '').toLowerCase().includes(q)
    );
  }
  if (block.type === 'list') {
    return block.items.some((item) => item.toLowerCase().includes(q));
  }
  if (block.type === 'table') {
    return (
      block.title.toLowerCase().includes(q) ||
      block.headers.some((h) => h.toLowerCase().includes(q)) ||
      block.rows.some((r) => r.some((cell) => cell.toLowerCase().includes(q)))
    );
  }
  if (block.type === 'figure') {
    return (
      block.title.toLowerCase().includes(q) ||
      block.caption.toLowerCase().includes(q)
    );
  }
  return false;
}

function ReportTableCard({ table }: { table: ReportTableBlock }) {
  const isLong = table.rows.length > 14;
  const [expanded, setExpanded] = useState(!isLong);
  const visibleRows = expanded ? table.rows : table.rows.slice(0, 12);

  return (
    <div className="my-5 overflow-hidden rounded-xl border border-[#E5DFD5] bg-[#FBF9F5]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5DFD5] bg-[#F3EFE7]/70 px-4 py-2.5">
        <p className="text-xs font-semibold text-[#1C1917]">{table.title}</p>
        <span className="font-mono text-[11px] tabular-nums text-[#57534E]">
          {table.rows.length} baris
        </span>
      </div>
      <div className="overflow-x-auto bg-white">
        <table className="w-full min-w-[520px] border-collapse text-left text-xs leading-relaxed">
          <thead>
            <tr className="border-b border-[#E5DFD5] bg-[#FBF9F5] text-[11px] font-semibold text-[#57534E]">
              {table.headers.map((header, idx) => (
                <th key={idx} className="px-3.5 py-2.5 align-top">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F3EFE7]">
            {visibleRows.map((row, rIdx) => {
              const isSectionDivider =
                row.length === 2 &&
                row[0] === 'Skenario Alternatif' &&
                row[1] === '';
              if (isSectionDivider) {
                return (
                  <tr key={rIdx} className="bg-[#F3EFE7]/60">
                    <td
                      colSpan={table.headers.length}
                      className="px-3.5 py-2 text-[11px] font-semibold text-[#1E3A8A]"
                    >
                      Skenario Alternatif
                    </td>
                  </tr>
                );
              }
              return (
                <tr key={rIdx} className="hover:bg-[#FBF9F5]/80">
                  {row.map((cell, cIdx) => {
                    const isStatusCol =
                      table.headers[cIdx]?.toLowerCase() === 'status' &&
                      (cell === 'PASS' || cell === 'FAIL');
                    const isNumericCol =
                      cIdx === 0 && /^(No\.?|Kode)$/i.test(table.headers[0] || '');
                    return (
                      <td
                        key={cIdx}
                        className={`px-3.5 py-2.5 align-top text-[#1C1917] ${
                          isNumericCol
                            ? 'font-mono font-medium tabular-nums text-[#1E3A8A] whitespace-nowrap'
                            : ''
                        }`}
                      >
                        {isStatusCol ? (
                          <span
                            className={`font-mono text-[11px] font-semibold tabular-nums ${
                              cell === 'PASS' ? 'text-[#14532D]' : 'text-[#9A3412]'
                            }`}
                          >
                            {cell === 'PASS' ? 'PASS' : 'FAIL (Diperbaiki)'}
                          </span>
                        ) : (
                          cell || '—'
                        )}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {isLong ? (
        <div className="border-t border-[#E5DFD5] bg-[#FBF9F5] px-4 py-2 text-right no-print">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-[#1E3A8A] hover:underline"
          >
            {expanded
              ? 'Ringkas tabel (tampilkan 12 baris awal)'
              : `Tampilkan seluruh ${table.rows.length} baris`}
          </button>
        </div>
      ) : null}
    </div>
  );
}

export function LaporanView({ initialFilter = 'all' }: LaporanViewProps) {
  const [activeFilter, setActiveFilter] = useState<LaporanFilter>(initialFilter);
  const [searchQuery, setSearchQuery] = useState('');
  const [largeFont, setLargeFont] = useState(false);
  const [showMobileToc, setShowMobileToc] = useState(false);
  const [isFilterPickerOpen, setIsFilterPickerOpen] = useState(false);
  const [showAbstract, setShowAbstract] = useState(true);
  const [lightboxState, setLightboxState] = useState<{
    figures: SectionFigure[];
    index: number;
  } | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const topSectionRef = useRef<HTMLElement | null>(null);
  const filterPickerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setActiveFilter(initialFilter);
  }, [initialFilter]);

  useEffect(() => {
    if (!isFilterPickerOpen) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (
        filterPickerRef.current &&
        !filterPickerRef.current.contains(e.target as Node)
      ) {
        setIsFilterPickerOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    return () => document.removeEventListener('mousedown', handlePointerDown);
  }, [isFilterPickerOpen]);

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 480);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const report = FULL_REPORT_DATA;
  const trimmedQuery = searchQuery.trim().toLowerCase();

  const filteredChapters = useMemo(() => {
    if (activeFilter === 'pustaka') return [];
    const baseChapters: ReportChapter[] =
      activeFilter === 'all'
        ? report.chapters
        : report.chapters.filter((ch) => ch.key === activeFilter);

    if (!trimmedQuery) return baseChapters;

    return baseChapters
      .map((ch) => {
        const chapterMatches =
          ch.title.toLowerCase().includes(trimmedQuery) ||
          ch.summary.toLowerCase().includes(trimmedQuery);
        if (chapterMatches) return ch;
        const matchingSubsections = ch.subsections.filter(
          (sub) =>
            sub.title.toLowerCase().includes(trimmedQuery) ||
            sub.code.toLowerCase().includes(trimmedQuery) ||
            sub.blocks.some((blk) => blockMatchesQuery(blk, trimmedQuery))
        );
        return { ...ch, subsections: matchingSubsections };
      })
      .filter((ch) => ch.subsections.length > 0);
  }, [activeFilter, report.chapters, trimmedQuery]);

  const filteredBibliography = useMemo(() => {
    if (activeFilter !== 'all' && activeFilter !== 'pustaka') return [];
    if (!trimmedQuery) return report.bibliography;
    return report.bibliography.filter((entry) =>
      entry.toLowerCase().includes(trimmedQuery)
    );
  }, [activeFilter, report.bibliography, trimmedQuery]);

  const allFiguresInView = useMemo<SectionFigure[]>(() => {
    const imgs: SectionFigure[] = [];
    filteredChapters.forEach((ch) => {
      ch.subsections.forEach((sub) => {
        sub.blocks.forEach((blk, bIdx) => {
          if (blk.type === 'figure') {
            imgs.push({
              id: `${sub.id}-fig-${bIdx}`,
              src: blk.src,
              title: blk.title,
              caption: blk.caption,
            });
          }
        });
      });
    });
    return imgs;
  }, [filteredChapters]);

  const totalVisibleSubsections = filteredChapters.reduce(
    (sum, ch) => sum + ch.subsections.length,
    0
  );

  const activeFilterIndex = Math.max(
    0,
    FILTER_OPTIONS.findIndex((o) => o.id === activeFilter)
  );
  const currentFilterOption = FILTER_OPTIONS[activeFilterIndex] || FILTER_OPTIONS[0];

  const handleSelectFilter = (nextFilter: LaporanFilter) => {
    setActiveFilter(nextFilter);
    setShowMobileToc(false);
    setIsFilterPickerOpen(false);
    setLightboxState(null);
    topSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleOpenFigure = (src: string, title: string, caption: string) => {
    const idx = allFiguresInView.findIndex(
      (f) => f.src === src && f.caption === caption
    );
    if (idx >= 0) {
      setLightboxState({ figures: allFiguresInView, index: idx });
    } else {
      setLightboxState({
        figures: [{ id: src, src, title, caption }],
        index: 0,
      });
    }
  };

  const proseSizeClass = largeFont
    ? 'text-[16.5px] leading-[1.88] sm:text-[17.5px]'
    : 'text-[15px] leading-[1.82] sm:text-base';

  return (
    <section ref={topSectionRef} className="py-6 sm:py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header Dokumen Laporan */}
        <div className="border-b border-[#E5DFD5] pb-5">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="min-w-0">
              <p className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-medium text-[#57534E]">
                <span>{report.authors}</span>
                <span aria-hidden="true" className="text-[#A8A29E]">
                  ·
                </span>
                <span>{report.institution}</span>
                <span aria-hidden="true" className="text-[#A8A29E]">
                  ·
                </span>
                <span className="font-mono tabular-nums">{report.year}</span>
              </p>
              <h1 className="mt-2 font-serif text-xl font-semibold leading-snug text-[#1C1917] sm:text-3xl max-w-3xl">
                Laporan Kerja Praktik Lengkap (Bab I–V)
              </h1>
              <p className="mt-1.5 text-sm leading-relaxed text-[#57534E] max-w-2xl">
                {report.title}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 no-print shrink-0">
              <button
                type="button"
                onClick={() => setLargeFont((prev) => !prev)}
                className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  largeFont
                    ? 'border-[#1E3A8A] bg-[#F3EFE7] text-[#1E3A8A]'
                    : 'border-[#D6CEBE] bg-white text-[#1C1917] hover:bg-[#F3EFE7]'
                }`}
              >
                <Type className="h-3.5 w-3.5" />
                {largeFont ? 'Huruf Normal' : 'Huruf Besar'}
              </button>

              <a
                href={report.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-[#D6CEBE] bg-white px-3 py-2 text-xs font-medium text-[#1C1917] transition-colors hover:bg-[#F3EFE7] whitespace-nowrap shrink-0"
              >
                <ExternalLink className="h-3.5 w-3.5 text-[#1E3A8A]" />
                PDF Asli
              </a>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-[#1E3A8A] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#172554] whitespace-nowrap shrink-0"
              >
                <Printer className="h-3.5 w-3.5" />
                Cetak / PDF
              </button>
            </div>
          </div>

          {/* Filter Bab 1 sampai Daftar Pustaka bergaya pemilih presentasi + Pencarian */}
          <div className="mt-5 space-y-3 no-print">
            {/* Pemilih ringkas (dropdown) khusus layar HP agar tidak memakan tempat */}
            <div ref={filterPickerRef} className="relative sm:hidden">
              <div className="flex items-center gap-1 rounded-xl border border-[#E5DFD5] bg-white p-1">
                <button
                  type="button"
                  aria-expanded={isFilterPickerOpen}
                  aria-haspopup="listbox"
                  onClick={() => setIsFilterPickerOpen((prev) => !prev)}
                  className="flex min-h-[44px] min-w-0 flex-1 items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left transition-colors hover:bg-[#FBF9F5]"
                >
                  <div className="flex min-w-0 items-center gap-2">
                    <span className="inline-flex shrink-0 items-center rounded bg-[#F3EFE7] px-2 py-0.5 font-mono text-[11px] font-semibold tabular-nums text-[#1E3A8A]">
                      {currentFilterOption.code}/06
                    </span>
                    <span className="truncate text-xs font-semibold text-[#1C1917]">
                      {currentFilterOption.shortLabel}
                    </span>
                  </div>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#57534E] transition-transform duration-150 ${
                      isFilterPickerOpen ? 'rotate-180 text-[#1E3A8A]' : ''
                    }`}
                  />
                </button>

                <div className="flex shrink-0 items-center border-l border-[#E5DFD5] pl-1">
                  <button
                    type="button"
                    aria-label="Bagian laporan sebelumnya"
                    disabled={activeFilterIndex <= 0}
                    onClick={() => {
                      if (activeFilterIndex > 0) {
                        handleSelectFilter(FILTER_OPTIONS[activeFilterIndex - 1].id);
                      }
                    }}
                    className="inline-flex min-h-[44px] min-w-[40px] items-center justify-center rounded-lg text-[#57534E] hover:bg-[#F3EFE7] hover:text-[#1C1917] disabled:opacity-35"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Bagian laporan berikutnya"
                    disabled={activeFilterIndex >= FILTER_OPTIONS.length - 1}
                    onClick={() => {
                      if (activeFilterIndex < FILTER_OPTIONS.length - 1) {
                        handleSelectFilter(FILTER_OPTIONS[activeFilterIndex + 1].id);
                      }
                    }}
                    className="inline-flex min-h-[44px] min-w-[40px] items-center justify-center rounded-lg text-[#57534E] hover:bg-[#F3EFE7] hover:text-[#1C1917] disabled:opacity-35"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {isFilterPickerOpen ? (
                <div
                  role="listbox"
                  aria-label="Filter Bab Laporan"
                  className="absolute left-0 right-0 top-full z-30 mt-1.5 max-h-[55vh] overflow-y-auto divide-y divide-[#F3EFE7] rounded-xl border border-[#D6CEBE] bg-white shadow-lg"
                >
                  {FILTER_OPTIONS.map((opt) => {
                    const active = opt.id === activeFilter;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        role="option"
                        aria-selected={active}
                        onClick={() => handleSelectFilter(opt.id)}
                        className={`flex min-h-[48px] w-full items-center justify-between gap-3 px-3.5 py-2.5 text-left transition-colors ${
                          active
                            ? 'bg-[#F3EFE7] text-[#1C1917]'
                            : 'bg-white text-[#1C1917] hover:bg-[#FBF9F5]'
                        }`}
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5 text-[11px] text-[#57534E]">
                            <span className="font-mono font-semibold tabular-nums text-[#1E3A8A]">
                              {opt.code}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono tabular-nums">{opt.pageSpan}</span>
                          </div>
                          <p
                            className={`mt-0.5 text-xs leading-snug ${
                              active ? 'font-semibold text-[#1C1917]' : 'font-medium'
                            }`}
                          >
                            {opt.fullLabel}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              ) : null}
            </div>

            {/* Deretan tombol bernomor gaya pemilih presentasi di layar tablet & desktop */}
            <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
              <div
                role="tablist"
                aria-label="Filter Bab Laporan"
                className="hidden flex-wrap items-center gap-1.5 sm:flex"
              >
                {FILTER_OPTIONS.map((opt) => {
                  const isSelected = activeFilter === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => handleSelectFilter(opt.id)}
                      className={`min-h-[40px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        isSelected
                          ? 'bg-[#1C1917] text-white'
                          : 'border border-[#E5DFD5] bg-white text-[#57534E] hover:bg-[#F3EFE7] hover:text-[#1C1917]'
                      }`}
                    >
                      <span
                        className={`font-mono tabular-nums mr-1.5 ${
                          isSelected ? 'text-[#93C5FD]' : 'text-[#57534E]'
                        }`}
                      >
                        {opt.code}
                      </span>
                      {opt.shortLabel}
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full lg:max-w-xs shrink-0">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#57534E]" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari istilah, tabel, atau subbab..."
                  aria-label="Cari di dalam laporan lengkap"
                  className="min-h-[40px] w-full rounded-lg border border-[#D6CEBE] bg-white py-2 pl-9 pr-9 text-sm text-[#1C1917] placeholder:text-[#78716C] focus:border-[#1E3A8A] focus:outline-none"
                />
                {searchQuery ? (
                  <button
                    type="button"
                    aria-label="Hapus pencarian"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-[#57534E] hover:text-[#1C1917]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                ) : null}
              </div>
            </div>
          </div>

          <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#57534E]">
            <span>
              Menampilkan:{' '}
              <span className="font-semibold text-[#1C1917]">
                {FILTER_OPTIONS.find((o) => o.id === activeFilter)?.fullLabel}
              </span>
            </span>
            {activeFilter !== 'pustaka' ? (
              <>
                <span aria-hidden="true" className="text-[#A8A29E]">
                  ·
                </span>
                <span className="font-mono tabular-nums">
                  {totalVisibleSubsections} subbab
                </span>
                <span aria-hidden="true" className="text-[#A8A29E]">
                  ·
                </span>
                <span className="font-mono tabular-nums">
                  {allFiguresInView.length} visual
                </span>
              </>
            ) : (
              <>
                <span aria-hidden="true" className="text-[#A8A29E]">
                  ·
                </span>
                <span className="font-mono tabular-nums">
                  {filteredBibliography.length} pustaka
                </span>
              </>
            )}
            {trimmedQuery ? (
              <>
                <span aria-hidden="true" className="text-[#A8A29E]">
                  ·
                </span>
                <span className="text-[#1E3A8A] font-medium">
                  Filter kata kunci: &ldquo;{searchQuery.trim()}&rdquo;
                </span>
              </>
            ) : null}
          </p>
        </div>

        {/* Navigasi Subbab Ringkas untuk Layar HP */}
        {filteredChapters.length > 0 ? (
          <div className="mt-4 lg:hidden no-print">
            <button
              type="button"
              aria-expanded={showMobileToc}
              onClick={() => setShowMobileToc((prev) => !prev)}
              className="flex min-h-[44px] w-full items-center justify-between gap-2 rounded-xl border border-[#E5DFD5] bg-white px-4 py-2.5 text-left"
            >
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#1C1917]">
                <List className="h-4 w-4 text-[#1E3A8A]" />
                Daftar Subbab (Lompat Cepat)
              </span>
              <ChevronDown
                className={`h-4 w-4 text-[#57534E] transition-transform ${
                  showMobileToc ? 'rotate-180 text-[#1E3A8A]' : ''
                }`}
              />
            </button>

            {showMobileToc ? (
              <div className="mt-1.5 max-h-[52vh] overflow-y-auto rounded-xl border border-[#D6CEBE] bg-white p-3 space-y-3">
                {filteredChapters.map((ch) => (
                  <div key={ch.key}>
                    <p className="text-[11px] font-semibold text-[#1E3A8A]">
                      {ch.label} · {ch.title}
                    </p>
                    <div className="mt-1 space-y-1">
                      {ch.subsections.map((sub) => (
                        <a
                          key={sub.id}
                          href={`#${sub.id}`}
                          onClick={() => setShowMobileToc(false)}
                          className="flex items-baseline gap-2 rounded-lg px-2 py-1.5 text-xs text-[#1C1917] hover:bg-[#F3EFE7]"
                        >
                          <span className="font-mono text-[11px] font-semibold tabular-nums text-[#1E3A8A] shrink-0">
                            {sub.code}
                          </span>
                          <span className="leading-snug">{sub.title}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        ) : null}

        {/* Tata Letak Utama: Sidebar Daftar Subbab (Desktop) + Konten Laporan */}
        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {filteredChapters.length > 0 || filteredBibliography.length > 0 ? (
            <aside className="hidden lg:block lg:col-span-3 no-print">
              <div className="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto rounded-xl border border-[#E5DFD5] bg-white p-4">
                <p className="text-xs font-semibold text-[#1C1917]">
                  Daftar Isi Laporan
                </p>
                <p className="mt-0.5 text-[11px] text-[#57534E]">
                  Klik subbab untuk lompat langsung
                </p>

                <nav
                  aria-label="Daftar subbab laporan"
                  className="mt-3 space-y-4 border-t border-[#F3EFE7] pt-3"
                >
                  {filteredChapters.map((ch) => (
                    <div key={ch.key}>
                      <a
                        href={`#chapter-${ch.key}`}
                        className="flex items-baseline justify-between gap-2 text-xs font-semibold text-[#1E3A8A] hover:underline"
                      >
                        <span>
                          {ch.label}: {ch.title}
                        </span>
                      </a>
                      <ul className="mt-1.5 space-y-1">
                        {ch.subsections.map((sub) => (
                          <li key={sub.id}>
                            <a
                              href={`#${sub.id}`}
                              className="flex items-start gap-1.5 rounded-md px-2 py-1 text-xs leading-snug text-[#57534E] transition-colors hover:bg-[#F3EFE7] hover:text-[#1C1917]"
                            >
                              <span className="font-mono text-[11px] font-medium tabular-nums text-[#1E3A8A] shrink-0">
                                {sub.code}
                              </span>
                              <span>{sub.title}</span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}

                  {filteredBibliography.length > 0 ? (
                    <div className="border-t border-[#F3EFE7] pt-2.5">
                      <a
                        href="#laporan-pustaka"
                        className="block text-xs font-semibold text-[#1E3A8A] hover:underline"
                      >
                        Daftar Pustaka ({filteredBibliography.length})
                      </a>
                    </div>
                  ) : null}
                </nav>
              </div>
            </aside>
          ) : null}

          <div
            className={
              filteredChapters.length > 0 || filteredBibliography.length > 0
                ? 'lg:col-span-9 space-y-8'
                : 'lg:col-span-12'
            }
          >
            {/* Ringkasan Abstrak saat mode Semua Bab */}
            {activeFilter === 'all' && !trimmedQuery ? (
              <article className="rounded-xl border border-[#E5DFD5] bg-white p-5 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-medium text-[#57534E]">
                      Ringkasan Awal · hal. i
                    </p>
                    <h2 className="mt-1 font-serif text-lg font-semibold text-[#1C1917] sm:text-xl">
                      Abstrak Laporan Kerja Praktik
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowAbstract((prev) => !prev)}
                    className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-[#D6CEBE] px-3 py-1.5 text-xs font-medium text-[#1C1917] hover:bg-[#F3EFE7] no-print"
                  >
                    {showAbstract ? 'Sembunyikan' : 'Tampilkan'}
                  </button>
                </div>

                {showAbstract ? (
                  <div className="mt-4 border-t border-[#F3EFE7] pt-4">
                    <p
                      className={`max-w-prose text-[#1C1917] ${proseSizeClass}`}
                    >
                      {report.abstractText}
                    </p>
                    <p className="mt-4 text-xs text-[#57534E]">
                      <span className="font-semibold text-[#1C1917]">
                        Kata Kunci:
                      </span>{' '}
                      {report.keywords.join(' · ')}
                    </p>
                  </div>
                ) : null}
              </article>
            ) : null}

            {/* State Kosong Pencarian */}
            {filteredChapters.length === 0 && filteredBibliography.length === 0 ? (
              <div className="rounded-xl border border-[#E5DFD5] bg-white p-8 text-center">
                <BookOpen className="mx-auto h-7 w-7 text-[#57534E]" />
                <h2 className="mt-3 font-serif text-lg font-semibold text-[#1C1917]">
                  Tidak ada bagian yang cocok
                </h2>
                <p className="mt-1 text-sm text-[#57534E]">
                  Coba ubah filter bab ke{' '}
                  <span className="font-medium text-[#1C1917]">Semua Bab</span>{' '}
                  atau gunakan kata kunci lain.
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                  {searchQuery ? (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="min-h-[42px] rounded-lg border border-[#D6CEBE] bg-white px-4 py-2 text-xs font-medium text-[#1C1917] hover:bg-[#F3EFE7]"
                    >
                      Hapus Kata Kunci
                    </button>
                  ) : null}
                  {activeFilter !== 'all' ? (
                    <button
                      type="button"
                      onClick={() => handleSelectFilter('all')}
                      className="min-h-[42px] rounded-lg bg-[#1E3A8A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#172554]"
                    >
                      Tampilkan Semua Bab
                    </button>
                  ) : null}
                </div>
              </div>
            ) : null}

            {/* Daftar Bab 1..5 */}
            {filteredChapters.map((chapter) => (
              <article
                key={chapter.key}
                id={`chapter-${chapter.key}`}
                className="rounded-xl border border-[#E5DFD5] bg-white p-5 sm:p-8 scroll-mt-20"
              >
                <header className="border-b border-[#E5DFD5] pb-5">
                  <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#57534E]">
                    <span className="font-mono font-semibold text-[#1E3A8A]">
                      {chapter.romanLabel}
                    </span>
                    <span aria-hidden="true" className="text-[#A8A29E]">
                      ·
                    </span>
                    <span className="font-mono tabular-nums">
                      {chapter.pageRange}
                    </span>
                    <span aria-hidden="true" className="text-[#A8A29E]">
                      ·
                    </span>
                    <span className="font-mono tabular-nums">
                      {chapter.subsections.length} subbab
                    </span>
                  </p>
                  <h2 className="mt-2 font-serif text-2xl font-semibold leading-snug text-[#1C1917] sm:text-[1.75rem]">
                    {chapter.label}: {chapter.title}
                  </h2>
                  <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#57534E]">
                    {chapter.summary}
                  </p>
                </header>

                <div className="mt-7 space-y-10 divide-y divide-[#F3EFE7]">
                  {chapter.subsections.map((sub) => (
                    <section
                      key={sub.id}
                      id={sub.id}
                      className="pt-8 first:pt-0 scroll-mt-20"
                    >
                      <h3 className="flex items-baseline gap-2.5 font-serif text-lg font-semibold leading-snug text-[#1C1917] sm:text-xl">
                        <span className="font-mono text-sm font-semibold tabular-nums text-[#1E3A8A] shrink-0">
                          {sub.code}
                        </span>
                        <span>{sub.title}</span>
                      </h3>

                      <div className="mt-4 space-y-4">
                        {sub.blocks.map((block, bIdx) => {
                          if (block.type === 'subheading') {
                            return (
                              <h4
                                key={bIdx}
                                className="pt-3 font-sans text-sm font-semibold text-[#1C1917] sm:text-base"
                              >
                                {block.code ? (
                                  <span className="mr-2 font-mono text-xs font-semibold tabular-nums text-[#1E3A8A]">
                                    {block.code}
                                  </span>
                                ) : null}
                                {block.title}
                              </h4>
                            );
                          }

                          if (block.type === 'paragraph') {
                            return (
                              <p
                                key={bIdx}
                                className={`max-w-prose text-[#1C1917] ${proseSizeClass}`}
                              >
                                {block.text}
                              </p>
                            );
                          }

                          if (block.type === 'list') {
                            return (
                              <ul
                                key={bIdx}
                                className="max-w-prose space-y-2 pl-1 text-[#1C1917]"
                              >
                                {block.items.map((item, iIdx) => (
                                  <li
                                    key={iIdx}
                                    className={`flex items-start gap-2.5 ${proseSizeClass}`}
                                  >
                                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#1E3A8A] shrink-0" />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            );
                          }

                          if (block.type === 'table') {
                            return <ReportTableCard key={bIdx} table={block} />;
                          }

                          if (block.type === 'figure') {
                            return (
                              <div key={bIdx} className="my-5 max-w-2xl">
                                <EditorialImage
                                  src={block.src}
                                  alt={block.title}
                                  caption={block.caption}
                                  aspectClass="aspect-[16/10]"
                                  fit="contain"
                                  onZoom={() =>
                                    handleOpenFigure(
                                      block.src,
                                      block.title,
                                      block.caption
                                    )
                                  }
                                />
                              </div>
                            );
                          }

                          return null;
                        })}
                      </div>
                    </section>
                  ))}
                </div>
              </article>
            ))}

            {/* Bagian Daftar Pustaka */}
            {filteredBibliography.length > 0 ? (
              <article
                id="laporan-pustaka"
                className="rounded-xl border border-[#E5DFD5] bg-white p-5 sm:p-8 scroll-mt-20"
              >
                <header className="border-b border-[#E5DFD5] pb-4">
                  <p className="flex flex-wrap items-center gap-x-2 text-xs font-medium text-[#57534E]">
                    <span className="font-mono font-semibold text-[#1E3A8A]">
                      DAFTAR PUSTAKA
                    </span>
                    <span aria-hidden="true" className="text-[#A8A29E]">
                      ·
                    </span>
                    <span className="font-mono tabular-nums">hal. 105–108</span>
                    <span aria-hidden="true" className="text-[#A8A29E]">
                      ·
                    </span>
                    <span className="font-mono tabular-nums">
                      {filteredBibliography.length} sumber rujukan
                    </span>
                  </p>
                  <h2 className="mt-1.5 font-serif text-xl font-semibold text-[#1C1917] sm:text-2xl">
                    Daftar Pustaka Laporan Kerja Praktik
                  </h2>
                </header>

                <ol className="mt-5 divide-y divide-[#F3EFE7]">
                  {filteredBibliography.map((entry, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 py-3 first:pt-0 last:pb-0 text-sm leading-relaxed text-[#1C1917]"
                    >
                      <span className="mt-0.5 font-mono text-xs font-semibold tabular-nums text-[#1E3A8A] shrink-0">
                        [{String(idx + 1).padStart(2, '0')}]
                      </span>
                      <span className="break-words">{entry}</span>
                    </li>
                  ))}
                </ol>
              </article>
            ) : null}

            {/* Navigasi Cepat Antar-Bab di Bawah Halaman */}
            {activeFilter !== 'all' && activeFilter !== 'pustaka' ? (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E5DFD5] bg-white p-4 no-print">
                <button
                  type="button"
                  disabled={activeFilter === '1'}
                  onClick={() => {
                    const prevNum = String(Number(activeFilter) - 1) as ReportChapterKey;
                    handleSelectFilter(prevNum);
                  }}
                  className="min-h-[42px] rounded-lg border border-[#D6CEBE] bg-white px-4 py-2 text-xs font-medium text-[#1C1917] hover:bg-[#F3EFE7] disabled:opacity-40"
                >
                  Bab Sebelumnya
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectFilter('all')}
                  className="min-h-[42px] rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] px-4 py-2 text-xs font-medium text-[#1E3A8A] hover:bg-[#F3EFE7]"
                >
                  Lihat Semua Bab (1–5)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (activeFilter === '5') {
                      handleSelectFilter('pustaka');
                    } else {
                      const nextNum = String(Number(activeFilter) + 1) as ReportChapterKey;
                      handleSelectFilter(nextNum);
                    }
                  }}
                  className="min-h-[42px] rounded-lg bg-[#1E3A8A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#172554]"
                >
                  {activeFilter === '5' ? 'Lanjut ke Daftar Pustaka' : 'Bab Berikutnya'}
                </button>
              </div>
            ) : null}
          </div>
        </div>
      </div>

      {showScrollTop ? (
        <button
          type="button"
          aria-label="Kembali ke atas"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-16 right-4 z-30 inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#D6CEBE] bg-white px-3.5 py-2 text-xs font-semibold text-[#1C1917] shadow-md transition-colors hover:bg-[#F3EFE7] md:bottom-6 md:right-6 no-print"
        >
          <ArrowUp className="h-4 w-4 text-[#1E3A8A]" />
          Ke Atas
        </button>
      ) : null}

      <FigureLightbox
        figures={lightboxState?.figures || []}
        activeIndex={lightboxState ? lightboxState.index : null}
        onClose={() => setLightboxState(null)}
        onChangeIndex={(nextIdx) =>
          setLightboxState((prev) =>
            prev && nextIdx !== null ? { ...prev, index: nextIdx } : null
          )
        }
      />
    </section>
  );
}
