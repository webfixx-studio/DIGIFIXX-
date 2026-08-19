import React from 'react';
import { useApp } from '../context/AppContext';
import {
  CloudLightning,
  Shield,
  Zap,
  Globe,
  Database,
  Server,
  Lock,
  ArrowRight,
  CheckCircle2,
  Cpu,
  RefreshCw,
} from 'lucide-react';

export const CloudHostingPage: React.FC = () => {
  const { setCurrentPage } = useApp();

  const infrastructurePillars = [
    {
      title: 'Global Edge CDN Delivery',
      desc: 'Static assets, pre-rendered pages, and dynamic caching distributed across 300+ global edge locations for sub-50ms international load times.',
      icon: Globe,
      metrics: '< 50ms Worldwide',
    },
    {
      title: 'Automated SSL & Encryption',
      desc: 'Automated TLS 1.3 certificate generation, continuous renewal, HSTS security headers, and edge-level DDoS protection.',
      icon: Lock,
      metrics: 'A+ SSL Rating',
    },
    {
      title: 'Scalable Container Deployments',
      desc: 'Micro-services and backend APIs run in isolated Docker containers with automated horizontal auto-scaling during traffic spikes.',
      icon: Server,
      metrics: 'Auto-Scaling',
    },
    {
      title: 'Managed PostgreSQL Databases',
      desc: 'High-availability relational databases (via Supabase / PostgreSQL) featuring automated daily backups and zero-downtime schema migrations.',
      icon: Database,
      metrics: 'Continuous Backup',
    },
  ];

  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-bold uppercase tracking-widest">
            <CloudLightning className="w-3.5 h-3.5" />
            <span>Turnkey Infrastructure & Server Architecture</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold text-white tracking-tight">
            CLOUD HOSTING <span className="text-metallic-silver">& SERVER</span> <br />
            <span className="text-metallic-gold">DEPLOYMENT ARCHITECTURE</span>
          </h1>

          <p className="text-zinc-400 text-sm md:text-base leading-relaxed">
            At DIGIFIXX, we bridge the gap between software engineering and cloud operations. Your website is delivered fully configured with enterprise-grade cloud hosting so you never have to navigate complex server management alone.
          </p>
        </div>

        {/* Why Turnkey Cloud Hosting Matters */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center mb-20">
          <div className="space-y-6">
            <h2 className="text-3xl font-heading font-bold text-white leading-tight">
              One Unified Partner for <br />
              <span className="text-metallic-gold">Code, Design & Cloud Infrastructure</span>
            </h2>

            <p className="text-zinc-400 text-sm leading-relaxed">
              Traditional agencies deliver code and leave you to figure out domain DNS, server provisioning, database backups, and SSL certificates. DIGIFIXX provides complete end-to-end delivery: we build the website and deploy it to a dedicated, high-availability cloud architecture.
            </p>

            <div className="space-y-3">
              {[
                'Zero technical server configuration required on your side',
                'Pre-configured CI/CD pipelines for instant code updates',
                'Transparent partnerships with Tier-1 cloud providers',
                'Enterprise-grade security policies and database replication',
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-sm text-zinc-300">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <button
                onClick={() => setCurrentPage('get-quote')}
                className="px-8 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-colors shadow-lg shadow-amber-500/20"
              >
                <span>Request Project + Cloud Setup</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Infrastructure Metrics Stack Card */}
          <div className="glass-panel p-8 md:p-10 rounded-3xl border-amber-500/30 space-y-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <Cpu className="w-5 h-5 text-amber-400" />
                <span className="font-heading font-bold text-white text-base">
                  DIGIFIXX Cloud Orchestration Stack
                </span>
              </div>
              <span className="text-xs font-mono text-emerald-400">99.99% SLA</span>
            </div>

            <div className="space-y-3 font-mono text-xs">
              <div className="p-3.5 rounded-xl bg-black/40 border border-white/[0.05] flex items-center justify-between">
                <span className="text-zinc-400">Edge Caching Layer</span>
                <span className="text-amber-400 font-semibold">Cloudflare Enterprise Edge</span>
              </div>

              <div className="p-3.5 rounded-xl bg-black/40 border border-white/[0.05] flex items-center justify-between">
                <span className="text-zinc-400">Compute / API Engine</span>
                <span className="text-amber-400 font-semibold">Google Cloud Run / Node.js</span>
              </div>

              <div className="p-3.5 rounded-xl bg-black/40 border border-white/[0.05] flex items-center justify-between">
                <span className="text-zinc-400">Database Engine</span>
                <span className="text-amber-400 font-semibold">Supabase PostgreSQL (ACID)</span>
              </div>

              <div className="p-3.5 rounded-xl bg-black/40 border border-white/[0.05] flex items-center justify-between">
                <span className="text-zinc-400">Storage / CDN Assets</span>
                <span className="text-amber-400 font-semibold">Global Object Storage Bucket</span>
              </div>

              <div className="p-3.5 rounded-xl bg-black/40 border border-white/[0.05] flex items-center justify-between">
                <span className="text-zinc-400">Disaster Recovery</span>
                <span className="text-emerald-400 font-semibold">Automated Multi-AZ Snapshot</span>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {infrastructurePillars.map((p, idx) => {
            const Icon = p.icon;
            return (
              <div key={idx} className="glass-panel p-6 rounded-2xl space-y-4">
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                  <Icon className="w-6 h-6" />
                </div>
                <div className="text-xs font-mono font-bold text-amber-400 uppercase">
                  {p.metrics}
                </div>
                <h3 className="text-lg font-heading font-bold text-white">{p.title}</h3>
                <p className="text-zinc-400 text-xs leading-relaxed">{p.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Transparent Third-Party Infrastructure Disclosure Notice */}
        <div className="p-6 md:p-8 rounded-2xl bg-white/[0.02] border border-white/[0.08] text-xs text-zinc-400 leading-relaxed max-w-4xl mx-auto space-y-2">
          <div className="flex items-center gap-2 font-bold text-white uppercase tracking-wider">
            <Shield className="w-4 h-4 text-amber-400" />
            <span>Transparent Infrastructure Disclosure</span>
          </div>
          <p>
            DIGIFIXX does not own or operate physical on-premise data center hardware. All cloud hosting, virtual machine compute, object storage, and edge CDN nodes are engineered, provisioned, and managed through certified Tier-1 third-party cloud infrastructure providers (such as Google Cloud Platform, Amazon Web Services, Cloudflare, Supabase, and Vercel). Full technical and liability terms are detailed in our Terms & Conditions.
          </p>
        </div>
      </div>
    </div>
  );
};
