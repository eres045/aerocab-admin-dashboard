import { ReactNode, useState } from 'react';
import { NavPageId } from '../../types/navigation';
import { Sidebar } from './Sidebar';
import { TopHeader } from './TopHeader';

interface DashboardLayoutProps {
  activePage: NavPageId;
  onSelectPage: (page: NavPageId) => void;
  searchQuery: string;
  onSearchChange: (val: string) => void;
  onOpenPalette: () => void;
  children: ReactNode;
}

export function DashboardLayout({
  activePage,
  onSelectPage,
  searchQuery,
  onSearchChange,
  onOpenPalette,
  children,
}: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="hero-ambient-bg flex min-h-screen w-full text-white">
      <Sidebar
        activePage={activePage}
        onSelectPage={onSelectPage}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopHeader
          searchQuery={searchQuery}
          onSearchChange={onSearchChange}
          onOpenMobileMenu={() => setSidebarOpen(true)}
          onNavigate={onSelectPage}
          onOpenPalette={onOpenPalette}
        />

        <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 pb-10 pt-5 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}
