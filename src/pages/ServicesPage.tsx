import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Code2,
  Palette,
  CloudLightning,
  Layers,
  CheckCircle2,
  ArrowRight,
  Clock,
  Zap,
  Cpu,
  Sparkles,
} from 'lucide-react';

export const ServicesPage: React.FC = () => {
  const { services, setCurrentPage } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', ...Array.from(new Set(services.map((s) => s.category)))];

  const filteredServices =
    selectedCategory === 'All'
      ? services
      : services.filter((s) => s.category === selectedCategory);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Palette':
        return Palette;
      case 'CloudLightning':
        return CloudLightning;
      case 'Layers':
        return Layers;
      default:
        return Code2;
    }
  };

  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-bold uppercase tracking-widest">
            <Zap className="w-3.5 h-3.5" />
            <span>Digital Engineering & Architecture</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold text-white tracking-tight">
            ENGINEERING <span className="text-metallic-silver">SERVICES</span> <br />
            <span className="text-metallic-gold">& DESIGN SYSTEMS</span>
          </h1>

          <p className="text-zinc-400 text-sm md:text-base leading-relaxed">
            From bespoke full-stack applications to cinematic UI/UX design systems and managed zero-latency cloud infrastructure, explore how DIGIFIXX executes high-stakes digital solutions.
          </p>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-6">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all ${
                  selectedCategory === cat
                    ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/20'
                    : 'bg-white/[0.04] text-zinc-400 border border-white/10 hover:text-white hover:bg-white/[0.08]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Services List Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredServices.map((srv) => {
            const Icon = getIcon(srv.icon);
            return (
              <div
                key={srv.id}
                className="glass-panel glass-panel-hover p-8 md:p-10 rounded-3xl flex flex-col justify-between group relative overflow-hidden"
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 group-hover:scale-110 transition-transform">
                      <Icon className="w-7 h-7" />
                    </div>
                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white/[0.04] text-zinc-400 border border-white/10 uppercase tracking-wider">
                      {srv.category}
                    </span>
                  </div>

                  <h3 className="text-2xl font-heading font-bold text-white group-hover:text-amber-300 transition-colors">
                    {srv.title}
                  </h3>

                  <p className="text-zinc-400 text-sm leading-relaxed">
                    {srv.full_description || srv.short_description}
                  </p>

                  {/* Features List */}
                  <div className="space-y-2.5 pt-2">
                    <div className="text-xs font-bold text-metallic-gold uppercase tracking-wider">
                      Key Deliverables & Specifications:
                    </div>
                    {srv.features.map((f, i) => (
                      <div key={i} className="flex items-center gap-2.5 text-xs text-zinc-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack */}
                  <div className="pt-2">
                    <div className="text-[11px] font-semibold text-zinc-500 uppercase tracking-wider mb-2">
                      Core Technology Stack:
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {srv.tech_stack.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2.5 py-1 rounded-md text-[10px] font-medium bg-white/[0.04] text-zinc-300 border border-white/[0.06]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer with Delivery Timeline & Quote Action */}
                <div className="pt-8 mt-6 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-xs text-zinc-400">
                    <Clock className="w-3.5 h-3.5 text-amber-400" />
                    <span>Estimated Delivery: {srv.delivery_time || '2 - 4 Weeks'}</span>
                  </div>

                  <button
                    onClick={() => setCurrentPage('get-quote')}
                    className="px-5 py-2.5 rounded-xl bg-amber-500 text-black font-bold text-xs uppercase tracking-wider flex items-center gap-2 hover:bg-amber-400 transition-colors shadow-md shadow-amber-500/20"
                  >
                    <span>Request Proposal</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Cloud Infrastructure Callout */}
        <div className="mt-20 p-8 md:p-12 rounded-3xl glass-panel border-amber-500/20 text-center max-w-4xl mx-auto space-y-4">
          <div className="w-12 h-12 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mx-auto">
            <CloudLightning className="w-6 h-6" />
          </div>
          <h3 className="text-2xl font-display font-bold text-white">
            Need Turnkey Cloud Hosting & Server Infrastructure?
          </h3>
          <p className="text-zinc-400 text-sm max-w-xl mx-auto leading-relaxed">
            All DIGIFIXX platforms can be delivered with pre-configured cloud hosting, SSL certificates, CI/CD automated pipelines, and global CDN delivery without requiring you to manage servers.
          </p>
          <button
            onClick={() => setCurrentPage('cloud-hosting')}
            className="px-6 py-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-white font-semibold text-xs uppercase tracking-wider transition-colors inline-flex items-center gap-2"
          >
            <span>Explore Cloud Infrastructure Details</span>
            <ArrowRight className="w-4 h-4 text-amber-400" />
          </button>
        </div>
      </div>
    </div>
  );
};
