import { Eye, EyeOff, Lock, Mail, Moon, Sun } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useToast } from '../../context/ToastContext';

export function LoginPage() {
  const { login } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { showToast } = useToast();
  const isDark = theme === 'dark';

  const [email, setEmail] = useState('admin@aerocab.app');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@')) {
      setError('Enter a valid email address.');
      return;
    }
    if (password.length < 4) {
      setError('Enter a password (min 4 characters for preview).');
      return;
    }
    setError('');
    login(email);
    showToast('Signed in to AeroCab Admin Panel');
  };

  const handlePreviewEnter = () => {
    login('admin@aerocab.app');
    showToast('Entered dashboard preview', 'info');
  };

  return (
    <div className="hero-ambient-bg flex min-h-screen w-full items-center justify-center p-4">
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        className="fixed right-5 top-5 flex h-10 w-10 items-center justify-center rounded-xl border border-subtle bg-obsidian-800/90 text-slate-300 shadow-lg transition-colors hover:border-violet-500/40 hover:text-white"
      >
        {isDark ? (
          <Sun className="h-4 w-4 text-amber-400" />
        ) : (
          <Moon className="h-4 w-4 text-violet-600" />
        )}
      </button>

      <div className="glass-card w-full max-w-md p-7 sm:p-8">
        <div className="mb-6 text-center">
          <img
            src="/images/aerocab-logo.png"
            alt="AeroCab"
            className="mx-auto mb-4 h-12 w-auto object-contain"
          />
          <h1 className="text-xl font-bold tracking-tight text-white">
            Admin Panel Sign In
          </h1>
          <p className="mt-1 text-xs text-slate-400">
            Manage live dispatch, bookings, drivers, and platform settings.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Email Address
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@aerocab.app"
                className="h-11 w-full rounded-xl border border-subtle bg-obsidian-900 pl-10 pr-3 text-sm text-white outline-none transition-colors focus:border-violet-500/60"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Password
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="h-11 w-full rounded-xl border border-subtle bg-obsidian-900 pl-10 pr-10 text-sm text-white outline-none transition-colors focus:border-violet-500/60"
              />
              <button
                type="button"
                onClick={() => setShowPassword((p) => !p)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs">
            <label className="flex cursor-pointer items-center gap-2 text-slate-400">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="h-3.5 w-3.5 rounded accent-violet-500"
              />
              Remember me
            </label>
            <span className="text-violet-300">Preview mode auth</span>
          </div>

          {error && (
            <p className="rounded-lg border border-rose-500/25 bg-rose-500/15 px-3 py-2 text-xs text-rose-400">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="h-11 w-full rounded-xl bg-gradient-to-r from-[#5b45f8] to-[#7c5cff] text-sm font-semibold text-white shadow-glow-purple transition-opacity hover:opacity-95"
          >
            Sign In
          </button>
        </form>

        <div className="mt-4 border-t border-subtle pt-4">
          <button
            type="button"
            onClick={handlePreviewEnter}
            className="h-10 w-full rounded-xl border border-subtle bg-white/[0.04] text-xs font-semibold text-slate-200 transition-colors hover:border-violet-500/40 hover:text-white"
          >
            Continue to Dashboard (Frontend Preview)
          </button>
        </div>
      </div>
    </div>
  );
}
