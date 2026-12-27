import { Car, LocateFixed, Minus, Plus } from 'lucide-react';
import { useState } from 'react';
import { Avatar } from '../../components/ui/Avatar';
import { useTheme } from '../../context/ThemeContext';
import { LiveRide } from '../../types/ride';

interface LiveMapCardProps {
  rides: LiveRide[];
  selectedRide: LiveRide;
  onSelectRide: (ride: LiveRide) => void;
  className?: string;
}

export function LiveMapCard({
  rides,
  selectedRide,
  onSelectRide,
  className = '',
}: LiveMapCardProps) {
  const [zoom, setZoom] = useState(1);
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <div
      className={`glass-card relative min-h-[296px] overflow-hidden ${
        isDark ? 'border-white/[0.08] bg-[#0b1020]' : 'border-slate-200 bg-[#edf1fb]'
      } ${className}`}
    >
      {/* Interactive dark vector map layer */}
      <div
        className="absolute inset-0 transition-transform duration-300 ease-out"
        style={{ transform: `scale(${zoom})` }}
      >
        <svg
          className="h-full w-full"
          viewBox="0 0 640 360"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="mapGlow" cx="50%" cy="55%" r="55%">
              <stop offset="0%" stopColor={isDark ? '#1e2952' : '#dbe4fa'} stopOpacity={isDark ? 0.55 : 0.9} />
              <stop offset="100%" stopColor={isDark ? '#090d19' : '#eef2fb'} stopOpacity="1" />
            </radialGradient>
            <filter id="routeGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="4.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <rect width="640" height="360" fill="url(#mapGlow)" />

          {/* Urban blocks / subtle roads */}
          <g stroke={isDark ? 'rgba(148, 163, 184, 0.14)' : 'rgba(100, 116, 139, 0.22)'} strokeWidth="1.2" fill="none">
            <path d="M0 70 L640 120" />
            <path d="M0 175 L640 140" />
            <path d="M0 265 L640 230" />
            <path d="M85 0 L150 360" />
            <path d="M230 0 L205 360" />
            <path d="M365 0 L410 360" />
            <path d="M510 0 L470 360" />
            <path d="M60 40 L260 200 L540 90" />
            <path d="M120 330 L320 210 L610 305" />
            <path d="M0 115 L290 250 L460 35" />
            <path d="M180 20 L380 180 L640 200" />
          </g>

          {/* Major highways */}
          <g stroke="rgba(148, 163, 184, 0.24)" strokeWidth="2.8" fill="none">
            <path d="M0 215 Q190 190 360 155 T640 105" />
            <path d="M165 0 Q220 150 285 215 T445 360" />
          </g>

          {/* Minor city streets */}
          <g stroke="rgba(100, 116, 139, 0.1)" strokeWidth="0.9" fill="none">
            <path d="M40 0 L90 360" />
            <path d="M300 0 L345 360" />
            <path d="M450 0 L530 360" />
            <path d="M585 0 L555 360" />
            <path d="M0 30 L640 60" />
            <path d="M0 315 L640 285" />
          </g>

          {/* Active route glowing polyline */}
          <path
            d={`M ${selectedRide.mapX * 6.4} ${selectedRide.mapY * 3.6} Q 345 205 405 160 T 500 84`}
            fill="none"
            stroke="#7c5cff"
            strokeWidth="5"
            strokeLinecap="round"
            filter="url(#routeGlow)"
          />
          <path
            d={`M ${selectedRide.mapX * 6.4} ${selectedRide.mapY * 3.6} Q 345 205 405 160 T 500 84`}
            fill="none"
            stroke="#a78bfa"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="6 6"
          />

          {/* Destination pin */}
          <g transform="translate(500, 84)">
            <circle r="16" fill="rgba(124, 92, 255, 0.25)" />
            <path
              d="M0 -18 C-7 -18 -12 -13 -12 -6 C-12 3 0 12 0 12 C0 12 12 3 12 -6 C12 -13 7 -18 0 -18 Z"
              fill="#7c5cff"
              stroke="#e9d5ff"
              strokeWidth="1.5"
            />
            <circle cy="-6" r="4" fill="#ffffff" />
          </g>
        </svg>

        {/* Fleet vehicle pins */}
        {rides.map((ride) => {
          const isActive = ride.id === selectedRide.id;
          return (
            <button
              key={ride.id}
              type="button"
              onClick={() => onSelectRide(ride)}
              style={{ left: `${ride.mapX}%`, top: `${ride.mapY}%` }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ${
                isActive ? 'z-20' : 'z-10 opacity-85 hover:opacity-100'
              }`}
              title={`${ride.plateNumber} — ${ride.driverName}`}
            >
              {isActive ? (
                <div className="relative flex items-center justify-center">
                  <span className="animate-pulse-ring absolute h-12 w-12 rounded-full bg-violet-500/40" />
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-violet-300 bg-violet-600 text-white shadow-glow-purple">
                    <Car className="h-4 w-4" />
                  </span>
                </div>
              ) : (
                <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/20 bg-slate-100 text-slate-900 shadow-lg">
                  <Car className="h-3.5 w-3.5" />
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Live indicator badge */}
      <div className="absolute left-3.5 top-3.5 z-20 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-obsidian-950/85 px-3 py-1 backdrop-blur-md">
        <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-glow-green" />
        <span className="text-[11px] font-semibold text-emerald-400">Live</span>
      </div>

      {/* Floating active ride tooltip */}
      <div
        style={{
          left: `clamp(16px, ${selectedRide.mapX + 2}%, calc(100% - 196px))`,
          top: `clamp(48px, ${selectedRide.mapY - 26}%, calc(100% - 92px))`,
        }}
        className="absolute z-20 flex items-center gap-2.5 rounded-xl border border-white/15 bg-obsidian-900/90 px-3 py-2 shadow-2xl backdrop-blur-md transition-all duration-300"
      >
        <Avatar
          initials={selectedRide.driverInitials}
          gradient="from-violet-500 to-indigo-600"
          size="sm"
        />
        <div className="leading-tight">
          <div className="text-xs font-bold text-white">
            {selectedRide.plateNumber}
          </div>
          <div className="text-[10.5px] text-slate-300">
            {selectedRide.status === 'Pending'
              ? 'Awaiting pickup'
              : `On the way • ${selectedRide.eta}`}
          </div>
        </div>
      </div>

      {/* Zoom & locate controls */}
      <div className="absolute bottom-3.5 right-3.5 z-20 flex flex-col overflow-hidden rounded-xl border border-white/10 bg-obsidian-900/90 backdrop-blur-md">
        <button
          type="button"
          onClick={() => setZoom((z) => Math.min(1.5, Number((z + 0.15).toFixed(2))))}
          aria-label="Zoom in"
          className="flex h-8 w-8 items-center justify-center text-slate-300 transition-colors hover:bg-white/[0.08] hover:text-white"
        >
          <Plus className="h-3.5 w-3.5" />
        </button>
        <div className="h-px bg-white/10" />
        <button
          type="button"
          onClick={() => setZoom((z) => Math.max(1, Number((z - 0.15).toFixed(2))))}
          aria-label="Zoom out"
          className="flex h-8 w-8 items-center justify-center text-slate-300 transition-colors hover:bg-white/[0.08] hover:text-white"
        >
          <Minus className="h-3.5 w-3.5" />
        </button>
        <div className="h-px bg-white/10" />
        <button
          type="button"
          onClick={() => setZoom(1)}
          aria-label="Reset map view"
          className="flex h-8 w-8 items-center justify-center text-slate-300 transition-colors hover:bg-white/[0.08] hover:text-white"
        >
          <LocateFixed className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
