import { AlertTriangle, LocateFixed, MapPin, Minus, Plus } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { LiveRide } from '../../types/ride';
import { loadGoogleMaps } from '../../utils/googleMapsLoader';
import { DARK_MAP_STYLES, LIGHT_MAP_STYLES } from './LiveMapStyles';

interface LiveMapCardProps {
  rides: LiveRide[];
  selectedRide: LiveRide | null;
  onSelectRide?: (ride: LiveRide) => void;
  className?: string;
}

const DEFAULT_CENTER = { lat: 12.9719, lng: 77.6101 };
const DEFAULT_ZOOM = 15;

export function LiveMapCard({
  rides,
  selectedRide,
  onSelectRide,
  className = '',
}: LiveMapCardProps) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const apiKey = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined)?.trim();

  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<google.maps.Map | null>(null);
  const markersRef = useRef<google.maps.Marker[]>([]);

  const [status, setStatus] = useState<'loading' | 'ready' | 'missing' | 'error'>(
    apiKey ? 'loading' : 'missing'
  );
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (!apiKey) {
      setStatus('missing');
      return;
    }

    let cancelled = false;
    window.gm_authFailure = () => {
      if (!cancelled) {
        setErrorMsg(
          'Google Maps rejected the API key. Enable Maps JavaScript API & add this domain to key restrictions.'
        );
        setStatus('error');
      }
    };

    loadGoogleMaps(apiKey)
      .then((g) => {
        if (cancelled || !containerRef.current) return;
        const map = new g.maps.Map(containerRef.current, {
          center: DEFAULT_CENTER,
          zoom: DEFAULT_ZOOM,
          maxZoom: 20,
          minZoom: 5,
          disableDefaultUI: true,
          gestureHandling: 'greedy',
          clickableIcons: false,
          styles: isDark ? DARK_MAP_STYLES : LIGHT_MAP_STYLES,
          backgroundColor: isDark ? '#0b1020' : '#f1f4fb',
        });
        mapRef.current = map;
        setStatus('ready');
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setErrorMsg(err instanceof Error ? err.message : 'Unable to load Google Maps.');
          setStatus('error');
        }
      });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [apiKey]);

  // Update map theme when Light/Dark mode toggles
  useEffect(() => {
    if (mapRef.current) {
      mapRef.current.setOptions({
        styles: isDark ? DARK_MAP_STYLES : LIGHT_MAP_STYLES,
        backgroundColor: isDark ? '#0b1020' : '#f1f4fb',
      });
    }
  }, [isDark]);

  // Render live ride markers whenever real ride data arrives
  useEffect(() => {
    if (status !== 'ready' || !mapRef.current || !window.google?.maps) return;
    markersRef.current.forEach((m) => m.setMap(null));
    markersRef.current = [];

    rides.forEach((ride) => {
      if (typeof ride.lat !== 'number' || typeof ride.lng !== 'number') return;
      const isSelected = selectedRide?.id === ride.id;
      const marker = new window.google!.maps.Marker({
        map: mapRef.current!,
        position: { lat: ride.lat, lng: ride.lng },
        title: `${ride.plateNumber} — ${ride.driverName}`,
        icon: {
          path: window.google!.maps.SymbolPath.CIRCLE,
          scale: isSelected ? 10 : 7,
          fillColor: isSelected ? '#7c5cff' : '#10b981',
          fillOpacity: 1,
          strokeColor: '#ffffff',
          strokeWeight: 2,
        },
      });
      if (onSelectRide) {
        marker.addListener('click', () => onSelectRide(ride));
      }
      markersRef.current.push(marker);
    });
  }, [rides, selectedRide, status, onSelectRide]);

  const handleZoom = (delta: number) => {
    if (!mapRef.current) return;
    const current = mapRef.current.getZoom() ?? DEFAULT_ZOOM;
    mapRef.current.setZoom(Math.min(20, Math.max(5, current + delta)));
  };

  const handleReset = () => {
    if (!mapRef.current) return;
    mapRef.current.panTo(DEFAULT_CENTER);
    mapRef.current.setZoom(DEFAULT_ZOOM);
  };

  return (
    <div
      className={`glass-card relative min-h-[296px] overflow-hidden ${className}`}
    >
      <div ref={containerRef} className="h-full min-h-[296px] w-full" />

      {/* Live indicator badge */}
      <div className="pointer-events-none absolute left-3.5 top-3.5 z-20 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-obsidian-950/85 px-3 py-1 backdrop-blur-md">
        <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-glow-green" />
        <span className="text-[11px] font-semibold text-emerald-400">
          {rides.length > 0 ? `Live (${rides.length})` : 'Live Map'}
        </span>
      </div>

      {/* Fallback overlays */}
      {status === 'missing' && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-obsidian-900/95 p-6 text-center">
          <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300">
            <MapPin className="h-5 w-5" />
          </div>
          <p className="text-sm font-semibold text-white">
            Google Maps API Key Not Configured
          </p>
          <p className="mt-1 max-w-xs text-xs text-slate-400">
            Set <code className="text-violet-300">VITE_GOOGLE_MAPS_API_KEY</code> in{' '}
            <code className="text-violet-300">.env.local</code> to load the live map.
          </p>
        </div>
      )}

      {status === 'error' && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-obsidian-900/95 p-6 text-center">
          <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400">
            <AlertTriangle className="h-5 w-5" />
          </div>
          <p className="text-sm font-semibold text-white">
            Map Key Authorization Error
          </p>
          <p className="mt-1 max-w-sm text-xs text-slate-400">{errorMsg}</p>
        </div>
      )}

      {status === 'ready' && rides.length === 0 && (
        <div className="pointer-events-none absolute bottom-7 left-3.5 z-20 rounded-xl border border-subtle bg-obsidian-900/90 px-3 py-1.5 text-[11px] font-medium text-slate-300 shadow-lg backdrop-blur-md">
          No active vehicles reporting GPS yet
        </div>
      )}

      {/* Zoom & reset controls */}
      {status === 'ready' && (
        <div className="absolute bottom-3.5 right-3.5 z-20 flex flex-col overflow-hidden rounded-xl border border-white/10 bg-obsidian-900/90 shadow-lg backdrop-blur-md">
          <button
            type="button"
            onClick={() => handleZoom(1)}
            aria-label="Zoom in"
            className="flex h-8 w-8 items-center justify-center text-slate-300 transition-colors hover:bg-white/[0.08] hover:text-white"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
          <div className="h-px bg-white/10" />
          <button
            type="button"
            onClick={() => handleZoom(-1)}
            aria-label="Zoom out"
            className="flex h-8 w-8 items-center justify-center text-slate-300 transition-colors hover:bg-white/[0.08] hover:text-white"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          <div className="h-px bg-white/10" />
          <button
            type="button"
            onClick={handleReset}
            aria-label="Center map"
            className="flex h-8 w-8 items-center justify-center text-slate-300 transition-colors hover:bg-white/[0.08] hover:text-white"
          >
            <LocateFixed className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
