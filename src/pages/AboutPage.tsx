import React from 'react';
import { useApp } from '../context/AppContext';
import { BrandLogo } from '../components/BrandLogo';
import {
  Sparkles,
  ShieldCheck,
  Globe2,
  Zap,
  Cpu,
  Layers,
  ArrowRight,
  MapPin,
  Building,
} from 'lucide-react';

export const AboutPage: React.FC = () => {
  const { settings, setCurrentPage } = useApp();
  const parentName = settings?.parent_company_name || 'GLOBALFIXX GROUP';

  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Official Logo */}
        <div className="text-center max-w-3xl mx-auto space-y-5 mb-20">
          <div className="flex justify-center">
            <BrandLogo variant="hero" showText={false} />
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-bold uppercase tracking-widest">
            <Building className="w-3.5 h-3.5" />
            <span>A {parentName} Company</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold text-white tracking-tight">
            ABOUT <span className="text-metallic-silver">DIGIFIXX</span> <br />
            <span className="text-metallic-gold">DIGITAL • DESIGN • TECHNOLOGY</span>
          </h1>

          <p className="text-zinc-400 text-sm md:text-base leading-relaxed">
            DIGIFIXX is an elite digital technology agency engineered to elevate modern enterprises with cinematic UI/UX, bespoke full-stack systems, and resilient cloud architectures.
          </p>
        </div>

        {/* Narrative Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-24">
          <div className="lg:col-span-6 space-y-6">
            <div className="text-xs font-bold text-metallic-gold uppercase tracking-widest">
              Brand Origin & Vision
            </div>

            <h2 className="text-3xl font-heading font-bold text-white leading-tight">
              Where Engineering Precision <br />
              <span className="text-metallic-silver">Meets High-Art Digital Craft</span>
            </h2>

            <p className="text-zinc-400 text-sm leading-relaxed">
              Operating under the parent entity <strong className="text-zinc-200">{parentName}</strong>, DIGIFIXX was founded to solve a pervasive industry defect: web applications that look generic or collapse under real-world traffic.
            </p>

            <p className="text-zinc-400 text-sm leading-relaxed">
              Based in <strong>Uttar Pradesh, India</strong> and engineered for a worldwide clientele, we fuse mathematical typography scales, sub-50ms edge rendering, and bespoke 3D design systems into one cohesive digital experience.
            </p>

            <div className="flex items-center gap-4 pt-2">
              <div className="flex items-center gap-2 text-xs text-zinc-300">
                <MapPin className="w-4 h-4 text-amber-400" />
                <span>Operating Hub: Uttar Pradesh, India</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-zinc-300">
                <Globe2 className="w-4 h-4 text-amber-400" />
                <span>Global Client Delivery</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="glass-panel p-8 md:p-12 rounded-3xl border-amber-500/20 space-y-6">
              <h3 className="text-xl font-heading font-bold text-white">
                The DIGIFIXX Architectural Standard
              </h3>

              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06] space-y-1">
                  <div className="text-xs font-bold text-amber-400 uppercase">1. Zero Generic Templates</div>
                  <div className="text-xs text-zinc-400 leading-relaxed">
                    Every design system and UI layout is architected from scratch around the client's distinct brand identity.
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06] space-y-1">
                  <div className="text-xs font-bold text-amber-400 uppercase">2. Sub-Second Performance SLA</div>
                  <div className="text-xs text-zinc-400 leading-relaxed">
                    We optimize Core Web Vitals to guarantee LCP &lt; 1.0s and zero cumulative layout shift across all devices.
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06] space-y-1">
                  <div className="text-xs font-bold text-amber-400 uppercase">3. Real Database Persistence</div>
                  <div className="text-xs text-zinc-400 leading-relaxed">
                    Zero reliance on ephemeral browser storage. Everything is synchronized with production PostgreSQL/Supabase databases.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Global Fixx Group Relationship Card */}
        <div className="p-8 md:p-14 rounded-3xl bg-gradient-to-r from-[#0d0e17] via-[#121320] to-[#0d0e17] border border-white/10 mb-20">
          <div className="max-w-3xl space-y-4">
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-300 border border-amber-500/20 uppercase tracking-wider">
              Parent Entity Heritage
            </span>

            <h3 className="text-2xl md:text-3xl font-heading font-bold text-white">
              The Power of {parentName}
            </h3>

            <p className="text-zinc-400 text-sm leading-relaxed">
              DIGIFIXX operates as the dedicated digital development, creative design, and technology branch of {parentName}. This synergy enables us to combine agility with institutional stability.
            </p>

            {settings?.parent_company_url && (
              <div className="pt-2">
                <a
                  href={settings.parent_company_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-bold text-amber-400 hover:text-amber-300 uppercase tracking-wider"
                >
                  <span>Explore {parentName} Corporate Portal</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            )}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center space-y-6 max-w-xl mx-auto">
          <h3 className="text-2xl md:text-3xl font-display font-bold text-white">
            Let's Engineer Your Next Digital Milestone
          </h3>
          <button
            onClick={() => setCurrentPage('get-quote')}
            className="px-8 py-4 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-black font-bold text-xs uppercase tracking-wider shadow-xl shadow-amber-500/20 hover:scale-105 transition-all"
          >
            Start Project Consultation
          </button>
        </div>
      </div>
    </div>
  );
};
