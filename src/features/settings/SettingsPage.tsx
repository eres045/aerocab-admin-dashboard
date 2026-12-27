import { PageHeader } from '../../components/ui/PageHeader';
import { FareSettingsCard } from './FareSettingsCard';
import { GeneralSettingsCard } from './GeneralSettingsCard';
import { NotificationSettingsCard } from './NotificationSettingsCard';
import { VehicleFareCard } from './VehicleFareCard';

export function SettingsPage() {
  return (
    <div>
      <PageHeader
        title="Settings"
        subtitle="Configure platform preferences, per-vehicle fares, and alert triggers."
      />
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <GeneralSettingsCard />
        <NotificationSettingsCard />
        <div className="lg:col-span-2">
          <VehicleFareCard />
        </div>
        <div className="lg:col-span-2">
          <FareSettingsCard />
        </div>
      </div>
    </div>
  );
}
