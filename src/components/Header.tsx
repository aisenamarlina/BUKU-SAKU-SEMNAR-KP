import type { ActiveTab } from '../types/handbook';

interface HeaderProps {
  activeTab: ActiveTab;
  isPresentationMode: boolean;
  onSelectTab: (tab: ActiveTab) => void;
  onTogglePresentationMode: () => void;
}

const NAV_ITEMS: { id: ActiveTab; label: string }[] = [
  { id: 'materi', label: 'Materi' },
  { id: 'naskah', label: 'Naskah' },
  { id: 'laporan', label: 'Laporan' },
  { id: 'tanyajawab', label: 'Tanya Jawab' },
  { id: 'persiapan', label: 'Persiapan' },
];

export function Header({
  activeTab,
  isPresentationMode,
  onSelectTab,
  onTogglePresentationMode,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#E5DFD5] bg-[#FBF9F5]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-12 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 md:h-16 md:gap-8 lg:px-8">
        <button
          type="button"
          onClick={() => {
            if (isPresentationMode) onTogglePresentationMode();
            onSelectTab('materi');
          }}
          className="font-serif text-base font-semibold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0 hover:text-[#1E3A8A] transition-colors sm:text-lg"
        >
          Buku Saku Sidang
        </button>

        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = !isPresentationMode && activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  if (isPresentationMode) onTogglePresentationMode();
                  onSelectTab(item.id);
                }}
                className={`relative py-2 whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'text-[#1E3A8A] font-semibold'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {item.label}
                {isActive ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-0.5 bg-[#1E3A8A]"
                  />
                ) : null}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onTogglePresentationMode}
            className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors md:min-h-[40px] md:px-4 md:py-2 ${
              isPresentationMode
                ? 'border border-[#1C1917] bg-transparent text-[#1C1917] hover:bg-[#F3EFE7]'
                : 'bg-[#1E3A8A] text-white hover:bg-[#172554]'
            }`}
          >
            {isPresentationMode ? 'Keluar Mode' : 'Mode Sidang'}
          </button>
        </div>
      </div>
    </header>
  );
}
