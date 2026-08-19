import React from 'react';
import { useApp } from '../context/AppContext';
import { BrandLogo } from '../components/BrandLogo';
import {
  Sparkles,
  ArrowRight,
  Code2,
  Palette,
  CloudLightning,
  Layers,
  CheckCircle2,
  ExternalLink,
  Shield,
  Zap,
  Globe,
  Cpu,
  ArrowUpRight,
} from 'lucide-react';

export const HomePage: React.FC = () => {
  const { services, portfolio, blogPosts, settings, setCurrentPage } = useApp();

  const featuredServices = services.slice(0, 4);
  const featuredProjects = portfolio.filter((p) => p.is_featured).slice(0, 3);
  const featuredPosts = blogPosts.slice(0, 2);

  return (
    <div className="relative min-h-screen">
      {/* 1. CINEMATIC HERO SECTION */}
      <section className="relative pt-36 pb-24 md:pt-44 md:pb-36 overflow-hidden">
        {/* Subtle Ambient Light Radiations */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] md:w-[900px] h-[400px] bg-gradient-to-b from-amber-500/10 via-amber-600/5 to-transparent rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute top-1/3 left-10 w-72 h-72 bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          {/* Official 3D Logo Showcase */}
          <div className="flex flex-col items-center justify-center mb-8 animate-fade-in">
            <div className="p-3 md:p-4 rounded-3xl bg-black/40 border border-amber-500/20 backdrop-blur-xl shadow-2xl shadow-amber-500/10 hover:border-amber-500/40 transition-all duration-500 group">
              <BrandLogo variant="hero" showText={false} />
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.04] border border-amber-500/30 backdrop-blur-md mt-6">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
              <span className="text-xs font-semibold tracking-widest text-metallic-gold uppercase">
                {settings?.parent_company_name || 'GLOBALFIXX GROUP'} • DIGITAL AGENCY
              </span>
            </div>
          </div>

          {/* Main Cinematic Title */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-black tracking-tight text-white leading-[1.08] max-w-5xl mx-auto">
            ARCHITECTING <br />
            <span className="text-metallic-silver">DIGITAL SUPREMACY</span> <br />
            <span className="text-metallic-gold text-3xl sm:text-5xl md:text-6xl lg:text-7xl block mt-2 font-heading font-extrabold tracking-normal">
              & HIGH-FREQUENCY WEB SYSTEMS
            </span>
          </h1>

          {/* Subtitle / Value Proposition */}
          <p className="mt-8 text-base sm:text-lg md:text-xl text-zinc-400 font-normal max-w-2xl mx-auto leading-relaxed">
            DIGIFIXX transforms high-growth brands with cinematic UI/UX design, bespoke full-stack web applications, and turnkey zero-latency cloud infrastructure.
          </p>

          {/* Hero CTAs */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => setCurrentPage('get-quote')}
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600 text-black font-bold text-sm uppercase tracking-wider flex items-center gap-3 shadow-2xl shadow-amber-500/30 hover:shadow-amber-500/50 hover:scale-[1.02] transition-all duration-300"
            >
              <Sparkles className="w-4 h-4 text-black" />
              <span>Launch Your Project</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => setCurrentPage('portfolio')}
              className="px-8 py-4 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-white font-semibold text-sm uppercase tracking-wider flex items-center gap-2 transition-all duration-300 backdrop-blur-md"
            >
              <span>Explore Portfolio</span>
              <ArrowUpRight className="w-4 h-4 text-zinc-400" />
            </button>
          </div>

          {/* Live Key Metrics Row */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06] backdrop-blur-md text-left">
              <div className="text-2xl md:text-3xl font-display font-extrabold text-metallic-gold">
                &lt; 50ms
              </div>
              <div className="text-xs text-zinc-400 font-medium uppercase tracking-wider mt-1">
                Edge Render Latency
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06] backdrop-blur-md text-left">
              <div className="text-2xl md:text-3xl font-display font-extrabold text-metallic-silver">
                99.99%
              </div>
              <div className="text-xs text-zinc-400 font-medium uppercase tracking-wider mt-1">
                Cloud High-Availability
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06] backdrop-blur-md text-left">
              <div className="text-2xl md:text-3xl font-display font-extrabold text-metallic-gold">
                100%
              </div>
              <div className="text-xs text-zinc-400 font-medium uppercase tracking-wider mt-1">
                Database-Backed Dynamic
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06] backdrop-blur-md text-left">
              <div className="text-2xl md:text-3xl font-display font-extrabold text-metallic-silver">
                Global
              </div>
              <div className="text-xs text-zinc-400 font-medium uppercase tracking-wider mt-1">
                Client Reach & CDN
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CORE CAPABILITIES BENTO GRID */}
      <section className="py-24 relative z-10 border-t border-white/[0.06] bg-[#090a10]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-metallic-gold uppercase tracking-widest mb-2">
                <Zap className="w-3.5 h-3.5" />
                <span>Full-Spectrum Capabilities</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-display font-bold text-white tracking-tight">
                ENGINEERED FOR SPEED, <br />
                <span className="text-metallic-silver">CRAFTED FOR DISTINCTION</span>
              </h2>
            </div>

            <button
              onClick={() => setCurrentPage('services')}
              className="inline-flex items-center gap-2 text-sm font-bold text-amber-400 hover:text-amber-300 uppercase tracking-wider transition-colors"
            >
              <span>View All Services</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredServices.map((service, index) => {
              const icons = [Code2, Palette, CloudLightning, Layers];
              const Icon = icons[index % icons.length];

              return (
                <div
                  key={service.id}
                  className="glass-panel glass-panel-hover p-8 md:p-10 rounded-3xl relative overflow-hidden group flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 group-hover:scale-110 transition-transform">
                        <Icon className="w-7 h-7" />
                      </div>
                      <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white/[0.04] text-zinc-400 border border-white/10 uppercase tracking-wider">
                        {service.category}
                      </span>
                    </div>

                    <h3 className="text-2xl font-heading font-bold text-white group-hover:text-amber-300 transition-colors">
                      {service.title}
                    </h3>

                    <p className="text-zinc-400 text-sm leading-relaxed">
                      {service.short_description}
                    </p>

                    {/* Features list */}
                    <div className="pt-2 space-y-2">
                      {service.features.slice(0, 3).map((feat, i) => (
                        <div key={i} className="flex items-center gap-2.5 text-xs text-zinc-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-8 mt-6 border-t border-white/[0.06] flex items-center justify-between">
                    <div className="flex flex-wrap gap-1.5">
                      {service.tech_stack.slice(0, 4).map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2.5 py-1 rounded-md text-[10px] font-medium bg-white/[0.03] text-zinc-400 border border-white/[0.05]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <button
                      onClick={() => setCurrentPage('get-quote')}
                      className="p-2.5 rounded-xl bg-white/[0.04] hover:bg-amber-500 hover:text-black text-amber-400 border border-white/10 transition-all"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. FEATURED PORTFOLIO SHOWCASE */}
      <section className="py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-metallic-gold uppercase tracking-widest mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Engineered Case Studies</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-display font-bold text-white tracking-tight">
                SELECTED CLIENT <br />
                <span className="text-metallic-silver">DIGITAL MASTERPIECES</span>
              </h2>
            </div>

            <button
              onClick={() => setCurrentPage('portfolio')}
              className="inline-flex items-center gap-2 text-sm font-bold text-amber-400 hover:text-amber-300 uppercase tracking-wider transition-colors"
            >
              <span>Explore Complete Portfolio</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {featuredProjects.map((proj) => (
              <div
                key={proj.id}
                className="glass-panel glass-panel-hover rounded-3xl overflow-hidden flex flex-col justify-between group"
              >
                <div>
                  {/* Preview Image */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-zinc-900">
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
                  </div>

                  {/* Project Info */}
                  <div className="p-6 md:p-8 space-y-3">
                    <div className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">
                      Client: {proj.client_name}
                    </div>
                    <h3 className="text-xl font-heading font-bold text-white group-hover:text-amber-300 transition-colors">
                      {proj.title}
                    </h3>
                    <p className="text-zinc-400 text-xs leading-relaxed line-clamp-3">
                      {proj.short_description}
                    </p>
                  </div>
                </div>

                {/* Footer Link */}
                <div className="p-6 md:p-8 pt-0">
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {proj.tech_stack.slice(0, 3).map((t, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded text-[10px] bg-white/[0.03] text-zinc-400 border border-white/[0.06]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {proj.live_url ? (
                    <a
                      href={proj.live_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3 rounded-xl bg-white/[0.04] hover:bg-amber-500 hover:text-black border border-white/10 text-white font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all group/btn"
                    >
                      <span>Visit Project</span>
                      <ExternalLink className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5" />
                    </a>
                  ) : (
                    <button
                      onClick={() => setCurrentPage('get-quote')}
                      className="w-full py-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-zinc-300 font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2"
                    >
                      <span>Request Case Study</span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. TURNKEY CLOUD INFRASTRUCTURE SPOTLIGHT */}
      <section className="py-24 relative z-10 border-t border-white/[0.06] bg-gradient-to-b from-[#090a12] to-[#07070a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-panel p-8 md:p-14 rounded-3xl border-amber-500/20 relative overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-300 text-xs font-semibold uppercase tracking-wider border border-amber-500/20">
                  <CloudLightning className="w-3.5 h-3.5" />
                  <span>Turnkey Cloud Architecture</span>
                </div>

                <h2 className="text-3xl md:text-4xl font-display font-bold text-white leading-tight">
                  YOUR WEBSITE DELIVERED WITH <br />
                  <span className="text-metallic-gold">ENTERPRISE CLOUD HOSTING</span>
                </h2>

                <p className="text-zinc-400 text-sm leading-relaxed">
                  When you partner with DIGIFIXX, you don’t just receive an aesthetic frontend. We configure, provision, and maintain production-ready cloud environments, automated SSL, global CDN edge caching, and scalable container hosting seamlessly through Tier-1 global infrastructure providers.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/10 flex items-center justify-center text-amber-400 shrink-0">
                      <Shield className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white">Automated SSL & Security</div>
                      <div className="text-[11px] text-zinc-400">Zero-maintenance SSL renewals and DDoS edge shielding.</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/10 flex items-center justify-center text-amber-400 shrink-0">
                      <Globe className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white">Global Edge Routing</div>
                      <div className="text-[11px] text-zinc-400">Sub-second assets caching across 300+ worldwide edge nodes.</div>
                    </div>
                  </div>
                </div>

                <div className="pt-4 flex items-center gap-4">
                  <button
                    onClick={() => setCurrentPage('cloud-hosting')}
                    className="px-6 py-3 rounded-xl bg-amber-500 text-black font-bold text-xs uppercase tracking-wider hover:bg-amber-400 transition-colors"
                  >
                    Learn About Our Cloud Stack
                  </button>
                  <span className="text-[11px] text-zinc-500 italic">
                    Transparent third-party infrastructure partnerships.
                  </span>
                </div>
              </div>

              {/* Interactive Architecture Visualization Card */}
              <div className="lg:col-span-5">
                <div className="p-6 rounded-2xl bg-[#0e0f18] border border-white/10 space-y-4 shadow-2xl">
                  <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span className="text-xs font-mono text-emerald-300">SYSTEM HEALTH: OPTIMAL</span>
                    </div>
                    <span className="text-[10px] font-mono text-zinc-500">DIGIFIXX CLOUD MESH</span>
                  </div>

                  <div className="space-y-2.5 font-mono text-xs">
                    <div className="p-3 rounded-lg bg-black/40 border border-white/[0.04] flex items-center justify-between">
                      <span className="text-zinc-400">Edge CDN Routing</span>
                      <span className="text-amber-400 font-semibold">Active (Global)</span>
                    </div>
                    <div className="p-3 rounded-lg bg-black/40 border border-white/[0.04] flex items-center justify-between">
                      <span className="text-zinc-400">Database Layer</span>
                      <span className="text-amber-400 font-semibold">PostgreSQL (Multi-AZ)</span>
                    </div>
                    <div className="p-3 rounded-lg bg-black/40 border border-white/[0.04] flex items-center justify-between">
                      <span className="text-zinc-400">API Latency</span>
                      <span className="text-emerald-400 font-semibold">28ms</span>
                    </div>
                    <div className="p-3 rounded-lg bg-black/40 border border-white/[0.04] flex items-center justify-between">
                      <span className="text-zinc-400">Backup Retention</span>
                      <span className="text-zinc-300">Continuous 30-Day</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. TECH INSIGHTS & BLOG PREVIEW */}
      {featuredPosts.length > 0 && (
        <section className="py-24 relative z-10 border-t border-white/[0.06]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold text-metallic-gold uppercase tracking-widest mb-2">
                  <Cpu className="w-3.5 h-3.5" />
                  <span>Technical Thought Leadership</span>
                </div>
                <h2 className="text-3xl md:text-5xl font-display font-bold text-white tracking-tight">
                  DIGIFIXX <span className="text-metallic-silver">ENGINEERING JOURNAL</span>
                </h2>
              </div>

              <button
                onClick={() => setCurrentPage('blog')}
                className="inline-flex items-center gap-2 text-sm font-bold text-amber-400 hover:text-amber-300 uppercase tracking-wider transition-colors"
              >
                <span>Read All Insights</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {featuredPosts.map((post) => (
                <div
                  key={post.id}
                  onClick={() => setCurrentPage('blog-detail', post.slug)}
                  className="glass-panel glass-panel-hover p-6 md:p-8 rounded-3xl cursor-pointer group flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-zinc-900">
                      <img
                        src={post.cover_image_url}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                    </div>

                    <div className="flex items-center gap-3 text-xs text-zinc-400">
                      <span className="px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/20 font-semibold">
                        {post.category}
                      </span>
                      <span>•</span>
                      <span>{post.read_time}</span>
                    </div>

                    <h3 className="text-xl font-heading font-bold text-white group-hover:text-amber-300 transition-colors">
                      {post.title}
                    </h3>

                    <p className="text-zinc-400 text-xs leading-relaxed line-clamp-2">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="pt-6 mt-4 border-t border-white/[0.06] flex items-center justify-between text-xs font-semibold text-amber-400">
                    <span>Read Full Article</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. BOTTOM INTERACTIVE PROJECT ESTIMATE BANNER */}
      <section className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative p-10 md:p-16 rounded-3xl bg-gradient-to-r from-amber-950/40 via-[#0e0f18] to-amber-950/40 border border-amber-500/30 overflow-hidden text-center">
            <div className="max-w-3xl mx-auto space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 text-amber-300 text-xs font-bold uppercase tracking-widest">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Start Your Digital Transformation</span>
              </div>

              <h2 className="text-3xl md:text-5xl font-display font-black text-white leading-tight">
                {settings?.cta_headline || 'READY TO BUILD SOMETHING EXTRAORDINARY?'}
              </h2>

              <p className="text-zinc-300 text-sm md:text-base leading-relaxed">
                {settings?.cta_subtext || 'Get an instant project quote with customized budget tiers, architecture specifications, and delivery timelines.'}
              </p>

              <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
                <button
                  onClick={() => setCurrentPage('get-quote')}
                  className="px-8 py-4 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600 text-black font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-xl shadow-amber-500/25 hover:scale-105 transition-transform"
                >
                  <span>Launch Quote Estimator</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => setCurrentPage('contact')}
                  className="px-8 py-4 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-white font-semibold text-xs uppercase tracking-wider transition-colors"
                >
                  <span>Contact Our Team</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
