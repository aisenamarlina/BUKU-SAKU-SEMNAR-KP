import { useRef, useState } from 'react';
import { FileUp, X } from 'lucide-react';
import type { PresentationSection, QaItem } from '../types/handbook';
import {
  parseDocxFile,
  parsePlainText,
  type ParsedDocumentResult,
} from '../utils/docxImporter';

interface ImportDocxModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyImport: (
    result: {
      detectedTitle?: string;
      sections: PresentationSection[];
      qaItems: QaItem[];
    },
    mode: 'replace' | 'append'
  ) => void;
}

export function ImportDocxModal({
  isOpen,
  onClose,
  onApplyImport,
}: ImportDocxModalProps) {
  const [sourceTab, setSourceTab] = useState<'file' | 'paste'>('file');
  const [pastedText, setPastedText] = useState('');
  const [fileName, setFileName] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [preview, setPreview] = useState<ParsedDocumentResult | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  if (!isOpen) return null;

  const handleFileChange = async (file: File | undefined) => {
    if (!file) return;
    setErrorMsg(null);
    setIsLoading(true);
    setFileName(file.name);
    try {
      const parsed = await parseDocxFile(file);
      if (parsed.sections.length === 0) {
        setErrorMsg(
          parsed.warnings[0] ||
            'Tidak ada teks yang berhasil diekstrak dari dokumen ini.'
        );
        setPreview(null);
      } else {
        setPreview(parsed);
      }
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Gagal membaca berkas dokumen. Pastikan formatnya .docx atau .txt.'
      );
      setPreview(null);
    } finally {
      setIsLoading(false);
    }
  };

  const handleParsePaste = () => {
    setErrorMsg(null);
    if (!pastedText.trim()) {
      setErrorMsg('Tempelkan terlebih dahulu teks materi presentasi Anda.');
      return;
    }
    const parsed = parsePlainText(pastedText);
    if (parsed.sections.length === 0) {
      setErrorMsg('Teks belum dapat dipetakan menjadi bagian presentasi.');
      setPreview(null);
      return;
    }
    setPreview(parsed);
  };

  const handleConfirm = (mode: 'replace' | 'append') => {
    if (!preview) return;
    onApplyImport(
      {
        detectedTitle: preview.detectedTitle,
        sections: preview.sections,
        qaItems: preview.qaItems,
      },
      mode
    );
    setPreview(null);
    setPastedText('');
    setFileName(null);
    setErrorMsg(null);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="import-docx-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-4 backdrop-blur-xs"
    >
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#E5DFD5] bg-[#FBF9F5] p-4 sm:p-8">
        <div className="flex items-start justify-between gap-3 border-b border-[#E5DFD5] pb-4">
          <div className="min-w-0">
            <h2
              id="import-docx-title"
              className="font-serif text-lg font-semibold text-[#1C1917] sm:text-2xl"
            >
              Impor Materi dari Word (.docx) atau Teks
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-[#57534E]">
              Dokumen dibaca langsung di peramban Anda dan otomatis disusun menjadi bab
              serta poin presentasi.
            </p>
          </div>
          <button
            type="button"
            aria-label="Tutup"
            onClick={onClose}
            className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-lg border border-[#D6CEBE] bg-white text-[#57534E] hover:text-[#1C1917]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 flex w-full sm:w-fit items-center gap-1 rounded-lg bg-[#F3EFE7] p-1">
          <button
            type="button"
            onClick={() => {
              setSourceTab('file');
              setErrorMsg(null);
            }}
            className={`min-h-[40px] flex-1 sm:flex-initial rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
              sourceTab === 'file'
                ? 'bg-white text-[#1C1917] shadow-xs'
                : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            Unggah (.docx/.txt)
          </button>
          <button
            type="button"
            onClick={() => {
              setSourceTab('paste');
              setErrorMsg(null);
            }}
            className={`min-h-[40px] flex-1 sm:flex-initial rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
              sourceTab === 'paste'
                ? 'bg-white text-[#1C1917] shadow-xs'
                : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            Tempel Teks
          </button>
        </div>

        {sourceTab === 'file' ? (
          <div className="mt-4 sm:mt-5">
            <div
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                handleFileChange(e.dataTransfer.files?.[0]);
              }}
              className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#D6CEBE] bg-white p-5 sm:p-8 text-center"
            >
              <FileUp className="h-7 w-7 text-[#1E3A8A]" />
              <p className="mt-3 text-sm font-medium text-[#1C1917] break-words">
                {fileName
                  ? `Berkas dipilih: ${fileName}`
                  : 'Pilih atau seret file Microsoft Word (.docx) ke sini'}
              </p>
              <p className="mt-1 text-xs text-[#57534E]">
                Mendukung .docx, .txt, dan .md. Heading Bab/Bagian otomatis dipetakan
                menjadi kartu presentasi.
              </p>
              <button
                type="button"
                disabled={isLoading}
                onClick={() => fileInputRef.current?.click()}
                className="mt-4 min-h-[44px] w-full sm:w-auto rounded-lg bg-[#1E3A8A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#172554] disabled:opacity-50"
              >
                {isLoading ? 'Membaca Dokumen...' : 'Pilih Berkas .docx'}
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept=".docx,.txt,.md"
                onChange={(e) => {
                  handleFileChange(e.target.files?.[0]);
                  e.target.value = '';
                }}
                className="hidden"
              />
            </div>
          </div>
        ) : (
          <div className="mt-4 sm:mt-5 space-y-3">
            <textarea
              rows={7}
              value={pastedText}
              onChange={(e) => setPastedText(e.target.value)}
              placeholder={`Tempel isi naskah atau poin PPT di sini...\n\nContoh:\nBAB I PENDAHULUAN\n- Latar belakang masalah\n- Rumusan masalah\n\nBAB II METODOLOGI\n- Alur penelitian`}
              className="w-full rounded-xl border border-[#D6CEBE] bg-white p-3.5 text-sm leading-relaxed text-[#1C1917]"
            />
            <button
              type="button"
              onClick={handleParsePaste}
              className="min-h-[44px] w-full sm:w-auto rounded-lg bg-[#1E3A8A] px-5 py-2 text-xs font-semibold text-white hover:bg-[#172554]"
            >
              Proses Teks
            </button>
          </div>
        )}

        {errorMsg ? (
          <div className="mt-4 rounded-lg border border-[#E5DFD5] bg-white p-3.5 text-xs font-medium text-[#9A3412]">
            {errorMsg}
          </div>
        ) : null}

        {preview ? (
          <div className="mt-5 rounded-xl border border-[#E5DFD5] bg-white p-4 sm:p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E5DFD5] pb-3">
              <h3 className="font-serif text-base font-semibold text-[#1C1917]">
                Pratinjau Hasil Pembacaan
              </h3>
              <p className="font-mono text-xs tabular-nums text-[#1E3A8A]">
                {preview.sections.length} bagian
                {preview.qaItems.length > 0
                  ? ` · ${preview.qaItems.length} tanya-jawab`
                  : ''}
              </p>
            </div>

            {preview.warnings.length > 0 ? (
              <p className="mt-3 text-xs text-[#57534E]">{preview.warnings[0]}</p>
            ) : null}

            <ul className="mt-3 max-h-48 divide-y divide-[#F3EFE7] overflow-y-auto">
              {preview.sections.map((sec, idx) => (
                <li
                  key={sec.id}
                  className="flex items-center justify-between gap-3 py-2 text-sm"
                >
                  <span className="truncate font-medium text-[#1C1917]">
                    <span className="mr-2 font-mono text-xs tabular-nums text-[#1E3A8A]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    {sec.title}
                  </span>
                  <span className="font-mono text-xs tabular-nums text-[#57534E] whitespace-nowrap shrink-0">
                    {sec.talkingPoints.length} poin · {sec.durationMinutes} mnt
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-5 grid grid-cols-1 gap-2 border-t border-[#E5DFD5] pt-4 sm:flex sm:flex-wrap sm:items-center sm:justify-end sm:gap-2.5">
              <button
                type="button"
                onClick={() => handleConfirm('append')}
                className="min-h-[44px] rounded-lg border border-[#D6CEBE] bg-white px-4 py-2 text-xs font-medium text-[#1C1917] hover:bg-[#F3EFE7]"
              >
                Tambahkan ke Materi
              </button>
              <button
                type="button"
                onClick={() => handleConfirm('replace')}
                className="min-h-[44px] rounded-lg bg-[#1E3A8A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#172554]"
              >
                Ganti Seluruh Materi
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
