import { useEffect, useState } from 'react';
import { CommandPalette } from './components/layout/CommandPalette';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { ToastContainer } from './components/ui/ToastContainer';
import { useAuth } from './context/AuthContext';
import { AnalyticsPage } from './features/analytics/AnalyticsPage';
import { LoginPage } from './features/auth/LoginPage';
import { BookingsPage } from './features/bookings/BookingsPage';
import { DashboardPage } from './features/dashboard/DashboardPage';
import { AssignRideModal } from './features/dispatch/AssignRideModal';
import { LiveDispatchPage } from './features/dispatch/LiveDispatchPage';
import { AddDriverModal } from './features/drivers/AddDriverModal';
import { DriversPage } from './features/drivers/DriversPage';
import { PaymentsPage } from './features/payments/PaymentsPage';
import { PromosPage } from './features/promos/PromosPage';
import { SettingsPage } from './features/settings/SettingsPage';
import { SupportPage } from './features/support/SupportPage';
import { UsersPage } from './features/users/UsersPage';
import { AddVehicleModal } from './features/vehicles/AddVehicleModal';
import { VehiclesPage } from './features/vehicles/VehiclesPage';
import { NavPageId } from './types/navigation';

export default function App() {
  const { isAuthenticated } = useAuth();
  const [activePage, setActivePage] = useState<NavPageId>('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [assignModalOpen, setAssignModalOpen] = useState(false);
  const [driverModalOpen, setDriverModalOpen] = useState(false);
  const [vehicleModalOpen, setVehicleModalOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  if (!isAuthenticated) {
    return (
      <>
        <LoginPage />
        <ToastContainer />
      </>
    );
  }

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard':
        return (
          <DashboardPage
            searchQuery={searchQuery}
            onNavigate={setActivePage}
            onOpenAssignRide={() => setAssignModalOpen(true)}
            onOpenAddDriver={() => setDriverModalOpen(true)}
            onOpenAddVehicle={() => setVehicleModalOpen(true)}
          />
        );
      case 'dispatch':
        return (
          <LiveDispatchPage onOpenAssignRide={() => setAssignModalOpen(true)} />
        );
      case 'bookings':
        return <BookingsPage searchQuery={searchQuery} />;
      case 'drivers':
        return (
          <DriversPage
            searchQuery={searchQuery}
            onOpenAddDriver={() => setDriverModalOpen(true)}
          />
        );
      case 'users':
        return <UsersPage searchQuery={searchQuery} />;
      case 'vehicles':
        return (
          <VehiclesPage
            searchQuery={searchQuery}
            onOpenAddVehicle={() => setVehicleModalOpen(true)}
          />
        );
      case 'payments':
        return <PaymentsPage />;
      case 'promos':
        return <PromosPage />;
      case 'support':
        return <SupportPage />;
      case 'analytics':
        return <AnalyticsPage />;
      case 'settings':
        return <SettingsPage />;
    }
  };

  return (
    <DashboardLayout
      activePage={activePage}
      onSelectPage={setActivePage}
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
      onOpenPalette={() => setPaletteOpen(true)}
    >
      {renderPage()}

      <AssignRideModal
        isOpen={assignModalOpen}
        onClose={() => setAssignModalOpen(false)}
      />
      <AddDriverModal
        isOpen={driverModalOpen}
        onClose={() => setDriverModalOpen(false)}
      />
      <AddVehicleModal
        isOpen={vehicleModalOpen}
        onClose={() => setVehicleModalOpen(false)}
      />
      <CommandPalette
        isOpen={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onNavigate={setActivePage}
        onOpenAssignRide={() => setAssignModalOpen(true)}
        onOpenAddDriver={() => setDriverModalOpen(true)}
        onOpenAddVehicle={() => setVehicleModalOpen(true)}
      />
      <ToastContainer />
    </DashboardLayout>
  );
}
