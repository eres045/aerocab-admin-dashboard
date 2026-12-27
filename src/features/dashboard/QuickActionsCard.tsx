import { BarChart3, Car, Navigation, UserPlus, Zap } from 'lucide-react';
import { CardHeader } from '../../components/ui/CardHeader';
import { NavPageId } from '../../types/navigation';

interface QuickActionsCardProps {
  onNavigate: (page: NavPageId) => void;
  onAssignRide: () => void;
  onAddDriver: () => void;
  onAddVehicle: () => void;
}

export function QuickActionsCard({
  onNavigate,
  onAssignRide,
  onAddDriver,
  onAddVehicle,
}: QuickActionsCardProps) {
  const actions = [
    {
      label: 'Assign Ride',
      icon: Navigation,
      onClick: onAssignRide,
    },
    {
      label: 'Add Driver',
      icon: UserPlus,
      onClick: onAddDriver,
    },
    {
      label: 'Add Vehicle',
      icon: Car,
      onClick: onAddVehicle,
    },
    {
      label: 'View Reports',
      icon: BarChart3,
      onClick: () => onNavigate('analytics'),
    },
  ];

  return (
    <div className="glass-card flex h-full flex-col p-5">
      <CardHeader
        title="Quick Actions"
        icon={
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-violet-500/15 text-violet-300">
            <Zap className="h-3.5 w-3.5" />
          </span>
        }
      />

      <div className="grid flex-1 grid-cols-2 gap-3">
        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <button
              key={action.label}
              type="button"
              onClick={action.onClick}
              className="group flex flex-col items-center justify-center gap-2 rounded-xl border border-subtle bg-white/[0.03] px-3 py-5 text-center transition-all hover:border-violet-500/40 hover:bg-violet-500/[0.1]"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/[0.05] text-slate-200 transition-colors group-hover:bg-violet-500/20 group-hover:text-violet-300">
                <Icon className="h-4 w-4" />
              </div>
              <span className="text-xs font-medium text-slate-200 group-hover:text-white">
                {action.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
