import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { adminLogin } from '../../lib/api';
import { DashboardHub } from './DashboardHub';
import { GlobalSettingsHub } from './GlobalSettingsHub';
import { ServicesPortfolioHub } from './ServicesPortfolioHub';
import { BlogContentHub } from './BlogContentHub';
import { LeadsVisitorsHub } from './LeadsVisitorsHub';
import { BrandLogo } from '../../components/BrandLogo';
import {
  LayoutDashboard,
  Sliders,
  Layers,
  FileText,
  Users,
  Lock,
  LogOut,
  ExternalLink,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  AlertCircle,
} from 'lucide-react';

export const AdminPortal: React.FC = () => {
  const { token, setToken, setCurrentPage, showToast } = useApp();

  const [activeHub, setActiveHub] = useState<'dashboard' | 'settings' | 'services' | 'blog' | 'leads'>('dashboard');

  // Login Form state
  const [username, setUsername] = useState<string>('admin');
  const [password, setPassword] = useState<string>('');
  const [loginError, setLoginError] = useState<string | null>(null);
  const [authenticating, setAuthenticating] = useState<boolean>(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setAuthenticating(true);

    try {
      const res = await adminLogin(username, password);
      setToken(res.token);
      showToast('Admin authenticated successfully with database session!', 'success');
    } catch (err: any) {
      setLoginError(err.message || 'Invalid credentials.');
      showToast('Authentication failed', 'error');
    } finally {
      setAuthenticating(false);
    }
  };

  const handleLogout = () => {
    setToken(null);
    showToast('Logged out of Admin Portal', 'info');
  };

  // --- UN-AUTHENTICATED LOGIN SCREEN ---
  if (!token) {
    return (
      <div className="pt-32 pb-24 min-h-screen flex items-center justify-center px-4">
        <div className="w-full max-w-md space-y-6">
          <div className="text-center space-y-3">
            <BrandLogo variant="default" className="justify-center" />
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 text-amber-300 text-[11px] font-bold uppercase tracking-wider border border-amber-500/20">
              <Lock className="w-3 h-3" />
              <span>Administrative Authorization</span>
            </div>
            <h1 className="text-2xl font-heading font-bold text-white">
              DIGIFIXX Control Center
            </h1>
          </div>

          <div className="glass-panel p-8 rounded-3xl border-amber-500/30 shadow-2xl shadow-black/80 space-y-6">
            {loginError && (
              <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider">
                  Admin Email / Username
                </label>
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="admin@digifixx.com"
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-amber-500/40 font-mono"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider">
                  Password
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-amber-500/40"
                />
              </div>

              <button
                type="submit"
                disabled={authenticating}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-black font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl shadow-amber-500/25 hover:from-amber-400 hover:to-amber-500 transition-all disabled:opacity-50"
              >
                {authenticating ? (
                  <span>Authenticating...</span>
                ) : (
                  <>
                    <Lock className="w-4 h-4" />
                    <span>Enter 5 Core Admin Hubs</span>
                  </>
                )}
              </button>
            </form>

            <div className="pt-2 text-center">
              <button
                onClick={() => setCurrentPage('home')}
                className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors"
              >
                ← Return to Public Website
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // --- AUTHENTICATED 5-HUB CONTROL PANEL ---
  const hubs = [
    { id: 'dashboard', label: '1. Dashboard Hub', icon: LayoutDashboard },
    { id: 'settings', label: '2. Global Settings Hub', icon: Sliders },
    { id: 'services', label: '3. Services & Portfolio', icon: Layers },
    { id: 'blog', label: '4. Blog & Content', icon: FileText },
    { id: 'leads', label: '5. Leads & Visitors', icon: Users },
  ];

  return (
    <div className="pt-28 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Top Hub Navigation Bar */}
        <div className="p-4 rounded-3xl bg-[#090a12] border border-white/10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <BrandLogo variant="compact" />
            <div className="hidden sm:block h-6 w-[1px] bg-white/10" />
            <span className="hidden sm:inline-block text-xs font-bold text-metallic-gold uppercase tracking-wider">
              Control Hub Portal
            </span>
          </div>

          {/* 5 Hub Navigation Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 bg-black/50 p-1 rounded-2xl border border-white/[0.06]">
            {hubs.map((h) => {
              const Icon = h.icon;
              const isActive = activeHub === h.id;
              return (
                <button
                  key={h.id}
                  onClick={() => setActiveHub(h.id as any)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
                    isActive
                      ? 'bg-amber-500 text-black shadow-md shadow-amber-500/20 font-bold'
                      : 'text-zinc-400 hover:text-white hover:bg-white/[0.04]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{h.label}</span>
                </button>
              );
            })}
          </div>

          {/* Right Action Icons: View Public Site + Logout */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage('home')}
              className="px-3 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-zinc-300 text-xs font-semibold flex items-center gap-1.5 transition-colors border border-white/10"
              title="Preview Live Site"
            >
              <span>Public Site</span>
              <ExternalLink className="w-3 h-3" />
            </button>

            <button
              onClick={handleLogout}
              className="p-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 transition-colors"
              title="Log Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Dynamic Hub Body */}
        <div>
          {activeHub === 'dashboard' && (
            <DashboardHub onNavigateHub={(hub) => setActiveHub(hub)} />
          )}
          {activeHub === 'settings' && <GlobalSettingsHub />}
          {activeHub === 'services' && <ServicesPortfolioHub />}
          {activeHub === 'blog' && <BlogContentHub />}
          {activeHub === 'leads' && <LeadsVisitorsHub />}
        </div>
      </div>
    </div>
  );
};
