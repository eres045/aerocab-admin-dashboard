import { useState } from 'react';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { AnalyticsPage } from './features/analytics/AnalyticsPage';
import { BookingsPage } from './features/bookings/BookingsPage';
import { DashboardPage } from './features/dashboard/DashboardPage';
import { AssignRideModal } from './features/dispatch/AssignRideModal';
import { LiveDispatchPage } from './features/dispatch/LiveDispatchPage';
import { AddDriverModal } from './features/drivers/AddDriverModal';
import { DriversPage } from './features/drivers/DriversPage';
import { PaymentsPage } from './features/payments/PaymentsPage';
import { SettingsPage } from './features/settings/SettingsPage';
import { UsersPage } from './features/users/UsersPage';
import { AddVehicleModal } from './features/vehicles/AddVehicleModal';
import { VehiclesPage } from './features/vehicles/VehiclesPage';
import { NavPageId } from './types/navigation';

export default function App() {
  const [activePage, setActivePage] = useState<NavPageId>('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [assignModalOpen, setAssignModalOpen] = useState(false);
  const [driverModalOpen, setDriverModalOpen] = useState(false);
  const [vehicleModalOpen, setVehicleModalOpen] = useState(false);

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
    </DashboardLayout>
  );
}
