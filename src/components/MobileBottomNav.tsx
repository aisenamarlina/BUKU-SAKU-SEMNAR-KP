import { BookOpen, BookText, CheckSquare, FileText, HelpCircle } from 'lucide-react';
import type { ActiveTab } from '../types/handbook';

interface MobileBottomNavProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
}

const MOBILE_TABS: {
  id: ActiveTab;
  label: string;
  Icon: typeof BookText;
}[] = [
  { id: 'materi', label: 'Materi', Icon: BookText },
  { id: 'naskah', label: 'Naskah', Icon: FileText },
  { id: 'laporan', label: 'Laporan', Icon: BookOpen },
  { id: 'tanyajawab', label: 'Q&A', Icon: HelpCircle },
  { id: 'persiapan', label: 'Persiapan', Icon: CheckSquare },
];

export function MobileBottomNav({ activeTab, onSelectTab }: MobileBottomNavProps) {
  return (
    <nav
      aria-label="Navigasi seluler"
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#E5DFD5] bg-[#FBF9F5]/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
    >
      <div className="grid h-[54px] grid-cols-5 items-center">
        {MOBILE_TABS.map(({ id, label, Icon }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onSelectTab(id)}
              className={`relative flex min-h-[44px] flex-col items-center justify-center gap-0.5 px-1 transition-colors ${
                isActive ? 'text-[#1E3A8A] font-semibold' : 'text-[#57534E]'
              }`}
            >
              {isActive ? (
                <span
                  aria-hidden="true"
                  className="absolute top-0 h-0.5 w-8 rounded-full bg-[#1E3A8A]"
                />
              ) : null}
              <Icon className="h-[18px] w-[18px] stroke-[1.9]" />
              <span className="text-[10.5px] leading-tight whitespace-nowrap truncate max-w-full">
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
