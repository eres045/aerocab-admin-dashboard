import { PageHeader } from '../../components/ui/PageHeader';
import { PeakHoursChart } from './PeakHoursChart';
import { RidesTrendChart } from './RidesTrendChart';
import { VehicleMixChart } from './VehicleMixChart';

export function AnalyticsPage() {
  return (
    <div>
      <PageHeader
        title="Analytics"
        subtitle="Platform performance, peak demand windows, and fleet category breakdown."
      />
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <RidesTrendChart />
        </div>
        <div className="lg:col-span-5">
          <VehicleMixChart />
        </div>
        <div className="lg:col-span-12">
          <PeakHoursChart />
        </div>
      </div>
    </div>
  );
}
