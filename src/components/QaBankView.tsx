import { useState } from 'react';
import { BookOpen, Check, ChevronDown, Pencil, Plus, Search, Trash2, X } from 'lucide-react';
import type { QaCategory, QaItem, QaLevel } from '../types/handbook';

interface QaBankViewProps {
  items: QaItem[];
  lastSavedLabel?: string;
  onAddItem: (item: Omit<QaItem, 'id'>) => void;
  onUpdateItem: (item: QaItem) => void;
  onDeleteItem: (id: string) => void;
}

const CATEGORIES: ('Semua' | QaCategory)[] = [
  'Semua',
  'Metodologi',
  'Teori & Pustaka',
  'Hasil & Data',
  'Implementasi',
  'Kritis / Jebakan',
];

const QA_CATEGORY_OPTIONS: QaCategory[] = [
  'Metodologi',
  'Teori & Pustaka',
  'Hasil & Data',
  'Implementasi',
  'Kritis / Jebakan',
];

const LEVELS: ('Semua' | QaLevel)[] = ['Semua', 'Mudah', 'Menengah', 'Sulit'];

export function QaBankView({
  items,
  lastSavedLabel,
  onAddItem,
  onUpdateItem,
  onDeleteItem,
}: QaBankViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<'Semua' | QaCategory>('Semua');
  const [selectedLevel, setSelectedLevel] = useState<'Semua' | QaLevel>('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [expandedRefIds, setExpandedRefIds] = useState<Record<string, boolean>>({});

  const [newCategory, setNewCategory] = useState<QaCategory>('Metodologi');
  const [newLevel, setNewLevel] = useState<QaLevel>('Mudah');
  const [newQuestion, setNewQuestion] = useState('');
  const [newStrategy, setNewStrategy] = useState('');
  const [newAnswerDraft, setNewAnswerDraft] = useState('');
  const [newReferenceSlide, setNewReferenceSlide] = useState('Slide 01');
  const [newReferences, setNewReferences] = useState('');

  const filteredItems = items.filter((item) => {
    const matchesCat =
      selectedCategory === 'Semua' || item.category === selectedCategory;
    const matchesLevel =
      selectedLevel === 'Semua' || (item.level || 'Menengah') === selectedLevel;
    const q = searchQuery.trim().toLowerCase();
    const matchesRefs = (item.references || []).some((r) =>
      r.toLowerCase().includes(q)
    );
    const matchesQuery =
      !q ||
      item.question.toLowerCase().includes(q) ||
      item.answerDraft.toLowerCase().includes(q) ||
      item.strategy.toLowerCase().includes(q) ||
      matchesRefs;
    return matchesCat && matchesLevel && matchesQuery;
  });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuestion.trim() || !newAnswerDraft.trim()) return;
    const parsedRefs = newReferences
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);
    onAddItem({
      category: newCategory,
      level: newLevel,
      question: newQuestion.trim(),
      strategy: newStrategy.trim() || 'Jawab ringkas dan rujuk data di slide.',
      answerDraft: newAnswerDraft.trim(),
      referenceSlide: newReferenceSlide.trim() || 'Slide Terkait',
      references: parsedRefs,
      isReady: false,
    });
    setNewQuestion('');
    setNewStrategy('');
    setNewAnswerDraft('');
    setNewReferenceSlide('Slide 01');
    setNewReferences('');
    setShowAddForm(false);
  };

  const readyCount = items.filter((i) => i.isReady).length;

  return (
    <section className="py-6 sm:py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-5 flex flex-col gap-4 border-b border-[#E5DFD5] pb-4 sm:mb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-serif text-xl font-semibold text-[#1C1917] sm:text-[1.75rem]">
              Bank Tanya Jawab Penguji
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[#57534E] sm:text-sm">
              Simpan antisipasi pertanyaan kritis penguji beserta strategi jawab cepatnya.{' '}
              <span className="font-mono font-medium tabular-nums text-[#1C1917]">
                {readyCount}/{items.length}
              </span>{' '}
              pertanyaan ditandai siap.
              {lastSavedLabel ? (
                <span className="ml-2 font-mono text-[11px] tabular-nums text-[#1E3A8A]">
                  · Tersimpan otomatis {lastSavedLabel}
                </span>
              ) : null}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowAddForm((prev) => !prev)}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#1E3A8A] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#172554] whitespace-nowrap shrink-0 sm:w-auto"
          >
            {showAddForm ? (
              <>
                <X className="h-4 w-4" />
                Tutup Formulir
              </>
            ) : (
              <>
                <Plus className="h-4 w-4" />
                Tambah Pertanyaan
              </>
            )}
          </button>
        </div>

        {showAddForm ? (
          <form
            onSubmit={handleCreate}
            className="mb-8 rounded-xl border border-[#E5DFD5] bg-white p-5 sm:p-6 space-y-4"
          >
            <h3 className="font-serif text-lg font-semibold text-[#1C1917]">
              Tambahkan Antisipasi Pertanyaan Baru
            </h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className="block text-xs font-medium text-[#57534E]">
                  Kategori
                </label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as QaCategory)}
                  className="mt-1.5 w-full rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] px-3 py-2 text-sm text-[#1C1917]"
                >
                  {QA_CATEGORY_OPTIONS.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#57534E]">
                  Tingkat Kesulitan
                </label>
                <select
                  value={newLevel}
                  onChange={(e) => setNewLevel(e.target.value as QaLevel)}
                  className="mt-1.5 w-full rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] px-3 py-2 text-sm text-[#1C1917]"
                >
                  <option value="Mudah">Mudah</option>
                  <option value="Menengah">Menengah</option>
                  <option value="Sulit">Sulit</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#57534E]">
                  Rujukan Slide
                </label>
                <input
                  type="text"
                  value={newReferenceSlide}
                  onChange={(e) => setNewReferenceSlide(e.target.value)}
                  placeholder="Contoh: Slide 08 & 12"
                  className="mt-1.5 w-full rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] px-3 py-2 text-sm text-[#1C1917]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#57534E]">
                Pertanyaan Penguji
              </label>
              <input
                type="text"
                required
                value={newQuestion}
                onChange={(e) => setNewQuestion(e.target.value)}
                placeholder="Tuliskan pertanyaan yang kemungkinan diajukan..."
                className="mt-1.5 w-full rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] px-3 py-2 text-sm text-[#1C1917]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#57534E]">
                Strategi Menjawab (1 Kalimat Inti)
              </label>
              <input
                type="text"
                value={newStrategy}
                onChange={(e) => setNewStrategy(e.target.value)}
                placeholder="Contoh: Mulai dari data empiris lalu kaitkan dengan batasan masalah"
                className="mt-1.5 w-full rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] px-3 py-2 text-sm text-[#1C1917]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#57534E]">
                Draf Jawaban Lengkap
              </label>
              <textarea
                rows={3}
                required
                value={newAnswerDraft}
                onChange={(e) => setNewAnswerDraft(e.target.value)}
                placeholder="Tuliskan poin jawaban terstruktur..."
                className="mt-1.5 w-full rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] px-3 py-2 text-sm leading-relaxed text-[#1C1917]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#57534E]">
                Rujukan Laporan &amp; Pustaka (opsional, 1 rujukan per baris)
              </label>
              <textarea
                rows={2}
                value={newReferences}
                onChange={(e) => setNewReferences(e.target.value)}
                placeholder="Contoh: Laporan KP Bab 4.4 Tabel 4.20 (hal. 93–98)"
                className="mt-1.5 w-full rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] px-3 py-2 text-xs leading-relaxed text-[#1C1917]"
              />
            </div>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="min-h-[40px] rounded-lg border border-[#D6CEBE] px-4 py-2 text-xs font-medium text-[#1C1917]"
              >
                Batal
              </button>
              <button
                type="submit"
                className="min-h-[40px] rounded-lg bg-[#1E3A8A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#172554]"
              >
                Simpan Pertanyaan
              </button>
            </div>
          </form>
        ) : null}

        <div className="mb-6 space-y-3">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:order-2 sm:w-64">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#57534E]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari pertanyaan, kata kunci, rujukan..."
                aria-label="Cari tanya jawab"
                className="w-full rounded-lg border border-[#D6CEBE] bg-white py-2.5 pl-9 pr-3 text-sm text-[#1C1917] sm:py-2"
              />
            </div>

            <div className="-mx-4 flex items-center gap-1 overflow-x-auto bg-[#F3EFE7] px-4 py-1 no-scrollbar sm:order-1 sm:mx-0 sm:rounded-lg sm:p-1">
              {CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`min-h-[38px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-white text-[#1C1917] shadow-xs'
                        : 'text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            <span className="mr-1 text-[#57534E]">Tingkat:</span>
            {LEVELS.map((lvl) => {
              const active = selectedLevel === lvl;
              return (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setSelectedLevel(lvl)}
                  className={`min-h-[36px] rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#1C1917] text-white'
                      : 'border border-[#E5DFD5] bg-white text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  {lvl === 'Semua' ? 'Semua Level' : lvl}
                </button>
              );
            })}
          </div>
        </div>

        {filteredItems.length === 0 ? (
          <div className="rounded-xl border border-[#E5DFD5] bg-white p-10 text-center">
            <p className="font-serif text-lg text-[#1C1917]">
              Tidak ada pertanyaan yang cocok dengan filter saat ini.
            </p>
            <p className="mt-1 text-sm text-[#57534E]">
              Ubah kata kunci pencarian atau pilih kategori “Semua”.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredItems.map((item, idx) => {
              const isEditing = editingId === item.id;
              return (
                <article
                  key={item.id}
                  className="rounded-xl border border-[#E5DFD5] bg-white p-4 sm:p-6 print-break-inside-avoid"
                >
                  <div className="flex items-start justify-between gap-2.5">
                    <p className="min-w-0 flex-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 pt-1 text-xs text-[#57534E]">
                      <span className="font-mono font-semibold tabular-nums text-[#1E3A8A]">
                        Q{String(idx + 1).padStart(2, '0')}
                      </span>
                      {item.level ? (
                        <>
                          <span aria-hidden="true" className="text-[#A8A29E]">
                            ·
                          </span>
                          <span
                            className={
                              item.level === 'Sulit'
                                ? 'font-medium text-[#9A3412]'
                                : 'text-[#57534E]'
                            }
                          >
                            {item.level}
                          </span>
                        </>
                      ) : null}
                      <span aria-hidden="true" className="text-[#A8A29E]">
                        ·
                      </span>
                      <span>{item.category}</span>
                      <span aria-hidden="true" className="text-[#A8A29E]">
                        ·
                      </span>
                      <span>{item.referenceSlide}</span>
                      <span aria-hidden="true" className="text-[#A8A29E]">
                        ·
                      </span>
                      <span
                        className={
                          item.isReady
                            ? 'font-medium text-[#1E3A8A]'
                            : 'text-[#9A3412]'
                        }
                      >
                        {item.isReady ? 'Siap' : 'Latihan'}
                      </span>
                    </p>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateItem({ ...item, isReady: !item.isReady })
                        }
                        className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 sm:px-3 ${
                          item.isReady
                            ? 'bg-[#1E3A8A] text-white'
                            : 'border border-[#D6CEBE] bg-white text-[#1C1917] hover:bg-[#F3EFE7]'
                        }`}
                      >
                        <Check className="h-3.5 w-3.5" />
                        {item.isReady ? 'Siap' : 'Tandai'}
                      </button>

                      <button
                        type="button"
                        aria-label="Sunting pertanyaan"
                        onClick={() =>
                          setEditingId(isEditing ? null : item.id)
                        }
                        className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-[#D6CEBE] text-[#57534E] hover:bg-[#F3EFE7] hover:text-[#1C1917]"
                      >
                        {isEditing ? (
                          <X className="h-4 w-4" />
                        ) : (
                          <Pencil className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  {!isEditing ? (
                    <h3 className="mt-2.5 font-serif text-base font-semibold leading-snug text-[#1C1917] sm:text-xl">
                      {item.question}
                    </h3>
                  ) : null}

                  {isEditing ? (
                    <div className="mt-4 space-y-4 border-t border-[#E5DFD5] pt-4">
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                        <div>
                          <label className="block text-xs font-medium text-[#57534E]">
                            Kategori
                          </label>
                          <select
                            value={item.category}
                            onChange={(e) =>
                              onUpdateItem({
                                ...item,
                                category: e.target.value as QaCategory,
                              })
                            }
                            className="mt-1 w-full rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] px-3 py-2 text-sm text-[#1C1917]"
                          >
                            {QA_CATEGORY_OPTIONS.map((cat) => (
                              <option key={cat} value={cat}>
                                {cat}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-[#57534E]">
                            Tingkat Kesulitan
                          </label>
                          <select
                            value={item.level || 'Menengah'}
                            onChange={(e) =>
                              onUpdateItem({
                                ...item,
                                level: e.target.value as QaLevel,
                              })
                            }
                            className="mt-1 w-full rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] px-3 py-2 text-sm text-[#1C1917]"
                          >
                            <option value="Mudah">Mudah</option>
                            <option value="Menengah">Menengah</option>
                            <option value="Sulit">Sulit</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-[#57534E]">
                            Rujukan Slide
                          </label>
                          <input
                            type="text"
                            value={item.referenceSlide}
                            onChange={(e) =>
                              onUpdateItem({
                                ...item,
                                referenceSlide: e.target.value,
                              })
                            }
                            className="mt-1 w-full rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] px-3 py-2 text-sm text-[#1C1917]"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-[#57534E]">
                          Pertanyaan
                        </label>
                        <input
                          type="text"
                          value={item.question}
                          onChange={(e) =>
                            onUpdateItem({ ...item, question: e.target.value })
                          }
                          className="mt-1 w-full rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] px-3 py-2 text-sm text-[#1C1917]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-[#57534E]">
                          Strategi Jawab Cepat
                        </label>
                        <input
                          type="text"
                          value={item.strategy}
                          onChange={(e) =>
                            onUpdateItem({ ...item, strategy: e.target.value })
                          }
                          className="mt-1 w-full rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] px-3 py-2 text-sm text-[#1C1917]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-[#57534E]">
                          Draf Jawaban
                        </label>
                        <textarea
                          rows={3}
                          value={item.answerDraft}
                          onChange={(e) =>
                            onUpdateItem({ ...item, answerDraft: e.target.value })
                          }
                          className="mt-1 w-full rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] px-3 py-2 text-sm leading-relaxed text-[#1C1917]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-[#57534E]">
                          Rujukan Laporan &amp; Pustaka (1 rujukan per baris)
                        </label>
                        <textarea
                          rows={2}
                          value={(item.references || []).join('\n')}
                          onChange={(e) =>
                            onUpdateItem({
                              ...item,
                              references: e.target.value.split('\n'),
                            })
                          }
                          onBlur={(e) =>
                            onUpdateItem({
                              ...item,
                              references: e.target.value
                                .split('\n')
                                .map((line) => line.trim())
                                .filter(Boolean),
                            })
                          }
                          className="mt-1 w-full rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] px-3 py-2 text-xs leading-relaxed text-[#1C1917]"
                        />
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        {confirmDeleteId === item.id ? (
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-[#9A3412]">
                              Hapus item ini?
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                onDeleteItem(item.id);
                                setConfirmDeleteId(null);
                                setEditingId(null);
                              }}
                              className="min-h-[36px] rounded-lg bg-[#9A3412] px-3 py-1 text-xs font-semibold text-white"
                            >
                              Ya, Hapus
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="min-h-[36px] rounded-lg border border-[#D6CEBE] px-3 py-1 text-xs text-[#1C1917]"
                            >
                              Batal
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(item.id)}
                            className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium text-[#9A3412]"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            Hapus Pertanyaan
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            onUpdateItem({
                              ...item,
                              references: (item.references || [])
                                .map((line) => line.trim())
                                .filter(Boolean),
                            });
                            setEditingId(null);
                          }}
                          className="min-h-[36px] rounded-lg bg-[#1C1917] px-4 py-1.5 text-xs font-semibold text-white"
                        >
                          Selesai
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-4 space-y-3 border-t border-[#E5DFD5] pt-4">
                      <div className="rounded-lg border border-[#E5DFD5] bg-[#FBF9F5] p-3.5">
                        <p className="text-[11px] font-semibold text-[#1E3A8A]">
                          Jawab Cepat (Ucapkan Ini Dulu)
                        </p>
                        <p className="mt-1 text-sm font-medium leading-relaxed text-[#1C1917]">
                          {item.strategy}
                        </p>
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold text-[#57534E]">
                          Penjelasan Lengkap
                        </p>
                        <p className="mt-1 max-w-prose whitespace-pre-line text-[15px] leading-relaxed text-[#1C1917] break-words">
                          {item.answerDraft}
                        </p>
                      </div>
                      {(() => {
                        const visibleRefs = (item.references || []).filter(
                          (r) => r.trim() !== ''
                        );
                        if (visibleRefs.length === 0) return null;
                        const isOpen = Boolean(expandedRefIds[item.id]);
                        return (
                          <div className="border-t border-[#F3EFE7] pt-2.5">
                            <button
                              type="button"
                              aria-expanded={isOpen}
                              onClick={() =>
                                setExpandedRefIds((prev) => ({
                                  ...prev,
                                  [item.id]: !prev[item.id],
                                }))
                              }
                              className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium text-[#57534E] hover:text-[#1E3A8A]"
                            >
                              <BookOpen className="h-3.5 w-3.5 text-[#1E3A8A]" />
                              <span>
                                {isOpen ? 'Tutup' : 'Lihat'} Rujukan ({visibleRefs.length})
                              </span>
                              <ChevronDown
                                className={`h-3.5 w-3.5 transition-transform duration-150 ${
                                  isOpen ? 'rotate-180 text-[#1E3A8A]' : ''
                                }`}
                              />
                            </button>
                            {isOpen ? (
                              <ul className="mt-2 space-y-1">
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
                              </ul>
                            ) : null}
                          </div>
                        );
                      })()}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
