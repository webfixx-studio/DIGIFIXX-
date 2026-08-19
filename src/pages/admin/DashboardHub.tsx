import React, { useEffect, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { fetchDashboardStats, fetchSupabaseStatus } from '../../lib/api';
import type { DashboardStats } from '../../types';
import {
  Layers,
  Briefcase,
  FileText,
  Users,
  Eye,
  Activity,
  Plus,
  ArrowUpRight,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Sparkles,
  TrendingUp,
  Server,
  Database,
  ExternalLink,
  RefreshCw,
  Cpu,
} from 'lucide-react';

interface DashboardHubProps {
  onNavigateHub: (hub: 'settings' | 'services' | 'blog' | 'leads') => void;
}

export const DashboardHub: React.FC<DashboardHubProps> = ({ onNavigateHub }) => {
  const { token, leads, quoteRequests, services, portfolio, blogPosts, settings, setCurrentPage, showToast } = useApp();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [supabaseInfo, setSupabaseInfo] = useState<{
    connected: boolean;
    project_ref: string;
    url: string;
    key_preview: string;
    message: string;
  } | null>(null);
  const [testingSupabase, setTestingSupabase] = useState<boolean>(false);

  const loadData = async () => {
    if (!token) return;
    try {
      setLoading(true);
      const [data, supaData] = await Promise.all([
        fetchDashboardStats(token).catch(() => null),
        fetchSupabaseStatus(token).catch(() => null),
      ]);
      if (data) setStats(data);
      if (supaData) setSupabaseInfo(supaData);
    } catch (err) {
      console.error('Failed to load dashboard stats', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [token]);

  const handleTestSupabase = async () => {
    if (!token) return;
    setTestingSupabase(true);
    try {
      const res = await fetchSupabaseStatus(token);
      setSupabaseInfo(res);
      showToast(res.message, res.connected ? 'success' : 'info');
    } catch (err: any) {
      showToast(err.message || 'Supabase test probe failed', 'error');
    } finally {
      setTestingSupabase(false);
    }
  };

  const kpis = [
    {
      title: 'Active Services',
      count: stats?.totalServices ?? services.length,
      icon: Layers,
      color: 'text-amber-400',
      action: () => onNavigateHub('services'),
      btnText: 'Manage Services',
    },
    {
      title: 'Portfolio Projects',
      count: stats?.totalProjects ?? portfolio.length,
      icon: Briefcase,
      color: 'text-blue-400',
      action: () => onNavigateHub('services'),
      btnText: 'Manage Portfolio',
    },
    {
      title: 'Published Articles',
      count: stats?.totalArticles ?? blogPosts.length,
      icon: FileText,
      color: 'text-emerald-400',
      action: () => onNavigateHub('blog'),
      btnText: 'Write Article',
    },
    {
      title: 'Total Client Leads',
      count: stats?.totalLeads ?? leads.length,
      icon: Users,
      color: 'text-purple-400',
      action: () => onNavigateHub('leads'),
      btnText: 'Review Leads',
    },
    {
      title: 'Quote Specifications',
      count: stats?.totalQuotes ?? quoteRequests.length,
      icon: Sparkles,
      color: 'text-amber-300',
      action: () => onNavigateHub('leads'),
      btnText: 'View Quotes',
    },
    {
      title: 'Visitor Telemetry',
      count: stats?.totalVisitors ?? 0,
      icon: Eye,
      color: 'text-cyan-400',
      action: () => onNavigateHub('leads'),
      btnText: 'View Logs',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Top Banner: Brand Overview & Database Sync Status */}
      <div className="p-6 md:p-8 rounded-3xl bg-gradient-to-r from-amber-950/30 via-[#0e0f1a] to-[#0a0a10] border border-amber-500/20 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/10 text-amber-300 border border-amber-500/20 uppercase tracking-wider">
              Central Command
            </span>
            <span className="text-xs text-zinc-400">
              Operating Entity: <strong className="text-white">{settings?.parent_company_name || 'GLOBALFIXX GROUP'}</strong>
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-white">
            DIGIFIXX Operational Dashboard
          </h2>

          <p className="text-xs text-zinc-400 max-w-xl">
            Live management portal for services, portfolio case studies, engineering blog posts, incoming client quotes, and real-time database settings.
          </p>
        </div>

        {/* Database & Infrastructure Engine Status */}
        <div className="p-4 rounded-2xl bg-black/50 border border-white/10 space-y-2.5 min-w-[260px]">
          <div className="flex items-center justify-between text-xs">
            <span className="text-zinc-400 flex items-center gap-1.5">
              <Database className="w-3.5 h-3.5 text-amber-400" />
              <span>Primary Database:</span>
            </span>
            <span className="text-emerald-400 font-mono font-semibold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              ONLINE (Active Sync)
            </span>
          </div>

          <div className="flex items-center justify-between text-xs">
            <span className="text-zinc-400 flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-amber-400" />
              <span>Supabase Ref ID:</span>
            </span>
            <span className="text-amber-300 font-mono text-[11px] font-bold">
              {supabaseInfo?.project_ref || 'bouevuvgfjyxvkjjxmbg'}
            </span>
          </div>

          <div className="flex items-center justify-between text-xs border-t border-white/[0.06] pt-2">
            <span className="text-zinc-400">Jurisdiction:</span>
            <span className="text-amber-300 font-medium">Uttar Pradesh, IN</span>
          </div>
        </div>
      </div>

      {/* Supabase Cloud Connection Live Status Card */}
      <div className="p-5 rounded-2xl bg-[#090b14] border border-amber-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center shrink-0">
            <Database className="w-5 h-5 text-emerald-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                Supabase Cloud Database Integration
              </h4>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                Connected
              </span>
            </div>
            <p className="text-xs text-zinc-400 font-mono pt-0.5">
              {supabaseInfo?.url || 'https://bouevuvgfjyxvkjjxmbg.supabase.co'} • Key: {supabaseInfo?.key_preview || 'sb_publishable_ed_...'}
            </p>
          </div>
        </div>

        <button
          onClick={handleTestSupabase}
          disabled={testingSupabase}
          className="px-4 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-zinc-200 text-xs font-semibold flex items-center gap-2 transition-colors border border-white/10 shrink-0"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${testingSupabase ? 'animate-spin' : ''}`} />
          <span>Test Cloud Probe</span>
        </button>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {kpis.map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <div
              key={idx}
              className="glass-panel p-5 rounded-2xl flex flex-col justify-between hover:border-amber-500/40 transition-all group"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-zinc-400 uppercase tracking-wider">
                    {kpi.title}
                  </span>
                  <Icon className={`w-4 h-4 ${kpi.color}`} />
                </div>
                <div className="text-2xl sm:text-3xl font-display font-extrabold text-white">
                  {loading ? '...' : kpi.count}
                </div>
              </div>

              <button
                onClick={kpi.action}
                className="mt-4 pt-3 border-t border-white/[0.06] text-[11px] font-semibold text-amber-400 hover:text-amber-300 flex items-center justify-between transition-colors"
              >
                <span>{kpi.btnText}</span>
                <ArrowUpRight className="w-3 h-3" />
              </button>
            </div>
          );
        })}
      </div>

      {/* Action Shortcuts & Recent Intake Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Quick Management Actions */}
        <div className="lg:col-span-4 space-y-4">
          <h3 className="text-base font-heading font-bold text-white flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Admin Quick Actions</span>
          </h3>

          <div className="space-y-2.5">
            <button
              onClick={() => onNavigateHub('settings')}
              className="w-full p-4 rounded-2xl bg-white/[0.02] hover:bg-white/[0.06] border border-white/10 flex items-center justify-between text-left transition-all group"
            >
              <div>
                <div className="text-xs font-bold text-white group-hover:text-amber-300">
                  Update Brand Logo & Identity
                </div>
                <div className="text-[11px] text-zinc-400">
                  Modify logo SVG/URL, brand tagline, or parent company link.
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-amber-300" />
            </button>

            <button
              onClick={() => onNavigateHub('services')}
              className="w-full p-4 rounded-2xl bg-white/[0.02] hover:bg-white/[0.06] border border-white/10 flex items-center justify-between text-left transition-all group"
            >
              <div>
                <div className="text-xs font-bold text-white group-hover:text-amber-300">
                  Add or Edit Capabilities
                </div>
                <div className="text-[11px] text-zinc-400">
                  Update deliverables, tech stack tags, and delivery timelines.
                </div>
              </div>
              <Plus className="w-4 h-4 text-zinc-400 group-hover:text-amber-300" />
            </button>

            <button
              onClick={() => onNavigateHub('services')}
              className="w-full p-4 rounded-2xl bg-white/[0.02] hover:bg-white/[0.06] border border-white/10 flex items-center justify-between text-left transition-all group"
            >
              <div>
                <div className="text-xs font-bold text-white group-hover:text-amber-300">
                  Publish New Case Study
                </div>
                <div className="text-[11px] text-zinc-400">
                  Add client project with live website link and preview images.
                </div>
              </div>
              <Plus className="w-4 h-4 text-zinc-400 group-hover:text-amber-300" />
            </button>

            <button
              onClick={() => onNavigateHub('blog')}
              className="w-full p-4 rounded-2xl bg-white/[0.02] hover:bg-white/[0.06] border border-white/10 flex items-center justify-between text-left transition-all group"
            >
              <div>
                <div className="text-xs font-bold text-white group-hover:text-amber-300">
                  Write Engineering Article
                </div>
                <div className="text-[11px] text-zinc-400">
                  Publish markdown content to the public engineering journal.
                </div>
              </div>
              <Plus className="w-4 h-4 text-zinc-400 group-hover:text-amber-300" />
            </button>
          </div>
        </div>

        {/* Right Column: Recent Client Leads & Quotes Snapshot */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-heading font-bold text-white flex items-center gap-2">
              <Users className="w-4 h-4 text-amber-400" />
              <span>Recent Client Inquiries & Specifications</span>
            </h3>
            <button
              onClick={() => onNavigateHub('leads')}
              className="text-xs font-semibold text-amber-400 hover:text-amber-300 transition-colors"
            >
              View All in Hub 5 →
            </button>
          </div>

          <div className="glass-panel rounded-2xl overflow-hidden border border-white/10">
            {leads.length === 0 && quoteRequests.length === 0 ? (
              <div className="p-8 text-center text-xs text-zinc-500">
                No inquiries recorded yet. Test the contact form or quote estimator on the public site!
              </div>
            ) : (
              <div className="divide-y divide-white/[0.06]">
                {/* Quote requests */}
                {quoteRequests.slice(0, 3).map((q) => (
                  <div key={q.id} className="p-4 flex items-center justify-between text-xs hover:bg-white/[0.02]">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/10 text-amber-300 border border-amber-500/20">
                          QUOTE ESTIMATE
                        </span>
                        <strong className="text-white">{q.name}</strong>
                        {q.company && <span className="text-zinc-400">({q.company})</span>}
                      </div>
                      <div className="text-zinc-400">
                        {q.project_type} • Budget: <span className="text-zinc-200">{q.budget_tier}</span>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="text-[11px] text-zinc-500 font-mono">
                        {new Date(q.created_at).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                ))}

                {/* Standard Leads */}
                {leads.slice(0, 3).map((l) => (
                  <div key={l.id} className="p-4 flex items-center justify-between text-xs hover:bg-white/[0.02]">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-500/10 text-blue-300 border border-blue-500/20">
                          DIRECT LEAD
                        </span>
                        <strong className="text-white">{l.name}</strong>
                        <span className="text-zinc-400">&lt;{l.email}&gt;</span>
                      </div>
                      <div className="text-zinc-400 line-clamp-1">{l.message}</div>
                    </div>

                    <div className="text-right">
                      <span className="text-[11px] text-zinc-500 font-mono">
                        {new Date(l.created_at).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
