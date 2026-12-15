import { useRef, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  FileUp,
  Plus,
  Printer,
  RotateCcw,
  Trash2,
  Upload,
} from 'lucide-react';
import type { ChecklistItem, DefenseProfile, HandbookData } from '../types/handbook';
import {
  buildShareableUrl,
  exportHandbookJson,
  parseImportedHandbook,
} from '../utils/storage';
import { EditorialImage } from './EditorialImage';
import { FigureLightbox } from './FigureLightbox';

interface PersiapanViewProps {
  data: HandbookData;
  lastSavedLabel?: string;
  onUpdateProfile: (profile: DefenseProfile) => void;
  onToggleChecklist: (id: string) => void;
  onAddChecklist: (group: ChecklistItem['group'], label: string) => void;
  onDeleteChecklist: (id: string) => void;
  onImportData: (imported: HandbookData) => void;
  onResetDefault: () => void;
  onOpenImportDocx: () => void;
}

export function PersiapanView({
  data,
  lastSavedLabel,
  onUpdateProfile,
  onToggleChecklist,
  onAddChecklist,
  onDeleteChecklist,
  onImportData,
  onResetDefault,
  onOpenImportDocx,
}: PersiapanViewProps) {
  const [copiedLink, setCopiedLink] = useState(false);
  const [importFeedback, setImportFeedback] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [newCheckLabel, setNewCheckLabel] = useState('');
  const [newCheckGroup, setNewCheckGroup] =
    useState<ChecklistItem['group']>('Berkas & Teknis');
  const [showDeployZoom, setShowDeployZoom] = useState<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const deployFigure = [
    {
      id: 'deploy-vercel',
      src: '/src/assets/images/medikara_vercel_deploy.png',
      title: 'Status Production Deployment MEDIKARA pada Dasbor Vercel',
      caption: 'Fig. 03 — Deployment aplikasi MEDIKARA Baiturrahman (sibakti-nine.vercel.app)',
    },
  ];

  const handleCopyLink = async () => {
    const url = buildShareableUrl(data);
    try {
      await navigator.clipboard.writeText(url);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2600);
    } catch {
      const hashIndex = url.indexOf('#');
      if (hashIndex !== -1) {
        window.location.hash = url.slice(hashIndex);
      }
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2600);
    }
  };

  const handleFileImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === 'string' ? reader.result : '';
      const parsed = parseImportedHandbook(text);
      if (parsed) {
        onImportData(parsed);
        setImportFeedback('Berkas JSON berhasil dimuat ke Buku Saku Anda.');
      } else {
        setImportFeedback('Format berkas tidak valid. Gunakan ekspor JSON Buku Saku.');
      }
      window.setTimeout(() => setImportFeedback(null), 3500);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleAddChecklistItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCheckLabel.trim()) return;
    onAddChecklist(newCheckGroup, newCheckLabel.trim());
    setNewCheckLabel('');
  };

  const doneCount = data.checklist.filter((c) => c.done).length;

  return (
    <section className="py-6 sm:py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-10">
        <div className="grid grid-cols-1 gap-6 rounded-xl border border-[#E5DFD5] bg-white p-4 sm:gap-8 sm:p-8 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <h2 className="font-serif text-xl font-semibold text-[#1C1917] sm:text-2xl">
                Bawa ke Ponsel &amp; Siap Cetak
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#57534E] sm:text-sm">
                Setelah aplikasi ini di-deploy, seluruh suntingan Anda otomatis tersimpan
                di peramban. Untuk membuka isi naskah yang sama persis di ponsel saat
                sidang atau menyimpan arsip cadangan, salin tautan saku atau unduh berkas
                JSON.
              </p>
            </div>

            <div className="mt-5 space-y-2.5 sm:mt-6 sm:space-y-3">
              <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="col-span-2 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#1E3A8A] px-4 py-2 text-sm font-semibold text-white hover:bg-[#172554] whitespace-nowrap shrink-0 sm:w-auto"
                >
                  {copiedLink ? (
                    <>
                      <Check className="h-4 w-4" />
                      Tautan Saku Disalin
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      Salin Tautan Saku
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={onOpenImportDocx}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#D6CEBE] bg-white px-3.5 py-2 text-xs font-medium text-[#1C1917] hover:bg-[#F3EFE7] whitespace-nowrap shrink-0 sm:px-4 sm:text-sm"
                >
                  <FileUp className="h-4 w-4 text-[#1E3A8A]" />
                  Impor .docx
                </button>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#D6CEBE] bg-white px-3.5 py-2 text-xs font-medium text-[#1C1917] hover:bg-[#F3EFE7] whitespace-nowrap shrink-0 sm:px-4 sm:text-sm"
                >
                  <Printer className="h-4 w-4" />
                  Cetak / PDF
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-2.5">
                <button
                  type="button"
                  onClick={() => exportHandbookJson(data)}
                  className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] px-3.5 py-2 text-xs font-medium text-[#1C1917] hover:bg-[#F3EFE7] whitespace-nowrap shrink-0"
                >
                  <Download className="h-3.5 w-3.5" />
                  Ekspor JSON
                </button>

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] px-3.5 py-2 text-xs font-medium text-[#1C1917] hover:bg-[#F3EFE7] whitespace-nowrap shrink-0"
                >
                  <Upload className="h-3.5 w-3.5" />
                  Impor JSON
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="application/json,.json"
                  onChange={handleFileImport}
                  className="hidden"
                />

                {confirmReset ? (
                  <div className="col-span-2 flex items-center justify-center gap-2 sm:col-span-1">
                    <button
                      type="button"
                      onClick={() => {
                        onResetDefault();
                        setConfirmReset(false);
                      }}
                      className="min-h-[40px] rounded-lg bg-[#9A3412] px-3 py-1.5 text-xs font-semibold text-white"
                    >
                      Konfirmasi Reset
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="min-h-[40px] rounded-lg border border-[#D6CEBE] px-3 py-1.5 text-xs text-[#1C1917]"
                    >
                      Batal
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="col-span-2 inline-flex min-h-[40px] items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-[#9A3412] hover:underline whitespace-nowrap shrink-0 sm:col-span-1"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Pulihkan Templat Awal
                  </button>
                )}
              </div>

              {importFeedback ? (
                <p className="text-xs font-medium text-[#1E3A8A]">{importFeedback}</p>
              ) : null}
            </div>
          </div>

          <div className="lg:col-span-6">
            <EditorialImage
              src={deployFigure[0].src}
              alt={deployFigure[0].title}
              caption={deployFigure[0].caption}
              aspectClass="aspect-[16/9] lg:h-full"
              fit="contain"
              className="h-full"
              onZoom={() => setShowDeployZoom(0)}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="rounded-xl border border-[#E5DFD5] bg-white p-4 sm:p-8 lg:col-span-7">
            <h2 className="font-serif text-xl font-semibold text-[#1C1917]">
              Identitas &amp; Naskah Pembuka/Penutup
            </h2>
            <p className="mt-1 text-sm text-[#57534E]">
              Lengkapi data sidang Anda; seluruh perubahan langsung tersimpan otomatis.
              {lastSavedLabel ? (
                <span className="ml-2 font-mono text-xs tabular-nums text-[#1E3A8A]">
                  · Tersimpan {lastSavedLabel}
                </span>
              ) : null}
            </p>

            <div className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-medium text-[#57534E]">
                  Judul Laporan / Sistem
                </label>
                <textarea
                  rows={2}
                  value={data.profile.thesisTitle}
                  onChange={(e) =>
                    onUpdateProfile({ ...data.profile, thesisTitle: e.target.value })
                  }
                  className="mt-1.5 w-full rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] px-3 py-2 text-sm text-[#1C1917]"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-[#57534E]">
                    Nama Mahasiswa
                  </label>
                  <input
                    type="text"
                    value={data.profile.studentName}
                    onChange={(e) =>
                      onUpdateProfile({ ...data.profile, studentName: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] px-3 py-2 text-sm text-[#1C1917]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#57534E]">
                    NIM / NPM
                  </label>
                  <input
                    type="text"
                    value={data.profile.studentId}
                    onChange={(e) =>
                      onUpdateProfile({ ...data.profile, studentId: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] px-3 py-2 font-mono text-sm text-[#1C1917]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-[#57534E]">
                    Program Studi
                  </label>
                  <input
                    type="text"
                    value={data.profile.studyProgram}
                    onChange={(e) =>
                      onUpdateProfile({ ...data.profile, studyProgram: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] px-3 py-2 text-sm text-[#1C1917]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#57534E]">
                    Institusi / Kampus
                  </label>
                  <input
                    type="text"
                    value={data.profile.institution}
                    onChange={(e) =>
                      onUpdateProfile({ ...data.profile, institution: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] px-3 py-2 text-sm text-[#1C1917]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-medium text-[#57534E]">
                    Tanggal Sidang
                  </label>
                  <input
                    type="text"
                    value={data.profile.defenseDate}
                    onChange={(e) =>
                      onUpdateProfile({ ...data.profile, defenseDate: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] px-3 py-2 text-sm text-[#1C1917]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#57534E]">
                    Ruangan / Tautan
                  </label>
                  <input
                    type="text"
                    value={data.profile.defenseRoom}
                    onChange={(e) =>
                      onUpdateProfile({ ...data.profile, defenseRoom: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] px-3 py-2 text-sm text-[#1C1917]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#57534E]">
                    Target Durasi (Menit)
                  </label>
                  <input
                    type="number"
                    min={5}
                    max={90}
                    value={data.profile.targetDurationMinutes}
                    onChange={(e) =>
                      onUpdateProfile({
                        ...data.profile,
                        targetDurationMinutes: Math.max(5, Number(e.target.value) || 15),
                      })
                    }
                    className="mt-1.5 w-full rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] px-3 py-2 font-mono text-sm tabular-nums text-[#1C1917]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-[#57534E]">
                    Pembimbing Akademik &amp; Lapangan
                  </label>
                  <input
                    type="text"
                    value={data.profile.supervisor1}
                    onChange={(e) =>
                      onUpdateProfile({ ...data.profile, supervisor1: e.target.value })
                    }
                    placeholder="Pembimbing I"
                    className="mt-1.5 w-full rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] px-3 py-2 text-sm text-[#1C1917]"
                  />
                  <input
                    type="text"
                    value={data.profile.supervisor2}
                    onChange={(e) =>
                      onUpdateProfile({ ...data.profile, supervisor2: e.target.value })
                    }
                    placeholder="Pembimbing II"
                    className="mt-2 w-full rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] px-3 py-2 text-sm text-[#1C1917]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#57534E]">
                    Penguji I &amp; II
                  </label>
                  <input
                    type="text"
                    value={data.profile.examiner1}
                    onChange={(e) =>
                      onUpdateProfile({ ...data.profile, examiner1: e.target.value })
                    }
                    placeholder="Penguji I (belum diisi)"
                    className="mt-1.5 w-full rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] px-3 py-2 text-sm text-[#1C1917]"
                  />
                  <input
                    type="text"
                    value={data.profile.examiner2}
                    onChange={(e) =>
                      onUpdateProfile({ ...data.profile, examiner2: e.target.value })
                    }
                    placeholder="Penguji II (belum diisi)"
                    className="mt-2 w-full rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] px-3 py-2 text-sm text-[#1C1917]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#57534E]">
                  Salam &amp; Kalimat Pembuka
                </label>
                <textarea
                  rows={3}
                  value={data.profile.openingGreeting}
                  onChange={(e) =>
                    onUpdateProfile({ ...data.profile, openingGreeting: e.target.value })
                  }
                  className="mt-1.5 w-full rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] px-3 py-2 text-sm leading-relaxed text-[#1C1917]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#57534E]">
                  Kalimat Penutup Presentasi
                </label>
                <textarea
                  rows={2}
                  value={data.profile.closingStatement}
                  onChange={(e) =>
                    onUpdateProfile({ ...data.profile, closingStatement: e.target.value })
                  }
                  className="mt-1.5 w-full rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] px-3 py-2 text-sm leading-relaxed text-[#1C1917]"
                />
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-[#E5DFD5] bg-white p-4 sm:p-8 lg:col-span-5">
            <div className="flex items-baseline justify-between gap-2 border-b border-[#E5DFD5] pb-4">
              <h2 className="font-serif text-lg sm:text-xl font-semibold text-[#1C1917]">
                Daftar Periksa Pra-Sidang
              </h2>
              <span className="font-mono text-xs font-semibold tabular-nums text-[#1E3A8A] whitespace-nowrap shrink-0">
                {doneCount}/{data.checklist.length} selesai
              </span>
            </div>

            <div className="mt-5 space-y-6">
              {(['Berkas & Teknis', 'Latihan & Penyampaian'] as const).map((group) => {
                const groupItems = data.checklist.filter((c) => c.group === group);
                return (
                  <div key={group}>
                    <h3 className="text-xs font-semibold tracking-wide text-[#57534E]">
                      {group}
                    </h3>
                    <ul className="mt-2.5 divide-y divide-[#F3EFE7]">
                      {groupItems.map((item) => (
                        <li
                          key={item.id}
                          className="flex items-center justify-between gap-2 py-2"
                        >
                          <label className="flex flex-1 min-w-0 cursor-pointer items-start gap-3 py-1">
                            <input
                              type="checkbox"
                              checked={item.done}
                              onChange={() => onToggleChecklist(item.id)}
                              className="mt-0.5 h-5 w-5 sm:h-4 sm:w-4 shrink-0 rounded border-[#D6CEBE] accent-[#1E3A8A]"
                            />
                            <span
                              className={`text-sm leading-snug ${
                                item.done
                                  ? 'text-[#57534E] line-through'
                                  : 'text-[#1C1917]'
                              }`}
                            >
                              {item.label}
                            </span>
                          </label>
                          <button
                            type="button"
                            aria-label="Hapus butir"
                            onClick={() => onDeleteChecklist(item.id)}
                            className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-lg text-[#A8A29E] hover:text-[#9A3412]"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}

              <form
                onSubmit={handleAddChecklistItem}
                className="space-y-2.5 border-t border-[#E5DFD5] pt-5"
              >
                <label className="block text-xs font-medium text-[#57534E]">
                  Tambah Butir Persiapan Baru
                </label>
                <select
                  value={newCheckGroup}
                  onChange={(e) =>
                    setNewCheckGroup(e.target.value as ChecklistItem['group'])
                  }
                  className="min-h-[42px] w-full rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] px-3 py-2 text-xs text-[#1C1917]"
                >
                  <option value="Berkas & Teknis">Berkas &amp; Teknis</option>
                  <option value="Latihan & Penyampaian">
                    Latihan &amp; Penyampaian
                  </option>
                </select>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={newCheckLabel}
                    onChange={(e) => setNewCheckLabel(e.target.value)}
                    placeholder="Contoh: Bawa kabel HDMI cadangan"
                    className="min-h-[44px] min-w-0 flex-1 rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] px-3 py-2 text-sm text-[#1C1917]"
                  />
                  <button
                    type="submit"
                    aria-label="Tambah butir persiapan"
                    className="inline-flex min-h-[44px] items-center gap-1 rounded-lg bg-[#1C1917] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#1E3A8A] whitespace-nowrap shrink-0"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Tambah
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      <FigureLightbox
        figures={deployFigure}
        activeIndex={showDeployZoom}
        onClose={() => setShowDeployZoom(null)}
        onChangeIndex={setShowDeployZoom}
      />
    </section>
  );
}
