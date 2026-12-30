import {
  CarFront,
  Eye,
  EyeOff,
  Headset,
  Loader2,
  Lock,
  Mail,
  Moon,
  ShieldCheck,
  Sun,
  Truck,
} from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useToast } from '../../context/ToastContext';

type RoleOption = 'Admin' | 'Driver' | 'Dispatcher' | 'Fleet';

const ROLES: { id: RoleOption; label: string; icon: typeof ShieldCheck }[] = [
  { id: 'Admin', label: 'ADMIN', icon: ShieldCheck },
  { id: 'Driver', label: 'DRIVER', icon: CarFront },
  { id: 'Dispatcher', label: 'DISPATCHER', icon: Headset },
  { id: 'Fleet', label: 'FLEET', icon: Truck },
];

export function LoginPage() {
  const { login } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { showToast } = useToast();
  const isDark = theme === 'dark';

  const [selectedRole, setSelectedRole] = useState<RoleOption>('Admin');
  const [email, setEmail] = useState('admin@aerocab.app');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [roleNotice, setRoleNotice] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSelectRole = (role: RoleOption) => {
    setSelectedRole(role);
    setError('');
    if (role === 'Admin') {
      setEmail('admin@aerocab.app');
      setRoleNotice('');
    } else if (role === 'Driver') {
      setRoleNotice('Drivers sign in via OTP inside the AeroRider mobile app.');
    } else {
      setRoleNotice(`${role} role login can be enabled once multi-role accounts are configured.`);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@')) {
      setError('Enter a valid email address.');
      return;
    }
    if (!password) {
      setError('Enter your password.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      showToast('Signed in to AeroCab Admin Panel');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to sign in');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={`relative flex min-h-screen w-full items-center justify-center p-4 transition-colors ${
        isDark
          ? 'bg-gradient-to-br from-[#0B0E14] via-[#11151F] to-[#0B0E14]'
          : 'bg-gradient-to-br from-[#EAECEF] via-[#F5F6F8] to-[#DFE3E9]'
      }`}
    >
      {/* Theme toggle */}
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        className={`fixed right-5 top-5 flex h-10 w-10 items-center justify-center rounded-xl border shadow-sm transition-colors ${
          isDark
            ? 'border-white/10 bg-[#181C26] text-slate-300 hover:text-white'
            : 'border-slate-200 bg-white text-slate-600 hover:text-[#141920]'
        }`}
      >
        {isDark ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
      </button>

      {/* Main Centered Login Card */}
      <div
        className={`w-full max-w-[440px] rounded-2xl border p-8 shadow-[0_20px_60px_rgba(15,23,42,0.08)] sm:p-9 ${
          isDark
            ? 'border-white/10 bg-[#141821] text-white'
            : 'border-slate-200/80 bg-white text-[#141920]'
        }`}
      >
        {/* Header / Brand */}
        <div className="mb-7 text-center">
          <img
            src="/images/aerocab-logo.png"
            alt="AeroCab"
            className="mx-auto mb-4 h-10 w-auto object-contain"
          />
          <h1 className="text-[22px] font-bold tracking-[-0.02em]">
            Welcome to AeroCab.
          </h1>
          <p className={`mt-1 text-[13px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Please sign in with your account information
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email field with hairline icon divider */}
          <div>
            <label
              htmlFor="admin-email"
              className={`mb-1.5 block text-xs font-semibold ${
                isDark ? 'text-slate-300' : 'text-slate-700'
              }`}
            >
              Email
            </label>
            <div
              className={`flex h-11 items-center rounded-xl border transition-colors ${
                isDark
                  ? 'border-white/10 bg-[#0D1017] focus-within:border-white/40'
                  : 'border-slate-200 bg-[#F4F5F7] focus-within:border-[#141920] focus-within:bg-white'
              }`}
            >
              <div
                className={`flex h-6 w-11 shrink-0 items-center justify-center border-r ${
                  isDark ? 'border-white/10 text-slate-400' : 'border-slate-300 text-slate-500'
                }`}
              >
                <Mail className="h-4 w-4" />
              </div>
              <input
                id="admin-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter Email"
                className="h-full w-full bg-transparent px-3 text-sm font-medium outline-none placeholder:text-slate-400"
              />
            </div>
          </div>

          {/* Password field with hairline icon divider + eye toggle */}
          <div>
            <label
              htmlFor="admin-password"
              className={`mb-1.5 block text-xs font-semibold ${
                isDark ? 'text-slate-300' : 'text-slate-700'
              }`}
            >
              Password
            </label>
            <div
              className={`flex h-11 items-center rounded-xl border transition-colors ${
                isDark
                  ? 'border-white/10 bg-[#0D1017] focus-within:border-white/40'
                  : 'border-slate-200 bg-[#F4F5F7] focus-within:border-[#141920] focus-within:bg-white'
              }`}
            >
              <div
                className={`flex h-6 w-11 shrink-0 items-center justify-center border-r ${
                  isDark ? 'border-white/10 text-slate-400' : 'border-slate-300 text-slate-500'
                }`}
              >
                <Lock className="h-4 w-4" />
              </div>
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter Password"
                className="h-full w-full bg-transparent px-3 text-sm font-medium outline-none placeholder:text-slate-400"
              />
              <button
                type="button"
                onClick={() => setShowPassword((p) => !p)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="px-3 text-slate-400 transition-colors hover:text-slate-600"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {/* Remember me + Forgot password */}
          <div className="flex items-center justify-between pt-0.5 text-xs">
            <label className="inline-flex cursor-pointer items-center gap-2 font-medium text-slate-500">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 accent-[#141920]"
              />
              Remember Me
            </label>
            <button
              type="button"
              onClick={() => showToast('Contact your system admin to reset ADMIN_PASSWORD on Render.')}
              className={`font-semibold transition-colors hover:underline ${
                isDark ? 'text-slate-300' : 'text-slate-600'
              }`}
            >
              Lost Your Password?
            </button>
          </div>

          {error && (
            <p className="rounded-xl border border-rose-500/25 bg-rose-500/10 px-3 py-2 text-xs font-medium text-rose-500">
              {error}
            </p>
          )}

          {/* Solid dark Login button */}
          <button
            type="submit"
            disabled={loading}
            className={`inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl text-sm font-semibold transition-all active:scale-[0.99] disabled:opacity-60 ${
              isDark
                ? 'bg-white text-[#141920] hover:bg-slate-100'
                : 'bg-[#141920] text-white hover:bg-black'
            }`}
          >
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            {loading ? 'Signing in...' : 'Login'}
          </button>
        </form>

        {/* Role selector grid (matches TaxiRide layout) */}
        <div className={`my-6 h-px w-full ${isDark ? 'bg-white/10' : 'bg-slate-200'}`} />

        <div className="grid grid-cols-4 gap-2">
          {ROLES.map(({ id, label, icon: Icon }) => {
            const active = selectedRole === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleSelectRole(id)}
                className={`flex flex-col items-center justify-center gap-1.5 rounded-xl border px-1 py-2.5 text-[10px] font-bold tracking-wide transition-all ${
                  active
                    ? isDark
                      ? 'border-white bg-white/10 text-white'
                      : 'border-[#141920] bg-[#141920]/5 text-[#141920]'
                    : isDark
                      ? 'border-white/10 bg-transparent text-slate-400 hover:border-white/25 hover:text-white'
                      : 'border-slate-200 bg-white text-slate-500 hover:border-slate-400 hover:text-[#141920]'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        {roleNotice && (
          <p
            className={`mt-3 rounded-xl px-3 py-2 text-center text-[11px] font-medium ${
              isDark ? 'bg-white/5 text-slate-300' : 'bg-slate-100 text-slate-600'
            }`}
          >
            {roleNotice}
          </p>
        )}
      </div>

      {/* Bottom-right version badge */}
      <span
        className={`fixed bottom-4 right-5 rounded-md border px-2 py-0.5 text-[11px] font-semibold ${
          isDark
            ? 'border-white/10 bg-[#141821] text-slate-400'
            : 'border-slate-300 bg-white text-slate-500'
        }`}
      >
        v1.5.0
      </span>
    </div>
  );
}
