import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  ExternalLink,
  Sparkles,
  Layers,
  CheckCircle2,
  ArrowRight,
  Globe,
  Search,
} from 'lucide-react';
import type { PortfolioProject } from '../types';

export const PortfolioPage: React.FC = () => {
  const { portfolio, setCurrentPage } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeModalProject, setActiveModalProject] = useState<PortfolioProject | null>(null);

  const categories = ['All', ...Array.from(new Set(portfolio.map((p) => p.category)))];

  const filteredProjects = portfolio.filter((p) => {
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSearch =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.short_description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.tech_stack.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-bold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Curated Case Studies</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold text-white tracking-tight">
            ENGINEERED <span className="text-metallic-silver">PORTFOLIO</span> <br />
            <span className="text-metallic-gold">& DIGITAL SHOWCASE</span>
          </h1>

          <p className="text-zinc-400 text-sm md:text-base leading-relaxed">
            Discover a selection of web applications, AI portals, and bespoke digital platforms engineered by DIGIFIXX with uncompromising speed and visual craft.
          </p>

          {/* Search & Category Filter Controls */}
          <div className="pt-6 space-y-4">
            <div className="relative max-w-md mx-auto">
              <Search className="w-4 h-4 text-zinc-500 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search projects, client, or tech stack..."
                className="w-full pl-11 pr-4 py-2.5 rounded-full bg-white/[0.04] border border-white/10 text-white text-xs placeholder:text-zinc-500 focus:outline-none focus:border-amber-500/40"
              />
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2">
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
        </div>

        {/* Portfolio Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div className="p-16 text-center rounded-3xl glass-panel text-zinc-400 max-w-md mx-auto">
            No projects match the selected criteria.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((proj) => (
              <div
                key={proj.id}
                className="glass-panel glass-panel-hover rounded-3xl overflow-hidden flex flex-col justify-between group"
              >
                <div>
                  {/* Thumbnail Image */}
                  <div
                    onClick={() => setActiveModalProject(proj)}
                    className="relative aspect-[16/10] overflow-hidden bg-zinc-900 cursor-pointer"
                  >
                    <img
                      src={proj.preview_image_url}
                      alt={proj.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#07070a] via-transparent to-transparent opacity-80" />
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-[11px] font-semibold bg-black/60 backdrop-blur-md text-amber-300 border border-amber-500/30">
                      {proj.category}
                    </span>
                    {proj.is_featured && (
                      <span className="absolute top-4 right-4 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500 text-black uppercase tracking-wider">
                        Featured
                      </span>
                    )}
                  </div>

                  {/* Project Info */}
                  <div className="p-6 md:p-8 space-y-3">
                    <div className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">
                      Client: {proj.client_name}
                    </div>

                    <h3
                      onClick={() => setActiveModalProject(proj)}
                      className="text-xl font-heading font-bold text-white group-hover:text-amber-300 transition-colors cursor-pointer"
                    >
                      {proj.title}
                    </h3>

                    <p className="text-zinc-400 text-xs leading-relaxed line-clamp-3">
                      {proj.short_description}
                    </p>

                    {/* Deliverables snippet */}
                    {proj.deliverables && proj.deliverables.length > 0 && (
                      <div className="pt-2 space-y-1.5">
                        {proj.deliverables.slice(0, 2).map((d, dIdx) => (
                          <div key={dIdx} className="flex items-center gap-2 text-[11px] text-zinc-300">
                            <CheckCircle2 className="w-3 h-3 text-amber-400 shrink-0" />
                            <span>{d}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Card Footer: Tech tags + Visit CTA */}
                <div className="p-6 md:p-8 pt-0">
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {proj.tech_stack.slice(0, 4).map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded text-[10px] bg-white/[0.03] text-zinc-400 border border-white/[0.06]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setActiveModalProject(proj)}
                      className="py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-zinc-300 text-xs font-semibold uppercase tracking-wider transition-colors"
                    >
                      Case Study
                    </button>

                    {proj.live_url ? (
                      <a
                        href={proj.live_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <span>Visit Project</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <button
                        onClick={() => setCurrentPage('get-quote')}
                        className="py-2.5 rounded-xl bg-amber-500/20 text-amber-300 font-semibold text-xs uppercase tracking-wider"
                      >
                        Inquire
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Project Detail Modal */}
        {activeModalProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl animate-fade-in">
            <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#0d0e17] border border-amber-500/30 rounded-3xl p-6 md:p-10 space-y-6 shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <span className="text-xs font-semibold text-amber-400 uppercase tracking-widest">
                    {activeModalProject.category} • {activeModalProject.client_name}
                  </span>
                  <h2 className="text-2xl md:text-3xl font-heading font-bold text-white mt-1">
                    {activeModalProject.title}
                  </h2>
                </div>
                <button
                  onClick={() => setActiveModalProject(null)}
                  className="p-2 rounded-xl bg-white/[0.05] border border-white/10 text-zinc-400 hover:text-white"
                >
                  ✕
                </button>
              </div>

              {/* Preview Image */}
              <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-zinc-900">
                <img
                  src={activeModalProject.preview_image_url}
                  alt={activeModalProject.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Full Description */}
              <div className="space-y-4 text-sm text-zinc-300 leading-relaxed">
                <h4 className="text-xs font-bold uppercase tracking-widest text-metallic-gold">
                  Architecture & Scope:
                </h4>
                <p>{activeModalProject.full_description || activeModalProject.short_description}</p>

                {activeModalProject.deliverables && (
                  <div className="space-y-2 pt-2">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-metallic-gold">
                      Engineered Deliverables:
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {activeModalProject.deliverables.map((d, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-zinc-200">
                          <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                          <span>{d}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="pt-2">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-metallic-gold mb-2">
                    Technology Stack:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {activeModalProject.tech_stack.map((t, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 rounded-lg text-xs bg-white/[0.05] border border-white/10 text-zinc-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                {activeModalProject.live_url ? (
                  <a
                    href={activeModalProject.live_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 rounded-xl bg-amber-500 text-black font-bold text-xs uppercase tracking-wider flex items-center gap-2 hover:bg-amber-400 transition-colors"
                  >
                    <span>Visit Live Website</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                ) : (
                  <div className="text-xs text-zinc-500 italic">
                    Live demo link restricted by client NDA.
                  </div>
                )}

                <button
                  onClick={() => {
                    setActiveModalProject(null);
                    setCurrentPage('get-quote');
                  }}
                  className="px-6 py-3 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-white font-semibold text-xs uppercase tracking-wider flex items-center gap-2"
                >
                  <span>Build a Similar Project</span>
                  <ArrowRight className="w-4 h-4 text-amber-400" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
