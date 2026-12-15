import { useEffect, useRef, useState } from 'react';
import { Header } from './components/Header';
import { ImportDocxModal } from './components/ImportDocxModal';
import { LaporanView } from './components/LaporanView';
import { MateriView } from './components/MateriView';
import { MobileBottomNav } from './components/MobileBottomNav';
import { NaskahModeView } from './components/NaskahModeView';
import { OverviewHero } from './components/OverviewHero';
import { PersiapanView } from './components/PersiapanView';
import { QaBankView } from './components/QaBankView';
import { DEFAULT_HANDBOOK } from './data/defaultHandbook';
import type {
  ActiveTab,
  ChecklistItem,
  DefenseProfile,
  HandbookData,
  PresentationSection,
  QaItem,
} from './types/handbook';
import {
  loadHandbook,
  readMirrorFromIdb,
  saveHandbook,
} from './utils/storage';

function formatSavedClock(isoString: string): string {
  try {
    const date = new Date(isoString);
    return date.toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return '';
  }
}

export default function App() {
  const [{ initialData, fromShareLink, hasLocalRecord }] = useState(() => {
    const loaded = loadHandbook();
    return {
      initialData: loaded.data,
      fromShareLink: loaded.loadedFromShareLink,
      hasLocalRecord: loaded.hasLocalStorageRecord,
    };
  });

  const [handbook, setHandbook] = useState<HandbookData>(initialData);
  const handbookRef = useRef<HandbookData>(handbook);
  handbookRef.current = handbook;

  const [showShareBanner, setShowShareBanner] = useState(fromShareLink);
  const [lastSavedLabel, setLastSavedLabel] = useState<string>('');
  const [activeTab, setActiveTab] = useState<ActiveTab>('materi');
  const [materiViewMode, setMateriViewMode] = useState<'section' | 'full'>('section');
  const [isPresentationMode, setIsPresentationMode] = useState(false);
  const [selectedSectionId, setSelectedSectionId] = useState<string>(
    initialData.sections[0]?.id || ''
  );
  const [naskahIndex, setNaskahIndex] = useState(0);
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);

  useEffect(() => {
    if (fromShareLink || hasLocalRecord) return;
    let active = true;
    void readMirrorFromIdb().then((mirror) => {
      if (!active || !mirror) return;
      handbookRef.current = mirror;
      setHandbook(mirror);
      if (mirror.sections[0]) {
        setSelectedSectionId(mirror.sections[0].id);
      }
      saveHandbook(mirror);
    });
    return () => {
      active = false;
    };
  }, [fromShareLink, hasLocalRecord]);

  const commitHandbook = (updater: (prev: HandbookData) => HandbookData) => {
    const next = updater(handbookRef.current);
    const savedIso = saveHandbook(next);
    const nextWithTimestamp: HandbookData = { ...next, updatedAt: savedIso };
    handbookRef.current = nextWithTimestamp;
    setHandbook(nextWithTimestamp);
    setLastSavedLabel(formatSavedClock(savedIso));
    if (window.location.hash.startsWith('#saku=')) {
      window.history.replaceState(
        null,
        '',
        `${window.location.pathname}${window.location.search}`
      );
      setShowShareBanner(false);
    }
  };

  useEffect(() => {
    const handleVisibilityOrUnload = () => {
      saveHandbook(handbook);
    };
    window.addEventListener('beforeunload', handleVisibilityOrUnload);
    return () => {
      window.removeEventListener('beforeunload', handleVisibilityOrUnload);
    };
  }, [handbook]);

  const handleSaveShareToLocal = () => {
    const savedIso = saveHandbook(handbook);
    setLastSavedLabel(formatSavedClock(savedIso));
    window.history.replaceState(
      null,
      '',
      `${window.location.pathname}${window.location.search}`
    );
    setShowShareBanner(false);
  };

  const handleUpdateSection = (updated: PresentationSection) => {
    commitHandbook((prev) => ({
      ...prev,
      sections: prev.sections.map((s) => (s.id === updated.id ? updated : s)),
    }));
  };

  const handleAddSection = (): string => {
    const nextOrder = handbook.sections.length + 1;
    const newId = `sec-${Date.now()}`;
    const newSection: PresentationSection = {
      id: newId,
      order: nextOrder,
      slideRef: `Slide Baru`,
      title: `Bagian Baru ${String(nextOrder).padStart(2, '0')}`,
      durationMinutes: 2,
      keyMessage: '',
      talkingPoints: [''],
      scriptNotes: '',
      evidenceOrData: '',
      references: [],
      isMastered: false,
    };
    commitHandbook((prev) => ({
      ...prev,
      sections: [...prev.sections, newSection],
    }));
    setSelectedSectionId(newId);
    return newId;
  };

  const handleDeleteSection = (id: string) => {
    commitHandbook((prev) => {
      const remaining = prev.sections
        .filter((s) => s.id !== id)
        .map((s, idx) => ({ ...s, order: idx + 1 }));
      if (selectedSectionId === id && remaining[0]) {
        setSelectedSectionId(remaining[0].id);
      }
      return { ...prev, sections: remaining };
    });
  };

  const handleMoveSection = (id: string, direction: 'up' | 'down') => {
    commitHandbook((prev) => {
      const idx = prev.sections.findIndex((s) => s.id === id);
      if (idx === -1) return prev;
      const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
      if (targetIdx < 0 || targetIdx >= prev.sections.length) return prev;
      const reordered = [...prev.sections];
      const [moved] = reordered.splice(idx, 1);
      reordered.splice(targetIdx, 0, moved);
      return {
        ...prev,
        sections: reordered.map((s, i) => ({ ...s, order: i + 1 })),
      };
    });
  };

  const handleOpenInNaskah = (sectionId: string) => {
    const idx = handbook.sections.findIndex((s) => s.id === sectionId);
    setNaskahIndex(idx >= 0 ? idx : 0);
    setActiveTab('naskah');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddQa = (item: Omit<QaItem, 'id'>) => {
    const newItem: QaItem = { ...item, id: `qa-${Date.now()}` };
    commitHandbook((prev) => ({
      ...prev,
      qaItems: [newItem, ...prev.qaItems],
    }));
  };

  const handleUpdateQa = (updated: QaItem) => {
    commitHandbook((prev) => ({
      ...prev,
      qaItems: prev.qaItems.map((q) => (q.id === updated.id ? updated : q)),
    }));
  };

  const handleDeleteQa = (id: string) => {
    commitHandbook((prev) => ({
      ...prev,
      qaItems: prev.qaItems.filter((q) => q.id !== id),
    }));
  };

  const handleUpdateProfile = (profile: DefenseProfile) => {
    commitHandbook((prev) => ({ ...prev, profile }));
  };

  const handleToggleChecklist = (id: string) => {
    commitHandbook((prev) => ({
      ...prev,
      checklist: prev.checklist.map((item) =>
        item.id === id ? { ...item, done: !item.done } : item
      ),
    }));
  };

  const handleAddChecklist = (group: ChecklistItem['group'], label: string) => {
    const newItem: ChecklistItem = {
      id: `chk-${Date.now()}`,
      group,
      label,
      done: false,
    };
    commitHandbook((prev) => ({
      ...prev,
      checklist: [...prev.checklist, newItem],
    }));
  };

  const handleDeleteChecklist = (id: string) => {
    commitHandbook((prev) => ({
      ...prev,
      checklist: prev.checklist.filter((c) => c.id !== id),
    }));
  };

  const handleImportData = (imported: HandbookData) => {
    commitHandbook(() => imported);
    if (imported.sections[0]) {
      setSelectedSectionId(imported.sections[0].id);
      setNaskahIndex(0);
    }
  };

  const handleResetDefault = () => {
    commitHandbook(() => DEFAULT_HANDBOOK);
    setSelectedSectionId(DEFAULT_HANDBOOK.sections[0].id);
    setNaskahIndex(0);
  };

  const handleApplyDocxImport = (
    result: {
      detectedTitle?: string;
      sections: PresentationSection[];
      qaItems: QaItem[];
    },
    mode: 'replace' | 'append'
  ) => {
    commitHandbook((prev) => {
      const nextSections =
        mode === 'replace'
          ? result.sections
          : [...prev.sections, ...result.sections].map((sec, idx) => ({
              ...sec,
              order: idx + 1,
            }));
      const nextQa =
        result.qaItems.length > 0
          ? mode === 'replace'
            ? result.qaItems
            : [...prev.qaItems, ...result.qaItems]
          : prev.qaItems;
      const nextProfile =
        mode === 'replace' && result.detectedTitle
          ? { ...prev.profile, thesisTitle: result.detectedTitle }
          : prev.profile;
      return {
        ...prev,
        profile: nextProfile,
        sections: nextSections,
        qaItems: nextQa,
      };
    });

    if (mode === 'replace' && result.sections[0]) {
      setSelectedSectionId(result.sections[0].id);
      setNaskahIndex(0);
    }
    setActiveTab('materi');
  };

  return (
    <div className="min-h-screen bg-[#FBF9F5] pb-20 text-[#1C1917] md:pb-8">
      <Header
        activeTab={activeTab}
        isPresentationMode={isPresentationMode}
        onSelectTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onTogglePresentationMode={() => {
          setIsPresentationMode((prev) => !prev);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {showShareBanner ? (
        <div className="border-b border-[#E5DFD5] bg-[#F3EFE7] px-4 py-3 no-print">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 text-xs sm:px-2">
            <p className="text-[#1C1917]">
              Buku Saku ini dimuat dari tautan berbagi. Simpan ke perangkat ini agar tetap
              tersedia secara offline.
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleSaveShareToLocal}
                className="min-h-[36px] rounded-lg bg-[#1E3A8A] px-3 py-1.5 font-semibold text-white hover:bg-[#172554]"
              >
                Simpan ke Perangkat
              </button>
              <button
                type="button"
                onClick={() => setShowShareBanner(false)}
                className="min-h-[36px] rounded-lg border border-[#D6CEBE] bg-white px-3 py-1.5 font-medium text-[#1C1917]"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      ) : null}

      <main>
        {isPresentationMode ? (
          <NaskahModeView
            profile={handbook.profile}
            sections={handbook.sections}
            activeIndex={naskahIndex}
            isFocusMode={true}
            onChangeIndex={setNaskahIndex}
            onExitFocusMode={() => setIsPresentationMode(false)}
          />
        ) : (
          <>
            {activeTab === 'materi' ? (
              <>
                <OverviewHero
                  data={handbook}
                  onStartSidangMode={() => {
                    setNaskahIndex(0);
                    setIsPresentationMode(true);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  onOpenFullMateri={() => {
                    setMateriViewMode('full');
                    window.setTimeout(() => {
                      document
                        .getElementById('materi-utama')
                        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }, 40);
                  }}
                  onOpenLaporan={() => {
                    setActiveTab('laporan');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  onOpenProfileSettings={() => {
                    setActiveTab('persiapan');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  onOpenImportDocx={() => setIsImportModalOpen(true)}
                />
                <MateriView
                  sections={handbook.sections}
                  citations={handbook.citations}
                  openingGreeting={handbook.profile.openingGreeting}
                  closingStatement={handbook.profile.closingStatement}
                  viewMode={materiViewMode}
                  onChangeViewMode={setMateriViewMode}
                  selectedSectionId={selectedSectionId}
                  lastSavedLabel={lastSavedLabel}
                  onSelectSection={setSelectedSectionId}
                  onUpdateSection={handleUpdateSection}
                  onAddSection={handleAddSection}
                  onDeleteSection={handleDeleteSection}
                  onMoveSection={handleMoveSection}
                  onOpenInNaskah={handleOpenInNaskah}
                  onOpenImportDocx={() => setIsImportModalOpen(true)}
                  onOpenQa={() => {
                    setActiveTab('tanyajawab');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                />
              </>
            ) : null}

            {activeTab === 'naskah' ? (
              <NaskahModeView
                profile={handbook.profile}
                sections={handbook.sections}
                activeIndex={naskahIndex}
                isFocusMode={false}
                onChangeIndex={setNaskahIndex}
              />
            ) : null}

            {activeTab === 'laporan' ? <LaporanView /> : null}

            {activeTab === 'tanyajawab' ? (
              <QaBankView
                items={handbook.qaItems}
                lastSavedLabel={lastSavedLabel}
                onAddItem={handleAddQa}
                onUpdateItem={handleUpdateQa}
                onDeleteItem={handleDeleteQa}
              />
            ) : null}

            {activeTab === 'persiapan' ? (
              <PersiapanView
                data={handbook}
                lastSavedLabel={lastSavedLabel}
                onUpdateProfile={handleUpdateProfile}
                onToggleChecklist={handleToggleChecklist}
                onAddChecklist={handleAddChecklist}
                onDeleteChecklist={handleDeleteChecklist}
                onImportData={handleImportData}
                onResetDefault={handleResetDefault}
                onOpenImportDocx={() => setIsImportModalOpen(true)}
              />
            ) : null}
          </>
        )}
      </main>

      <footer className="mt-8 border-t border-[#E5DFD5] py-5 no-print sm:mt-12 sm:py-6">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-2 px-4 text-xs text-[#57534E] sm:flex-row sm:flex-wrap sm:items-center sm:gap-4 sm:px-6 lg:px-8">
          <p className="leading-relaxed">
            <span>Buku Saku Sidang</span>
            <span aria-hidden="true" className="mx-2 text-[#A8A29E]">
              ·
            </span>
            <span>{handbook.profile.studentName}</span>
            <span aria-hidden="true" className="mx-2 text-[#A8A29E]">
              ·
            </span>
            <span>{handbook.profile.institution}</span>
          </p>
          <p className="font-mono text-[11px] tabular-nums sm:text-xs">
            Pembimbing: {handbook.profile.supervisor1}
          </p>
        </div>
      </footer>

      {!isPresentationMode ? (
        <MobileBottomNav
          activeTab={activeTab}
          onSelectTab={(tab) => {
            setActiveTab(tab);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      ) : null}

      <ImportDocxModal
        isOpen={isImportModalOpen}
        onClose={() => setIsImportModalOpen(false)}
        onApplyImport={handleApplyDocxImport}
      />
    </div>
  );
}
