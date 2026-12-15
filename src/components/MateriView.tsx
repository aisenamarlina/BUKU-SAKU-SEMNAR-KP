import { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  BookOpen,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  FileText,
  FileUp,
  Image as ImageIcon,
  Pencil,
  Plus,
  Printer,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import type {
  CitationEntry,
  PresentationSection,
  SectionFigure,
} from '../types/handbook';
import { EditorialImage } from './EditorialImage';
import { FigureLightbox } from './FigureLightbox';

interface MateriViewProps {
  sections: PresentationSection[];
  citations?: CitationEntry[];
  openingGreeting?: string;
  closingStatement?: string;
  viewMode: 'section' | 'full';
  onChangeViewMode: (mode: 'section' | 'full') => void;
  selectedSectionId: string;
  lastSavedLabel?: string;
  onSelectSection: (id: string) => void;
  onUpdateSection: (section: PresentationSection) => void;
  onAddSection: () => string;
  onDeleteSection: (id: string) => void;
  onMoveSection: (id: string, direction: 'up' | 'down') => void;
  onOpenInNaskah: (id: string) => void;
  onOpenImportDocx: () => void;
  onOpenQa: () => void;
}

export function MateriView({
  sections,
  citations = [],
  openingGreeting = '',
  closingStatement = '',
  viewMode,
  onChangeViewMode,
  selectedSectionId,
  lastSavedLabel,
  onSelectSection,
  onUpdateSection,
  onAddSection,
  onDeleteSection,
  onMoveSection,
  onOpenInNaskah,
  onOpenImportDocx,
  onOpenQa,
}: MateriViewProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [newPointText, setNewPointText] = useState('');
  const [lightboxState, setLightboxState] = useState<{
    figures: SectionFigure[];
    index: number;
  } | null>(null);
  const [isMobilePickerOpen, setIsMobilePickerOpen] = useState(false);
  const [showCitationsCatalog, setShowCitationsCatalog] = useState(false);
  const [citationSearch, setCitationSearch] = useState('');
  const [showSectionDetails, setShowSectionDetails] = useState(false);
  const mobilePickerRef = useRef<HTMLDivElement | null>(null);
  const sectionCardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isMobilePickerOpen) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (
        mobilePickerRef.current &&
        !mobilePickerRef.current.contains(e.target as Node)
      ) {
        setIsMobilePickerOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    return () => document.removeEventListener('mousedown', handlePointerDown);
  }, [isMobilePickerOpen]);

  const activeSection =
    sections.find((s) => s.id === selectedSectionId) || sections[0] || null;

  useEffect(() => {
    setShowSectionDetails(false);
  }, [selectedSectionId]);
  const isEditing = activeSection ? editingId === activeSection.id : false;
  const activeFigures = activeSection?.figures || [];

  const totalMinutes = sections.reduce(
    (sum, sec) => sum + (Number(sec.durationMinutes) || 0),
    0
  );

  const handlePointChange = (idx: number, value: string) => {
    if (!activeSection) return;
    const next = [...activeSection.talkingPoints];
    next[idx] = value;
    onUpdateSection({ ...activeSection, talkingPoints: next });
  };

  const handleRemovePoint = (idx: number) => {
    if (!activeSection) return;
    const next = activeSection.talkingPoints.filter((_, i) => i !== idx);
    onUpdateSection({ ...activeSection, talkingPoints: next });
  };

  const handleAddPoint = () => {
    if (!activeSection || !newPointText.trim()) return;
    onUpdateSection({
      ...activeSection,
      talkingPoints: [
        ...activeSection.talkingPoints.filter((p) => p.trim() !== ''),
        newPointText.trim(),
      ],
    });
    setNewPointText('');
  };

  const handleToggleEdit = () => {
    if (!activeSection) return;
    if (isEditing) {
      const cleanedPoints = activeSection.talkingPoints
        .map((p) => p.trim())
        .filter(Boolean);
      if (newPointText.trim()) {
        cleanedPoints.push(newPointText.trim());
        setNewPointText('');
      }
      const cleanedRefs = (activeSection.references || [])
        .map((r) => r.trim())
        .filter(Boolean);
      onUpdateSection({
        ...activeSection,
        talkingPoints: cleanedPoints.length > 0 ? cleanedPoints : [''],
        references: cleanedRefs,
      });
      setEditingId(null);
      setConfirmDeleteId(null);
    } else {
      setEditingId(activeSection.id);
    }
  };

  const handleCreateSectionAndEdit = () => {
    const newId = onAddSection();
    onChangeViewMode('section');
    setEditingId(newId);
    setConfirmDeleteId(null);
    setLightboxState(null);
    setIsMobilePickerOpen(false);
    window.setTimeout(() => {
      sectionCardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const handleJumpEditFromFull = (secId: string) => {
    onSelectSection(secId);
    onChangeViewMode('section');
    setEditingId(secId);
    setLightboxState(null);
    window.setTimeout(() => {
      sectionCardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const activeIndex = activeSection
    ? sections.findIndex((s) => s.id === activeSection.id)
    : -1;

  const filteredCitations = citations.filter((cit) => {
    const q = citationSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      cit.citation.toLowerCase().includes(q) ||
      cit.topic.toLowerCase().includes(q) ||
      cit.reportLocation.toLowerCase().includes(q)
    );
  });

  return (
    <section id="materi-utama" className="py-6 sm:py-10 scroll-mt-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-5 flex flex-col gap-4 border-b border-[#E5DFD5] pb-4 sm:mb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-serif text-xl font-semibold text-[#1C1917] sm:text-[1.75rem]">
              Susunan Bab &amp; Naskah Presentasi
            </h2>
            <p className="mt-1 max-w-2xl text-xs leading-relaxed text-[#57534E] sm:text-sm">
              {viewMode === 'full'
                ? 'Menampilkan seluruh naskah presentasi secara berurutan dari Pembukaan hingga Kesimpulan untuk dibaca santai.'
                : 'Pilih bagian slide untuk latihan per bab, atau beralih ke “Baca Keseluruhan” untuk membaca semua materi sekaligus.'}{' '}
              Total estimasi:{' '}
              <span className="font-mono font-medium tabular-nums text-[#1C1917]">
                {totalMinutes} menit
              </span>
              .
            </p>
          </div>
          <div className="flex flex-col gap-2 sm:items-end no-print">
            <div className="inline-grid grid-cols-2 rounded-lg border border-[#D6CEBE] bg-[#F3EFE7] p-1">
              <button
                type="button"
                onClick={() => onChangeViewMode('section')}
                className={`min-h-[38px] rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  viewMode === 'section'
                    ? 'bg-white text-[#1C1917] shadow-xs'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                Per Bagian ({sections.length})
              </button>
              <button
                type="button"
                onClick={() => onChangeViewMode('full')}
                className={`min-h-[38px] rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  viewMode === 'full'
                    ? 'bg-[#1E3A8A] text-white shadow-xs'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                Baca Keseluruhan
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-2">
              <button
                type="button"
                onClick={onOpenImportDocx}
                className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg border border-[#D6CEBE] bg-white px-3.5 py-1.5 text-xs font-medium text-[#1C1917] transition-colors hover:bg-[#F3EFE7] whitespace-nowrap shrink-0"
              >
                <FileUp className="h-3.5 w-3.5 text-[#1E3A8A]" />
                Impor .docx
              </button>
              <button
                type="button"
                onClick={handleCreateSectionAndEdit}
                className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg border border-[#D6CEBE] bg-white px-3.5 py-1.5 text-xs font-medium text-[#1C1917] transition-colors hover:bg-[#F3EFE7] whitespace-nowrap shrink-0"
              >
                <Plus className="h-3.5 w-3.5" />
                Tambah Bagian
              </button>
            </div>
          </div>
        </div>

        {viewMode === 'full' ? (
          <div className="space-y-6">
            <div className="rounded-xl border border-[#E5DFD5] bg-white p-4 sm:p-6 no-print">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-serif text-base font-semibold text-[#1C1917] sm:text-lg">
                    Daftar Isi Materi Keseluruhan
                  </h3>
                  <p className="mt-0.5 text-xs text-[#57534E]">
                    Ketuk judul bagian mana saja untuk langsung melompat ke bacaannya.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] px-3.5 py-2 text-xs font-medium text-[#1C1917] hover:bg-[#F3EFE7] whitespace-nowrap shrink-0"
                >
                  <Printer className="h-3.5 w-3.5 text-[#1E3A8A]" />
                  Cetak / PDF
                </button>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:grid-cols-3">
                {openingGreeting.trim() ? (
                  <a
                    href="#full-opening"
                    className="flex items-center gap-2 rounded-lg border border-[#E5DFD5] bg-[#FBF9F5] px-3 py-2 text-xs font-medium text-[#1C1917] hover:bg-[#F3EFE7]"
                  >
                    <span className="font-mono text-[11px] font-semibold text-[#1E3A8A]">
                      00
                    </span>
                    <span className="truncate">Salam Pembuka</span>
                  </a>
                ) : null}
                {sections.map((sec, idx) => (
                  <a
                    key={sec.id}
                    href={`#full-${sec.id}`}
                    className="flex items-center gap-2 rounded-lg border border-[#E5DFD5] bg-[#FBF9F5] px-3 py-2 text-xs font-medium text-[#1C1917] hover:bg-[#F3EFE7]"
                  >
                    <span className="font-mono text-[11px] font-semibold tabular-nums text-[#1E3A8A] shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="truncate">{sec.title}</span>
                    <span className="ml-auto font-mono text-[10.5px] text-[#57534E] shrink-0">
                      {sec.slideRef}
                    </span>
                  </a>
                ))}
                {closingStatement.trim() ? (
                  <a
                    href="#full-closing"
                    className="flex items-center gap-2 rounded-lg border border-[#E5DFD5] bg-[#FBF9F5] px-3 py-2 text-xs font-medium text-[#1C1917] hover:bg-[#F3EFE7]"
                  >
                    <span className="font-mono text-[11px] font-semibold text-[#1E3A8A]">
                      ++
                    </span>
                    <span className="truncate">Kalimat Penutup</span>
                  </a>
                ) : null}
              </div>
            </div>

            {openingGreeting.trim() ? (
              <article
                id="full-opening"
                className="rounded-xl border border-[#E5DFD5] bg-white p-5 sm:p-8 scroll-mt-16"
              >
                <p className="text-xs font-semibold text-[#1E3A8A]">
                  Pembukaan Sidang (Dibaca Pertama)
                </p>
                <p className="mt-2.5 max-w-prose whitespace-pre-line text-[15px] leading-[1.8] text-[#1C1917] sm:text-base">
                  {openingGreeting}
                </p>
              </article>
            ) : null}

            {sections.map((sec, idx) => {
              const secFigures = sec.figures || [];
              const visiblePoints = sec.talkingPoints.filter((p) => p.trim() !== '');
              const visibleRefs = (sec.references || []).filter((r) => r.trim() !== '');
              return (
                <article
                  key={sec.id}
                  id={`full-${sec.id}`}
                  className="rounded-xl border border-[#E5DFD5] bg-white p-5 sm:p-8 scroll-mt-16 print-break-inside-avoid"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#E5DFD5] pb-4">
                    <div>
                      <p className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-medium text-[#57534E]">
                        <span className="font-mono font-semibold tabular-nums text-[#1E3A8A]">
                          Bagian {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span aria-hidden="true" className="text-[#A8A29E]">
                          ·
                        </span>
                        <span>{sec.slideRef}</span>
                        <span aria-hidden="true" className="text-[#A8A29E]">
                          ·
                        </span>
                        <span className="font-mono tabular-nums">
                          {sec.durationMinutes} menit
                        </span>
                      </p>
                      <h3 className="mt-1.5 font-serif text-xl font-semibold leading-snug text-[#1C1917] sm:text-2xl">
                        {sec.title}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleJumpEditFromFull(sec.id)}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#D6CEBE] bg-white px-3 py-1.5 text-xs font-medium text-[#57534E] hover:bg-[#F3EFE7] hover:text-[#1C1917] no-print"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      Sunting Bagian Ini
                    </button>
                  </div>

                  <div className="mt-5 space-y-5">
                    {sec.scriptNotes.trim() ? (
                      <div className="rounded-xl border border-[#D6CEBE] bg-[#FBF9F5] p-4 sm:p-5">
                        <p className="text-xs font-semibold text-[#1E3A8A]">
                          Kalimat Siap Ucap
                        </p>
                        <p className="mt-2 max-w-prose whitespace-pre-line text-[15px] leading-[1.8] text-[#1C1917] sm:text-base">
                          {sec.scriptNotes}
                        </p>
                        {sec.keyMessage.trim() ? (
                          <p className="mt-3 border-t border-[#E5DFD5] pt-2.5 text-xs leading-relaxed text-[#57534E]">
                            <span className="font-semibold text-[#1C1917]">Inti:</span>{' '}
                            {sec.keyMessage}
                          </p>
                        ) : null}
                      </div>
                    ) : null}

                    {visiblePoints.length > 0 ? (
                      <div>
                        <h4 className="text-sm font-semibold text-[#1C1917]">
                          Poin Penting
                        </h4>
                        <ol className="mt-2 space-y-2">
                          {visiblePoints.map((pt, pIdx) => (
                            <li
                              key={pIdx}
                              className="flex items-start gap-2.5 text-sm leading-relaxed text-[#1C1917] sm:text-[15px]"
                            >
                              <span className="mt-0.5 font-mono text-xs font-semibold tabular-nums text-[#1E3A8A]">
                                {String(pIdx + 1).padStart(2, '0')}.
                              </span>
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    ) : null}

                    {sec.evidenceOrData ? (
                      <div>
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-[#57534E]">
                          Angka &amp; Data Kunci
                        </h4>
                        <ul className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                          {sec.evidenceOrData
                            .split('·')
                            .map((part) => part.trim())
                            .filter(Boolean)
                            .map((fact, fIdx) => (
                              <li
                                key={fIdx}
                                className="rounded-md border border-[#E5DFD5] bg-[#FBF9F5] px-2.5 py-1.5 font-mono text-[11.5px] leading-relaxed text-[#57534E] break-words"
                              >
                                {fact}
                              </li>
                            ))}
                        </ul>
                      </div>
                    ) : null}

                    {secFigures.length > 0 ? (
                      <div className="border-t border-[#E5DFD5] pt-4">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h4 className="text-sm font-semibold text-[#1C1917]">
                            Visual &amp; Diagram Pendukung
                          </h4>
                          <span className="font-mono text-xs text-[#57534E] no-print">
                            {secFigures.length} visual · ketuk perbesar
                          </span>
                        </div>
                        <div
                          className={`mt-3 grid grid-cols-1 gap-4 ${
                            secFigures.length > 1 ? 'sm:grid-cols-2' : ''
                          }`}
                        >
                          {secFigures.map((fig, figIdx) => (
                            <EditorialImage
                              key={fig.id}
                              src={fig.src}
                              alt={fig.title}
                              caption={fig.caption}
                              aspectClass={
                                secFigures.length === 1
                                  ? 'aspect-[16/9]'
                                  : 'aspect-[4/3]'
                              }
                              fit="contain"
                              onZoom={() =>
                                setLightboxState({ figures: secFigures, index: figIdx })
                              }
                            />
                          ))}
                        </div>
                      </div>
                    ) : null}

                    {visibleRefs.length > 0 ? (
                      <div className="border-t border-[#F3EFE7] pt-3">
                        <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#57534E]">
                          <BookOpen className="h-3 w-3 text-[#1E3A8A]" />
                          Rujukan
                        </p>
                        <ol className="mt-1.5 space-y-1">
                          {visibleRefs.map((refLine, rIdx) => (
                            <li
                              key={rIdx}
                              className="flex items-start gap-2 text-xs leading-relaxed text-[#57534E]"
                            >
                              <span className="font-mono text-[11px] font-semibold tabular-nums text-[#1E3A8A] shrink-0">
                                [{rIdx + 1}]
                              </span>
                              <span className="break-words">{refLine}</span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    ) : null}
                  </div>
                </article>
              );
            })}

            {closingStatement.trim() ? (
              <article
                id="full-closing"
                className="rounded-xl border border-[#E5DFD5] bg-white p-5 sm:p-8 scroll-mt-16"
              >
                <p className="text-xs font-semibold text-[#1E3A8A]">
                  Kalimat Penutup Sidang
                </p>
                <p className="mt-2.5 max-w-prose whitespace-pre-line text-[15px] leading-[1.8] text-[#1C1917] sm:text-base">
                  {closingStatement}
                </p>
              </article>
            ) : null}

            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between no-print">
              <button
                type="button"
                onClick={() => {
                  onChangeViewMode('section');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#D6CEBE] bg-white px-4 py-2 text-xs font-medium text-[#1C1917] hover:bg-[#F3EFE7] sm:text-sm"
              >
                Kembali ke Tampilan Per Bagian
              </button>
              <button
                type="button"
                onClick={onOpenQa}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-[#1E3A8A] px-5 py-2 text-xs font-semibold text-white hover:bg-[#172554] sm:text-sm"
              >
                Lanjut Baca Bank Tanya Jawab
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Pemilih Bab ringkas (dropdown) khusus layar HP / tablet agar tidak memakan tempat */}
        {activeSection ? (
          <div ref={mobilePickerRef} className="relative mb-4 lg:hidden">
            <div className="flex items-center gap-1 rounded-xl border border-[#E5DFD5] bg-white p-1">
              <button
                type="button"
                aria-expanded={isMobilePickerOpen}
                aria-haspopup="listbox"
                onClick={() => setIsMobilePickerOpen((prev) => !prev)}
                className="flex min-h-[44px] min-w-0 flex-1 items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left transition-colors hover:bg-[#FBF9F5]"
              >
                <div className="flex min-w-0 items-center gap-2">
                  <span className="inline-flex shrink-0 items-center rounded bg-[#F3EFE7] px-2 py-0.5 font-mono text-[11px] font-semibold tabular-nums text-[#1E3A8A]">
                    {String(activeIndex + 1).padStart(2, '0')}/
                    {String(sections.length).padStart(2, '0')}
                  </span>
                  <span className="truncate text-xs font-semibold text-[#1C1917] sm:text-sm">
                    {activeSection.title}
                  </span>
                </div>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[#57534E] transition-transform duration-150 ${
                    isMobilePickerOpen ? 'rotate-180 text-[#1E3A8A]' : ''
                  }`}
                />
              </button>

              <div className="flex shrink-0 items-center border-l border-[#E5DFD5] pl-1">
                <button
                  type="button"
                  aria-label="Bab sebelumnya"
                  disabled={activeIndex <= 0}
                  onClick={() => {
                    if (activeIndex > 0) {
                      onSelectSection(sections[activeIndex - 1].id);
                      setConfirmDeleteId(null);
                      setLightboxState(null);
                      setIsMobilePickerOpen(false);
                    }
                  }}
                  className="inline-flex min-h-[44px] min-w-[40px] items-center justify-center rounded-lg text-[#57534E] hover:bg-[#F3EFE7] hover:text-[#1C1917] disabled:opacity-35"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Bab berikutnya"
                  disabled={activeIndex === -1 || activeIndex >= sections.length - 1}
                  onClick={() => {
                    if (activeIndex >= 0 && activeIndex < sections.length - 1) {
                      onSelectSection(sections[activeIndex + 1].id);
                      setConfirmDeleteId(null);
                      setLightboxState(null);
                      setIsMobilePickerOpen(false);
                    }
                  }}
                  className="inline-flex min-h-[44px] min-w-[40px] items-center justify-center rounded-lg text-[#57534E] hover:bg-[#F3EFE7] hover:text-[#1C1917] disabled:opacity-35"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {isMobilePickerOpen ? (
              <div
                role="listbox"
                aria-label="Pilih Bab Presentasi"
                className="absolute left-0 right-0 top-full z-30 mt-1.5 max-h-[55vh] overflow-y-auto divide-y divide-[#F3EFE7] rounded-xl border border-[#D6CEBE] bg-white shadow-lg"
              >
                {sections.map((section, idx) => {
                  const isSelected = activeSection.id === section.id;
                  const padded = String(idx + 1).padStart(2, '0');
                  return (
                    <button
                      key={section.id}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => {
                        onSelectSection(section.id);
                        setConfirmDeleteId(null);
                        setLightboxState(null);
                        setIsMobilePickerOpen(false);
                      }}
                      className={`flex min-h-[48px] w-full items-start justify-between gap-3 px-3.5 py-2.5 text-left transition-colors ${
                        isSelected
                          ? 'bg-[#F3EFE7] text-[#1C1917]'
                          : 'bg-white text-[#1C1917] hover:bg-[#FBF9F5]'
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5 text-[11px] text-[#57534E]">
                          <span className="font-mono font-semibold tabular-nums text-[#1E3A8A]">
                            {padded}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="truncate">{section.slideRef}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">
                            {section.durationMinutes} mnt
                          </span>
                        </div>
                        <p
                          className={`mt-0.5 text-xs leading-snug ${
                            isSelected ? 'font-semibold text-[#1C1917]' : 'font-medium'
                          }`}
                        >
                          {section.title}
                        </p>
                      </div>
                      <span
                        className={`mt-0.5 shrink-0 text-[11px] font-medium ${
                          isSelected ? 'text-[#1E3A8A]' : 'text-[#57534E]'
                        }`}
                      >
                        {section.isMastered ? 'Siap' : 'Draf'}
                      </span>
                    </button>
                  );
                })}
              </div>
            ) : null}
          </div>
        ) : null}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          <aside className="hidden lg:block lg:col-span-4">
            <div className="divide-y divide-[#E5DFD5] rounded-xl border border-[#E5DFD5] bg-white">
              {sections.map((section, idx) => {
                const isSelected = activeSection?.id === section.id;
                const padded = String(idx + 1).padStart(2, '0');
                return (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => {
                      onSelectSection(section.id);
                      setConfirmDeleteId(null);
                      setLightboxState(null);
                    }}
                    className={`flex w-full items-start justify-between gap-3 px-4 py-3.5 text-left transition-colors ${
                      isSelected
                        ? 'bg-[#F3EFE7] text-[#1C1917]'
                        : 'bg-white text-[#1C1917] hover:bg-[#FBF9F5]'
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 text-xs text-[#57534E]">
                        <span className="font-mono font-medium tabular-nums text-[#1E3A8A]">
                          {padded}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="truncate">{section.slideRef}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">
                          {section.durationMinutes} mnt
                        </span>
                      </div>
                      <p
                        className={`mt-1 text-sm leading-snug ${
                          isSelected ? 'font-semibold text-[#1C1917]' : 'font-medium'
                        }`}
                      >
                        {section.title}
                      </p>
                    </div>
                    <div className="mt-0.5 flex items-center gap-2 text-xs font-medium whitespace-nowrap shrink-0 text-[#57534E]">
                      {section.figures && section.figures.length > 0 ? (
                        <span
                          className="inline-flex items-center gap-1 font-mono text-[11px] tabular-nums text-[#57534E]"
                          title={`${section.figures.length} gambar pendukung`}
                        >
                          <ImageIcon className="h-3 w-3 text-[#1E3A8A]" />
                          {section.figures.length}
                        </span>
                      ) : null}
                      <span>{section.isMastered ? 'Siap' : 'Draf'}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </aside>

          <div ref={sectionCardRef} className="lg:col-span-8 scroll-mt-16">
            {activeSection ? (
              <div className="rounded-xl border border-[#E5DFD5] bg-white p-4 sm:p-8">
                <div className="flex flex-col gap-4 border-b border-[#E5DFD5] pb-4 sm:flex-row sm:flex-wrap sm:items-start sm:justify-between sm:pb-5">
                  <div className="min-w-0">
                    <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#57534E]">
                      <span>
                        Bagian{' '}
                        <span className="font-mono tabular-nums">
                          {String(
                            sections.findIndex((s) => s.id === activeSection.id) + 1
                          ).padStart(2, '0')}
                        </span>
                      </span>
                      <span aria-hidden="true" className="text-[#A8A29E]">
                        ·
                      </span>
                      <span>{activeSection.slideRef}</span>
                      <span aria-hidden="true" className="text-[#A8A29E]">
                        ·
                      </span>
                      <span className="font-mono tabular-nums">
                        {activeSection.durationMinutes} menit
                      </span>
                      <span aria-hidden="true" className="text-[#A8A29E]">
                        ·
                      </span>
                      <span
                        className={
                          activeSection.isMastered
                            ? 'font-semibold text-[#1E3A8A]'
                            : 'text-[#9A3412]'
                        }
                      >
                        {activeSection.isMastered ? 'Sudah dikuasai' : 'Perlu latihan'}
                      </span>
                      {lastSavedLabel ? (
                        <>
                          <span aria-hidden="true" className="text-[#A8A29E]">
                            ·
                          </span>
                          <span className="font-mono text-[11px] tabular-nums text-[#1E3A8A]">
                            Tersimpan otomatis {lastSavedLabel}
                          </span>
                        </>
                      ) : null}
                    </p>
                    {!isEditing ? (
                      <h3 className="mt-2 font-serif text-xl font-semibold leading-snug text-[#1C1917] sm:text-2xl">
                        {activeSection.title}
                      </h3>
                    ) : null}
                  </div>

                  <div className="grid grid-cols-2 gap-2 w-full sm:flex sm:w-auto sm:flex-wrap sm:items-center">
                    <button
                      type="button"
                      onClick={() =>
                        onUpdateSection({
                          ...activeSection,
                          isMastered: !activeSection.isMastered,
                        })
                      }
                      className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 sm:min-h-[40px] ${
                        activeSection.isMastered
                          ? 'bg-[#1E3A8A] text-white hover:bg-[#172554]'
                          : 'border border-[#D6CEBE] bg-white text-[#1C1917] hover:bg-[#F3EFE7]'
                      }`}
                    >
                      <Check className="h-3.5 w-3.5" />
                      {activeSection.isMastered ? 'Sudah Dikuasai' : 'Tandai Siap'}
                    </button>

                    <button
                      type="button"
                      onClick={handleToggleEdit}
                      className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-[#D6CEBE] bg-white px-3 py-2 text-xs font-medium text-[#1C1917] transition-colors hover:bg-[#F3EFE7] whitespace-nowrap shrink-0 sm:min-h-[40px]"
                    >
                      {isEditing ? (
                        <>
                          <X className="h-3.5 w-3.5" />
                          Selesai Sunting
                        </>
                      ) : (
                        <>
                          <Pencil className="h-3.5 w-3.5" />
                          Sunting
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => onOpenInNaskah(activeSection.id)}
                      className="col-span-2 inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] px-3 py-2 text-xs font-medium text-[#1E3A8A] transition-colors hover:bg-[#F3EFE7] whitespace-nowrap shrink-0 sm:col-span-1 sm:min-h-[40px]"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      Mode Baca Penuh
                    </button>
                  </div>
                </div>

                {isEditing ? (
                  <div className="mt-6 space-y-5">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-medium text-[#57534E]">
                          Judul Bagian
                        </label>
                        <input
                          type="text"
                          value={activeSection.title}
                          onChange={(e) =>
                            onUpdateSection({ ...activeSection, title: e.target.value })
                          }
                          className="mt-1.5 w-full rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] px-3 py-2 text-sm text-[#1C1917]"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-medium text-[#57534E]">
                            Nomor Slide
                          </label>
                          <input
                            type="text"
                            value={activeSection.slideRef}
                            onChange={(e) =>
                              onUpdateSection({
                                ...activeSection,
                                slideRef: e.target.value,
                              })
                            }
                            className="mt-1.5 w-full rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] px-3 py-2 text-sm text-[#1C1917]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-[#57534E]">
                            Menit
                          </label>
                          <input
                            type="number"
                            min={1}
                            max={60}
                            value={activeSection.durationMinutes}
                            onChange={(e) =>
                              onUpdateSection({
                                ...activeSection,
                                durationMinutes: Math.max(1, Number(e.target.value) || 1),
                              })
                            }
                            className="mt-1.5 w-full rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] px-3 py-2 font-mono text-sm tabular-nums text-[#1C1917]"
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#57534E]">
                        Intisari 1 Kalimat (Pesan Utama)
                      </label>
                      <textarea
                        rows={2}
                        value={activeSection.keyMessage}
                        onChange={(e) =>
                          onUpdateSection({
                            ...activeSection,
                            keyMessage: e.target.value,
                          })
                        }
                        className="mt-1.5 w-full rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] px-3 py-2 text-sm leading-relaxed text-[#1C1917]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#57534E]">
                        Poin-Poin Bicara Saat Presentasi
                      </label>
                      <div className="mt-2 space-y-2.5">
                        {activeSection.talkingPoints.map((point, idx) => (
                          <div key={idx} className="flex items-start gap-2">
                            <span className="mt-2.5 font-mono text-xs tabular-nums text-[#57534E] w-5 shrink-0">
                              {idx + 1}.
                            </span>
                            <textarea
                              rows={2}
                              value={point}
                              onChange={(e) => handlePointChange(idx, e.target.value)}
                              className="min-w-0 flex-1 rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] px-3 py-2 text-sm leading-relaxed text-[#1C1917]"
                            />
                            <button
                              type="button"
                              aria-label="Hapus poin"
                              onClick={() => handleRemovePoint(idx)}
                              className="mt-0.5 inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-lg text-[#57534E] hover:bg-[#F3EFE7] hover:text-[#9A3412]"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                      <div className="mt-2 flex items-center gap-2">
                        <input
                          type="text"
                          value={newPointText}
                          onChange={(e) => setNewPointText(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              handleAddPoint();
                            }
                          }}
                          placeholder="Tambah poin bicara baru..."
                          className="min-w-0 flex-1 rounded-lg border border-[#D6CEBE] bg-white px-3 py-2 text-sm text-[#1C1917]"
                        />
                        <button
                          type="button"
                          onClick={handleAddPoint}
                          className="min-h-[40px] rounded-lg border border-[#D6CEBE] bg-[#F3EFE7] px-3.5 py-2 text-xs font-semibold text-[#1C1917] hover:bg-[#E5DFD5] whitespace-nowrap shrink-0"
                        >
                          Tambah Poin
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#57534E]">
                        Naskah Penjelasan Lengkap
                      </label>
                      <textarea
                        rows={4}
                        value={activeSection.scriptNotes}
                        onChange={(e) =>
                          onUpdateSection({
                            ...activeSection,
                            scriptNotes: e.target.value,
                          })
                        }
                        className="mt-1.5 w-full rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] px-3 py-2 text-sm leading-relaxed text-[#1C1917]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#57534E]">
                        Bukti, Angka Kunci, atau Rujukan Data
                      </label>
                      <input
                        type="text"
                        value={activeSection.evidenceOrData}
                        onChange={(e) =>
                          onUpdateSection({
                            ...activeSection,
                            evidenceOrData: e.target.value,
                          })
                        }
                        className="mt-1.5 w-full rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] px-3 py-2 text-sm text-[#1C1917]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#57534E]">
                        Rujukan Laporan &amp; Daftar Pustaka (1 rujukan per baris)
                      </label>
                      <textarea
                        rows={4}
                        value={(activeSection.references || []).join('\n')}
                        onChange={(e) =>
                          onUpdateSection({
                            ...activeSection,
                            references: e.target.value.split('\n'),
                          })
                        }
                        onBlur={(e) =>
                          onUpdateSection({
                            ...activeSection,
                            references: e.target.value
                              .split('\n')
                              .map((line) => line.trim())
                              .filter(Boolean),
                          })
                        }
                        placeholder="Contoh: Laporan KP Bab 2.3 & Gambar 2.2 (hal. 13–15)"
                        className="mt-1.5 w-full rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] px-3 py-2 text-xs leading-relaxed text-[#1C1917]"
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E5DFD5] pt-4">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onMoveSection(activeSection.id, 'up')}
                          disabled={sections[0]?.id === activeSection.id}
                          className="inline-flex min-h-[40px] items-center gap-1 rounded-lg border border-[#D6CEBE] px-3 py-1.5 text-xs font-medium text-[#1C1917] disabled:opacity-40 hover:bg-[#F3EFE7]"
                        >
                          <ArrowUp className="h-3.5 w-3.5" />
                          Naik
                        </button>
                        <button
                          type="button"
                          onClick={() => onMoveSection(activeSection.id, 'down')}
                          disabled={
                            sections[sections.length - 1]?.id === activeSection.id
                          }
                          className="inline-flex min-h-[40px] items-center gap-1 rounded-lg border border-[#D6CEBE] px-3 py-1.5 text-xs font-medium text-[#1C1917] disabled:opacity-40 hover:bg-[#F3EFE7]"
                        >
                          <ArrowDown className="h-3.5 w-3.5" />
                          Turun
                        </button>
                      </div>

                      {sections.length > 1 ? (
                        confirmDeleteId === activeSection.id ? (
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-[#9A3412]">
                              Hapus bagian ini?
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                onDeleteSection(activeSection.id);
                                setEditingId(null);
                                setConfirmDeleteId(null);
                              }}
                              className="min-h-[40px] rounded-lg bg-[#9A3412] px-3 py-1.5 text-xs font-semibold text-white"
                            >
                              Ya, Hapus
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="min-h-[40px] rounded-lg border border-[#D6CEBE] px-3 py-1.5 text-xs font-medium text-[#1C1917]"
                            >
                              Batal
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(activeSection.id)}
                            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-[#9A3412] hover:bg-[#FBF9F5]"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            Hapus Bagian
                          </button>
                        )
                      ) : null}
                    </div>
                  </div>
                ) : (
                  <div className="mt-6 space-y-6">
                    {activeSection.scriptNotes.trim() ? (
                      <div className="rounded-xl border border-[#D6CEBE] bg-[#FBF9F5] p-4 sm:p-5">
                        <p className="text-xs font-semibold text-[#1E3A8A]">
                          Kalimat Siap Ucap (Dibaca Saat Presentasi)
                        </p>
                        <p className="mt-2 max-w-prose whitespace-pre-line text-[15px] leading-[1.75] text-[#1C1917] sm:text-base">
                          {activeSection.scriptNotes}
                        </p>
                        {activeSection.keyMessage.trim() ? (
                          <p className="mt-3 border-t border-[#E5DFD5] pt-2.5 text-xs leading-relaxed text-[#57534E]">
                            <span className="font-semibold text-[#1C1917]">Inti:</span>{' '}
                            {activeSection.keyMessage}
                          </p>
                        ) : null}
                      </div>
                    ) : activeSection.keyMessage.trim() ? (
                      <div className="rounded-xl border border-[#D6CEBE] bg-[#FBF9F5] p-4">
                        <p className="text-xs font-semibold text-[#1E3A8A]">Inti Kalimat</p>
                        <p className="mt-1.5 text-[15px] leading-relaxed text-[#1C1917]">
                          {activeSection.keyMessage}
                        </p>
                      </div>
                    ) : null}

                    {(() => {
                      const visiblePoints = activeSection.talkingPoints.filter(
                        (p) => p.trim() !== ''
                      );
                      return (
                        <div>
                          <h4 className="text-sm font-semibold text-[#1C1917]">
                            Poin Kunci Slide
                          </h4>
                          {visiblePoints.length > 0 ? (
                            <ol className="mt-2.5 space-y-2.5">
                              {visiblePoints.map((point, idx) => (
                                <li
                                  key={idx}
                                  className="flex items-start gap-3 text-sm leading-relaxed text-[#1C1917] sm:text-[15px]"
                                >
                                  <span className="mt-0.5 font-mono text-xs font-semibold tabular-nums text-[#1E3A8A]">
                                    {String(idx + 1).padStart(2, '0')}.
                                  </span>
                                  <span>{point}</span>
                                </li>
                              ))}
                            </ol>
                          ) : (
                            <p className="mt-2 text-sm italic text-[#57534E]">
                              Belum ada poin bicara. Tekan tombol Sunting untuk mulai mengisi.
                            </p>
                          )}
                        </div>
                      );
                    })()}

                    {activeFigures.length > 0 ? (
                      <div className="border-t border-[#E5DFD5] pt-5">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h4 className="text-sm font-semibold text-[#1C1917]">
                            Gambar &amp; Tangkapan Layar Slide
                          </h4>
                          <span className="font-mono text-xs tabular-nums text-[#57534E]">
                            {activeFigures.length} visual · ketuk perbesar
                          </span>
                        </div>
                        <div
                          className={`mt-3 grid grid-cols-1 gap-4 ${
                            activeFigures.length > 1 ? 'sm:grid-cols-2' : ''
                          }`}
                        >
                          {activeFigures.map((fig, figIdx) => (
                            <EditorialImage
                              key={fig.id}
                              src={fig.src}
                              alt={fig.title}
                              caption={fig.caption}
                              aspectClass={
                                activeFigures.length === 1
                                  ? 'aspect-[16/9]'
                                  : 'aspect-[4/3]'
                              }
                              fit="contain"
                              onZoom={() =>
                                setLightboxState({ figures: activeFigures, index: figIdx })
                              }
                            />
                          ))}
                        </div>
                      </div>
                    ) : null}

                    {activeSection.evidenceOrData ||
                    (activeSection.references || []).some((r) => r.trim() !== '') ? (
                      <div className="rounded-xl border border-[#E5DFD5] bg-[#FBF9F5]">
                        <button
                          type="button"
                          aria-expanded={showSectionDetails}
                          onClick={() => setShowSectionDetails((prev) => !prev)}
                          className="flex min-h-[46px] w-full items-center justify-between gap-2 px-4 py-3 text-left"
                        >
                          <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#1C1917]">
                            <BookOpen className="h-3.5 w-3.5 text-[#1E3A8A]" />
                            Data Angka &amp; Rujukan Laporan (Buka Jika Ditanya Penguji)
                          </span>
                          <ChevronDown
                            className={`h-4 w-4 shrink-0 text-[#57534E] transition-transform duration-150 ${
                              showSectionDetails ? 'rotate-180 text-[#1E3A8A]' : ''
                            }`}
                          />
                        </button>

                        {showSectionDetails ? (
                          <div className="space-y-4 border-t border-[#E5DFD5] px-4 py-4">
                            {activeSection.evidenceOrData ? (
                              <div>
                                <p className="text-xs font-semibold text-[#1C1917]">
                                  Angka &amp; Data Kunci
                                </p>
                                <ul className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                                  {activeSection.evidenceOrData
                                    .split('·')
                                    .map((part) => part.trim())
                                    .filter(Boolean)
                                    .map((fact, fIdx) => (
                                      <li
                                        key={fIdx}
                                        className="rounded-md bg-white px-2.5 py-1.5 font-mono text-[11.5px] leading-relaxed text-[#57534E] break-words border border-[#E5DFD5]"
                                      >
                                        {fact}
                                      </li>
                                    ))}
                                </ul>
                              </div>
                            ) : null}

                            {(() => {
                              const visibleRefs = (activeSection.references || []).filter(
                                (r) => r.trim() !== ''
                              );
                              if (visibleRefs.length === 0) return null;
                              return (
                                <div>
                                  <p className="text-xs font-semibold text-[#1C1917]">
                                    Rujukan Laporan KP &amp; Daftar Pustaka
                                  </p>
                                  <ol className="mt-2 space-y-1.5">
                                    {visibleRefs.map((refItem, refIdx) => (
                                      <li
                                        key={refIdx}
                                        className="flex items-start gap-2 text-xs leading-relaxed text-[#57534E]"
                                      >
                                        <span className="mt-0.5 font-mono text-[11px] font-semibold tabular-nums text-[#1E3A8A] shrink-0">
                                          [{refIdx + 1}]
                                        </span>
                                        <span className="break-words">{refItem}</span>
                                      </li>
                                    ))}
                                  </ol>
                                </div>
                              );
                            })()}
                          </div>
                        ) : null}
                      </div>
                    ) : null}

                    {/* Navigasi cepat antar-Bab di bawah kartu khusus layar HP */}
                    <div className="grid grid-cols-2 gap-2.5 border-t border-[#E5DFD5] pt-5 lg:hidden">
                      <button
                        type="button"
                        disabled={activeIndex <= 0}
                        onClick={() => {
                          if (activeIndex > 0) {
                            onSelectSection(sections[activeIndex - 1].id);
                            setLightboxState(null);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }
                        }}
                        className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-[#D6CEBE] bg-white px-3 py-2 text-xs font-medium text-[#1C1917] disabled:opacity-40"
                      >
                        <ChevronLeft className="h-4 w-4" />
                        Bab Sebelumnya
                      </button>
                      <button
                        type="button"
                        disabled={activeIndex === -1 || activeIndex >= sections.length - 1}
                        onClick={() => {
                          if (activeIndex >= 0 && activeIndex < sections.length - 1) {
                            onSelectSection(sections[activeIndex + 1].id);
                            setLightboxState(null);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }
                        }}
                        className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-[#1E3A8A] px-3 py-2 text-xs font-semibold text-white disabled:opacity-40"
                      >
                        Bab Berikutnya
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : null}
          </div>
        </div>
          </>
        )}

        {citations.length > 0 ? (
          <div className="mt-8 rounded-xl border border-[#E5DFD5] bg-white">
            <button
              type="button"
              aria-expanded={showCitationsCatalog}
              onClick={() => setShowCitationsCatalog((prev) => !prev)}
              className="flex min-h-[52px] w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors hover:bg-[#FBF9F5] sm:px-6"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <BookOpen className="h-4 w-4 shrink-0 text-[#1E3A8A]" />
                <div className="min-w-0">
                  <p className="font-serif text-base font-semibold text-[#1C1917] sm:text-lg">
                    Indeks Daftar Pustaka &amp; Rujukan Laporan KP
                  </p>
                  <p className="text-xs text-[#57534E]">
                    <span className="font-mono tabular-nums">{citations.length}</span>{' '}
                    rujukan terverifikasi dari Bab I–V &amp; Daftar Pustaka (hal. 105–108)
                  </p>
                </div>
              </div>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-[#57534E] transition-transform duration-150 ${
                  showCitationsCatalog ? 'rotate-180 text-[#1E3A8A]' : ''
                }`}
              />
            </button>

            {showCitationsCatalog ? (
              <div className="border-t border-[#E5DFD5] px-4 py-4 sm:px-6 sm:py-5">
                <div className="relative mb-4 sm:max-w-sm">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#57534E]" />
                  <input
                    type="search"
                    value={citationSearch}
                    onChange={(e) => setCitationSearch(e.target.value)}
                    placeholder="Cari penulis, topik, atau bab..."
                    aria-label="Cari rujukan pustaka"
                    className="w-full rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] py-2 pl-9 pr-3 text-sm text-[#1C1917]"
                  />
                </div>

                {filteredCitations.length === 0 ? (
                  <p className="py-4 text-xs text-[#57534E]">
                    Tidak ada rujukan yang cocok dengan pencarian Anda.
                  </p>
                ) : (
                  <ol className="divide-y divide-[#F3EFE7]">
                    {filteredCitations.map((cit, citIdx) => (
                      <li key={cit.id} className="py-3 first:pt-0 last:pb-0">
                        <div className="flex items-start gap-2.5">
                          <span className="mt-0.5 font-mono text-xs font-semibold tabular-nums text-[#1E3A8A] shrink-0">
                            [{String(citIdx + 1).padStart(2, '0')}]
                          </span>
                          <div className="min-w-0 flex-1">
                            <p className="text-xs font-semibold text-[#1C1917] sm:text-sm">
                              {cit.topic}
                            </p>
                            <p className="mt-1 text-xs leading-relaxed text-[#57534E] sm:text-[13px]">
                              {cit.citation}
                            </p>
                            <p className="mt-1 font-mono text-[11px] text-[#1E3A8A]">
                              {cit.reportLocation}
                            </p>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ol>
                )}
              </div>
            ) : null}
          </div>
        ) : null}
      </div>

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
