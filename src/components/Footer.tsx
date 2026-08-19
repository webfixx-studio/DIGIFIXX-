import React from 'react';
import { useApp } from '../context/AppContext';
import { BrandLogo } from './BrandLogo';
import {
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  ArrowUpRight,
  ShieldCheck,
  Instagram,
  Youtube,
  Facebook,
  Twitter,
  Linkedin,
  Github,
} from 'lucide-react';

export const Footer: React.FC = () => {
  const { settings, services, setCurrentPage } = useApp();

  const currentYear = new Date().getFullYear();
  const parentUrl = settings?.parent_company_url?.trim();
  const parentName = settings?.parent_company_name || 'GLOBALFIXX GROUP';

  const socialLinks = [
    { name: 'Instagram', url: settings?.social_links?.instagram, icon: Instagram },
    { name: 'YouTube', url: settings?.social_links?.youtube, icon: Youtube },
    { name: 'Facebook', url: settings?.social_links?.facebook, icon: Facebook },
    { name: 'X (Twitter)', url: settings?.social_links?.twitter_x, icon: Twitter },
    { name: 'LinkedIn', url: settings?.social_links?.linkedin, icon: Linkedin },
    { name: 'GitHub', url: settings?.social_links?.github, icon: Github },
  ].filter((s) => Boolean(s.url && s.url.length > 0));

  return (
    <footer className="relative bg-[#050508] border-t border-white/[0.08] pt-16 pb-12 overflow-hidden z-10">
      {/* Ambient background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-36 bg-amber-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Parent Entity Banner (Subtle & Elegant) */}
        <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06] mb-12">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_8px_#f59e0b]" />
            <span className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">
              Parent Entity:
            </span>
            <span className="text-sm font-bold text-metallic-silver tracking-wide">
              {parentName}
            </span>
            <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-amber-500/10 text-amber-300 border border-amber-500/20">
              A {parentName} Company
            </span>
          </div>

          {parentUrl ? (
            <a
              href={parentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400 hover:text-amber-300 transition-colors"
            >
              <span>Visit {parentName}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          ) : (
            <span className="text-xs text-zinc-500 italic">
              Digital Division of {parentName}
            </span>
          )}
        </div>

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-white/[0.06]">
          {/* Col 1 & 2: Brand Narrative & Contact */}
          <div className="lg:col-span-2 space-y-5">
            <BrandLogo variant="default" onClick={() => setCurrentPage('home')} />
            <p className="text-zinc-400 text-sm leading-relaxed max-w-md">
              DIGIFIXX is an elite digital technology and web development brand operating under{' '}
              <strong className="text-zinc-200">{parentName}</strong>. We engineer high-performance web platforms, bespoke design systems, and turnkey cloud infrastructure for forward-thinking global businesses.
            </p>

            <div className="space-y-2.5 pt-2">
              <div className="flex items-center gap-3 text-xs text-zinc-300">
                <Mail className="w-4 h-4 text-amber-400/80 shrink-0" />
                <a
                  href={`mailto:${settings?.contact_email || 'contact@digifixx.com'}`}
                  className="hover:text-amber-300 transition-colors"
                >
                  {settings?.contact_email || 'contact@digifixx.com'}
                </a>
              </div>

              {settings?.contact_phone && (
                <div className="flex items-center gap-3 text-xs text-zinc-300">
                  <Phone className="w-4 h-4 text-amber-400/80 shrink-0" />
                  <a
                    href={`tel:${settings.contact_phone}`}
                    className="hover:text-amber-300 transition-colors"
                  >
                    {settings.contact_phone}
                  </a>
                </div>
              )}

              {/* Direct WhatsApp Contact in Footer */}
              <div className="flex items-center gap-3 text-xs text-emerald-400">
                <span className="w-4 h-4 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-[10px] font-bold shrink-0">W</span>
                <a
                  href={`https://wa.me/${(settings?.whatsapp_number || settings?.contact_phone || '+919876543210').replace(/[^0-9]/g, '')}?text=${encodeURIComponent('Hello DIGIFIXX Group, I would like to discuss a project inquiry.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-300 transition-colors font-medium"
                >
                  WhatsApp: {settings?.whatsapp_number || settings?.contact_phone || '+91 98765 43210'}
                </a>
              </div>

              <div className="flex items-center gap-3 text-xs text-zinc-400">
                <MapPin className="w-4 h-4 text-amber-400/80 shrink-0" />
                <span>
                  {settings?.contact_address || 'Uttar Pradesh, India'} (Serving Global Clients)
                </span>
              </div>
            </div>

            {/* Social Channels */}
            {socialLinks.length > 0 && (
              <div className="pt-3 flex items-center gap-2">
                {socialLinks.map((s) => {
                  const Icon = s.icon;
                  return (
                    <a
                      key={s.name}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={s.name}
                      className="p-2.5 rounded-xl bg-white/[0.03] border border-white/10 text-zinc-400 hover:text-amber-300 hover:border-amber-500/40 transition-all"
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          {/* Col 3: Capabilities & Services */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold tracking-widest text-metallic-gold uppercase">
              Core Capabilities
            </h4>
            <ul className="space-y-2.5 text-xs text-zinc-400">
              {services.slice(0, 5).map((srv) => (
                <li key={srv.id}>
                  <button
                    onClick={() => setCurrentPage('services')}
                    className="hover:text-amber-300 transition-colors text-left flex items-center gap-1.5 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-zinc-600 group-hover:bg-amber-400 transition-colors" />
                    <span>{srv.title}</span>
                  </button>
                </li>
              ))}
              <li>
                <button
                  onClick={() => setCurrentPage('cloud-hosting')}
                  className="hover:text-amber-300 transition-colors text-left flex items-center gap-1.5 group"
                >
                  <span className="w-1 h-1 rounded-full bg-zinc-600 group-hover:bg-amber-400 transition-colors" />
                  <span>Cloud & Managed Hosting</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Platform Navigation */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold tracking-widest text-metallic-gold uppercase">
              Explore
            </h4>
            <ul className="space-y-2.5 text-xs text-zinc-400">
              <li>
                <button
                  onClick={() => setCurrentPage('portfolio')}
                  className="hover:text-amber-300 transition-colors"
                >
                  Featured Portfolio
                </button>
              </li>
              <li>
                <button
                  onClick={() => setCurrentPage('about')}
                  className="hover:text-amber-300 transition-colors"
                >
                  About DIGIFIXX
                </button>
              </li>
              <li>
                <button
                  onClick={() => setCurrentPage('blog')}
                  className="hover:text-amber-300 transition-colors"
                >
                  Engineering & Design Insights
                </button>
              </li>
              <li>
                <button
                  onClick={() => setCurrentPage('get-quote')}
                  className="hover:text-amber-300 transition-colors flex items-center gap-1 text-amber-400 font-semibold"
                >
                  <span>Project Estimator</span>
                  <ArrowUpRight className="w-3 h-3" />
                </button>
              </li>
              <li>
                <button
                  onClick={() => setCurrentPage('contact')}
                  className="hover:text-amber-300 transition-colors"
                >
                  Client Inquiries
                </button>
              </li>
            </ul>
          </div>

          {/* Col 5: Governance & Compliance */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold tracking-widest text-metallic-gold uppercase">
              Legal & Compliance
            </h4>
            <ul className="space-y-2.5 text-xs text-zinc-400">
              <li>
                <button
                  onClick={() => setCurrentPage('privacy-policy')}
                  className="hover:text-amber-300 transition-colors"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  onClick={() => setCurrentPage('terms-conditions')}
                  className="hover:text-amber-300 transition-colors"
                >
                  Terms & Conditions
                </button>
              </li>
              <li className="pt-2 text-[11px] text-zinc-500 leading-relaxed">
                Jurisdiction: <strong className="text-zinc-400">Uttar Pradesh, India</strong>
              </li>
              <li className="text-[11px] text-zinc-500 leading-relaxed">
                Cloud infrastructure transparently provisioned through Tier-1 global data centers.
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Utility Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <div>
            © {currentYear} <span className="text-zinc-300 font-medium">DIGIFIXX</span>. All rights reserved. Operating under <span className="text-zinc-300 font-medium">{parentName}</span>.
          </div>

          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-emerald-400">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Production Database Synced</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
