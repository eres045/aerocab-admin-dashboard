import {
  BarChart3,
  Calendar,
  Car,
  CreditCard,
  Home,
  LifeBuoy,
  Send,
  Settings,
  Tag,
  User,
  Users,
  X,
} from 'lucide-react';
import { NAV_ITEMS } from '../../data/navigation';
import { NavPageId } from '../../types/navigation';
import { BrandLogo } from './BrandLogo';
import { SidebarFooter } from './SidebarFooter';
import { SidebarPromoCard } from './SidebarPromoCard';

interface SidebarProps {
  activePage: NavPageId;
  onSelectPage: (page: NavPageId) => void;
  isOpen: boolean;
  onClose: () => void;
}

const ICONS = {
  home: Home,
  send: Send,
  calendar: Calendar,
  drivers: Users,
  user: User,
  car: Car,
  card: CreditCard,
  tag: Tag,
  support: LifeBuoy,
  chart: BarChart3,
  settings: Settings,
};

export function Sidebar({
  activePage,
  onSelectPage,
  isOpen,
  onClose,
}: SidebarProps) {
  const handleSelect = (page: NavPageId) => {
    onSelectPage(page);
    onClose();
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/65 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[236px] shrink-0 flex-col border-r border-subtle bg-obsidian-900/95 px-3.5 py-4 backdrop-blur-xl transition-transform duration-250 ease-out lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="mb-5 flex items-center justify-between">
          <BrandLogo />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sidebar"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-white/[0.06] hover:text-white lg:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto pr-0.5">
          {NAV_ITEMS.map((item) => {
            const Icon = ICONS[item.icon as keyof typeof ICONS];
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`group flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-[13.5px] font-medium transition-all duration-150 ${
                  isActive
                    ? 'bg-gradient-to-r from-[#5b45f8] to-[#7c5cff] text-white shadow-glow-purple'
                    : 'text-slate-400 hover:bg-white/[0.05] hover:text-white'
                }`}
              >
                <Icon
                  className={`h-[18px] w-[18px] shrink-0 ${
                    isActive
                      ? 'text-white'
                      : 'text-slate-400 group-hover:text-slate-200'
                  }`}
                />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="mt-5 space-y-4">
          <SidebarPromoCard onViewReports={() => handleSelect('analytics')} />
          <SidebarFooter />
        </div>
      </aside>
    </>
  );
}
