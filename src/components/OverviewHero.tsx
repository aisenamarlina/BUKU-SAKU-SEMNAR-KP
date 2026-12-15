import { useState } from 'react';
import { BookOpen, BookText, Check, Copy, FileUp, Play, Settings2 } from 'lucide-react';
import type { HandbookData } from '../types/handbook';
import { buildShareableUrl } from '../utils/storage';
import { EditorialImage } from './EditorialImage';
import { FigureLightbox } from './FigureLightbox';

interface OverviewHeroProps {
  data: HandbookData;
  onStartSidangMode: () => void;
  onOpenFullMateri: () => void;
  onOpenLaporan: () => void;
  onOpenProfileSettings: () => void;
  onOpenImportDocx: () => void;
}

export function OverviewHero({
  data,
  onStartSidangMode,
  onOpenFullMateri,
  onOpenLaporan,
  onOpenProfileSettings,
  onOpenImportDocx,
}: OverviewHeroProps) {
  const [copied, setCopied] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState<number | null>(null);

  const heroFigures = [
    {
      id: 'hero-dashboard',
      src: '/src/assets/images/medikara_dashboard_ui.png',
      title: 'Dashboard Sistem Informasi MEDIKARA Baiturrahman',
      caption: `Fig. 01 — Antarmuka utama MEDIKARA Baiturrahman · Klinik Baiturrahman Garut`,
    },
    {
      id: 'hero-tim',
      src: '/src/assets/images/medikara_tim_kp.jpg',
      title: 'Dokumentasi Kerja Praktik di Klinik Baiturrahman Garut',
      caption: 'Fig. 02 — Penyerahan & uji coba sistem bersama Pembimbing Lapangan (Kasi Data & SIM)',
    },
  ];

  const totalDuration = data.sections.reduce(
    (sum, sec) => sum + (Number(sec.durationMinutes) || 0),
    0
  );
  const masteredCount = data.sections.filter((sec) => sec.isMastered).length;
  const readyQaCount = data.qaItems.filter((qa) => qa.isReady).length;
  const doneChecklistCount = data.checklist.filter((c) => c.done).length;

  const handleCopyShareLink = async () => {
    try {
      const shareUrl = buildShareableUrl(data);
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback: update URL hash so user can copy from address bar
      const shareUrl = buildShareableUrl(data);
      const hashIndex = shareUrl.indexOf('#');
      if (hashIndex !== -1) {
        window.location.hash = shareUrl.slice(hashIndex);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <section className="border-b border-[#E5DFD5] py-5 sm:py-10 lg:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-medium tracking-wide text-[#57534E]">
                <span>{data.profile.studentName}</span>
                <span aria-hidden="true" className="text-[#A8A29E]">
                  ·
                </span>
                <span className="font-mono tabular-nums">{data.profile.studentId}</span>
                <span aria-hidden="true" className="text-[#A8A29E]">
                  ·
                </span>
                <span>{data.profile.studyProgram}</span>
                <span aria-hidden="true" className="text-[#A8A29E]">
                  ·
                </span>
                <span>{data.profile.defenseDate}</span>
              </p>

              <h1 className="mt-3 font-serif text-[1.4rem] font-semibold leading-[1.24] tracking-tight text-[#1C1917] sm:mt-4 sm:text-3xl lg:text-[2.45rem] lg:leading-[1.18]">
                {data.profile.thesisTitle}
              </h1>

              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#57534E] sm:mt-4 sm:text-[15px]">
                {data.profile.institution} · Pembimbing:{' '}
                <span className="font-medium text-[#1C1917]">
                  {data.profile.supervisor1}
                </span>{' '}
                &amp;{' '}
                <span className="font-medium text-[#1C1917]">
                  {data.profile.supervisor2}
                </span>
                .
              </p>

              <div className="mt-5 grid grid-cols-2 gap-2.5 sm:mt-7 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
                <button
                  type="button"
                  onClick={onStartSidangMode}
                  className="col-span-2 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#1E3A8A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#172554] whitespace-nowrap shrink-0 sm:w-auto"
                >
                  <Play className="h-4 w-4" />
                  Mulai Baca Presentasi
                </button>

                <button
                  type="button"
                  onClick={onOpenFullMateri}
                  className="col-span-2 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#1E3A8A]/35 bg-[#F3EFE7] px-4 py-2.5 text-sm font-semibold text-[#1E3A8A] transition-colors hover:bg-[#EAE3D5] whitespace-nowrap shrink-0 sm:w-auto"
                >
                  <BookOpen className="h-4 w-4" />
                  Baca Materi Keseluruhan
                </button>

                <button
                  type="button"
                  onClick={onOpenLaporan}
                  className="col-span-2 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#D6CEBE] bg-white px-4 py-2.5 text-sm font-semibold text-[#1C1917] transition-colors hover:bg-[#F3EFE7] whitespace-nowrap shrink-0 sm:w-auto"
                >
                  <BookText className="h-4 w-4 text-[#1E3A8A]" />
                  Laporan Lengkap (Bab 1–5)
                </button>

                <button
                  type="button"
                  onClick={onOpenImportDocx}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#D6CEBE] bg-white px-3.5 py-2.5 text-xs font-medium text-[#1C1917] transition-colors hover:bg-[#F3EFE7] whitespace-nowrap shrink-0 sm:px-4 sm:text-sm"
                >
                  <FileUp className="h-4 w-4 text-[#1E3A8A]" />
                  Impor .docx
                </button>

                <button
                  type="button"
                  onClick={handleCopyShareLink}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#D6CEBE] bg-white px-3.5 py-2.5 text-xs font-medium text-[#1C1917] transition-colors hover:bg-[#F3EFE7] whitespace-nowrap shrink-0 sm:px-4 sm:text-sm"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#1E3A8A]" />
                      Tautan Disalin
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-[#57534E]" />
                      Salin Tautan
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={onOpenProfileSettings}
                  className="col-span-2 inline-flex min-h-[44px] items-center justify-center gap-2 px-3 py-2 text-xs font-medium text-[#57534E] transition-colors hover:text-[#1C1917] whitespace-nowrap shrink-0 sm:w-auto sm:text-sm"
                >
                  <Settings2 className="h-4 w-4" />
                  Ubah Profil &amp; Identitas
                </button>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4 border-t border-[#E5DFD5] pt-5 sm:mt-8 sm:grid-cols-4 sm:gap-6 sm:pt-6">
              <div>
                <p className="text-xs text-[#57534E]">Susunan Materi</p>
                <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-[#1C1917] sm:text-xl">
                  {masteredCount}/{data.sections.length}{' '}
                  <span className="font-sans text-xs font-normal text-[#57534E]">bab siap</span>
                </p>
              </div>
              <div>
                <p className="text-xs text-[#57534E]">Estimasi Durasi</p>
                <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-[#1C1917] sm:text-xl">
                  {totalDuration}{' '}
                  <span className="font-sans text-xs font-normal text-[#57534E]">
                    / {data.profile.targetDurationMinutes} mnt
                  </span>
                </p>
              </div>
              <div>
                <p className="text-xs text-[#57534E]">Tanya Jawab</p>
                <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-[#1C1917] sm:text-xl">
                  {readyQaCount}/{data.qaItems.length}{' '}
                  <span className="font-sans text-xs font-normal text-[#57534E]">siap</span>
                </p>
              </div>
              <div>
                <p className="text-xs text-[#57534E]">Kelengkapan</p>
                <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-[#1C1917] sm:text-xl">
                  {doneChecklistCount}/{data.checklist.length}{' '}
                  <span className="font-sans text-xs font-normal text-[#57534E]">butir</span>
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-3 sm:gap-4 lg:col-span-5">
            <EditorialImage
              src={heroFigures[0].src}
              alt={heroFigures[0].title}
              caption={heroFigures[0].caption}
              aspectClass="aspect-[16/9]"
              fit="contain"
              onZoom={() => setLightboxOpen(0)}
            />
            <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={() => setLightboxOpen(1)}
                className="flex items-center gap-2.5 rounded-xl border border-[#E5DFD5] bg-white p-2 text-left transition-colors hover:bg-[#F3EFE7] sm:gap-3 sm:p-2.5"
              >
                <img
                  src="/src/assets/images/medikara_tim_kp.jpg"
                  alt="Tim KP Klinik Baiturrahman"
                  className="h-12 w-12 rounded-lg object-cover shrink-0 sm:h-14 sm:w-14"
                />
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#1C1917] truncate">
                    Dokumentasi KP
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#57534E] line-clamp-2">
                    Klinik Baiturrahman
                  </p>
                </div>
              </button>
              <div className="flex items-center gap-2.5 rounded-xl border border-[#E5DFD5] bg-white p-2 sm:gap-3 sm:p-2.5">
                <img
                  src="/src/assets/images/medikara_logo_klinik.png"
                  alt="Logo Klinik Baiturrahman Garut"
                  className="h-12 w-12 rounded-lg object-contain bg-[#FBF9F5] p-1 shrink-0 sm:h-14 sm:w-14"
                />
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#1C1917] truncate">
                    71/71 Black Box
                  </p>
                  <p className="mt-0.5 text-[11px] font-mono text-[#1E3A8A]">
                    100% PASS
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <FigureLightbox
        figures={heroFigures}
        activeIndex={lightboxOpen}
        onClose={() => setLightboxOpen(null)}
        onChangeIndex={setLightboxOpen}
      />
    </section>
  );
}
