import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { updateSettings } from '../../lib/api';
import { BrandLogo } from '../../components/BrandLogo';
import {
  Save,
  Image,
  Building,
  Sparkles,
  Phone,
  Mail,
  MapPin,
  Share2,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Code2,
} from 'lucide-react';
import type { GlobalSettings } from '../../types';

export const GlobalSettingsHub: React.FC = () => {
  const { settings, token, setSettings, showToast } = useApp();

  const [formData, setFormData] = useState<GlobalSettings | null>(null);
  const [saving, setSaving] = useState<boolean>(false);
  const [saveSuccess, setSaveSuccess] = useState<boolean>(false);

  useEffect(() => {
    if (settings) {
      setFormData(JSON.parse(JSON.stringify(settings)));
    }
  }, [settings]);

  if (!formData) {
    return <div className="p-8 text-zinc-400">Loading settings...</div>;
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;

    setSaving(true);
    setSaveSuccess(false);

    try {
      const updated = await updateSettings(formData, token);
      setSettings(updated);
      setSaveSuccess(true);
      showToast('Global settings synchronized to database successfully!', 'success');
      setTimeout(() => setSaveSuccess(false), 4000);
    } catch (err: any) {
      showToast(err.message || 'Failed to update settings', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="space-y-8">
      {/* Top Header & Save Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-[#0e0f1a] border border-white/10">
        <div>
          <span className="text-[10px] font-bold tracking-widest text-metallic-gold uppercase">
            Hub 2: Global Configuration
          </span>
          <h2 className="text-2xl font-heading font-extrabold text-white">
            Brand Identity, Logo & Business Settings
          </h2>
          <p className="text-xs text-zinc-400">
            Changes saved here are instantly written to the database and updated live across the entire public website.
          </p>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-xl shadow-amber-500/25 transition-all disabled:opacity-50 shrink-0"
        >
          <Save className="w-4 h-4" />
          <span>{saving ? 'Synchronizing...' : 'Save Global Settings'}</span>
        </button>
      </div>

      {saveSuccess && (
        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>Database updated: All public headers, footers, logos, and meta tags reflect these changes.</span>
        </div>
      )}

      {/* 1. BRAND LOGO & VISUAL IDENTITY MANAGEMENT */}
      <div className="glass-panel p-6 md:p-8 rounded-3xl space-y-6">
        <div className="flex items-center gap-3 border-b border-white/[0.08] pb-4">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
            <Image className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-heading font-bold text-white">Dynamic Brand Logo Management</h3>
            <p className="text-xs text-zinc-400">
              Customize the logo URL or custom SVG code without code changes.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Logo Inputs */}
          <div className="lg:col-span-7 space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider">
                External Image Logo URL (Optional)
              </label>
              <input
                type="text"
                value={formData.logo_url || ''}
                onChange={(e) => setFormData({ ...formData, logo_url: e.target.value })}
                placeholder="https://example.com/assets/logo.png"
                className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs placeholder:text-zinc-600 focus:outline-none focus:border-amber-500/40 font-mono"
              />
              <span className="text-[10px] text-zinc-500">
                Leave empty to use the default high-end metallic DIGIFIXX 3D emblem or custom SVG below.
              </span>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider flex items-center gap-1.5">
                <Code2 className="w-3.5 h-3.5 text-amber-400" />
                <span>Custom Raw SVG Code (Optional Override)</span>
              </label>
              <textarea
                rows={3}
                value={formData.custom_svg_logo || ''}
                onChange={(e) => setFormData({ ...formData, custom_svg_logo: e.target.value })}
                placeholder='<svg viewBox="0 0 100 100"> ... </svg>'
                className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs placeholder:text-zinc-600 focus:outline-none focus:border-amber-500/40 font-mono resize-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider">
                Favicon URL
              </label>
              <input
                type="text"
                value={formData.favicon_url || ''}
                onChange={(e) => setFormData({ ...formData, favicon_url: e.target.value })}
                placeholder="https://example.com/favicon.ico"
                className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs placeholder:text-zinc-600 focus:outline-none focus:border-amber-500/40 font-mono"
              />
            </div>
          </div>

          {/* Live Preview Card */}
          <div className="lg:col-span-5 p-6 rounded-2xl bg-black/60 border border-white/10 space-y-4">
            <div className="text-xs font-bold text-metallic-gold uppercase tracking-wider">
              Live Header & Footer Preview
            </div>

            <div className="p-4 rounded-xl bg-[#090a12] border border-white/[0.06] flex items-center justify-between">
              <span className="text-[10px] text-zinc-500 uppercase font-mono">Navbar</span>
              <BrandLogo variant="default" />
            </div>

            <div className="p-4 rounded-xl bg-[#090a12] border border-white/[0.06] flex items-center justify-between">
              <span className="text-[10px] text-zinc-500 uppercase font-mono">Compact</span>
              <BrandLogo variant="compact" />
            </div>
          </div>
        </div>
      </div>

      {/* 2. PARENT ENTITY & BRAND IDENTITY */}
      <div className="glass-panel p-6 md:p-8 rounded-3xl space-y-6">
        <div className="flex items-center gap-3 border-b border-white/[0.08] pb-4">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
            <Building className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-heading font-bold text-white">Parent Group & Brand Entity</h3>
            <p className="text-xs text-zinc-400">
              Configure organizational hierarchy and corporate group connections.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider">
              Brand Name
            </label>
            <input
              type="text"
              required
              value={formData.brand_name}
              onChange={(e) => setFormData({ ...formData, brand_name: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-amber-500/40"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider">
              Brand Tagline
            </label>
            <input
              type="text"
              required
              value={formData.tagline}
              onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-amber-500/40"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider">
              Parent Entity / Corporate Group Name
            </label>
            <input
              type="text"
              required
              value={formData.parent_company_name}
              onChange={(e) => setFormData({ ...formData, parent_company_name: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-amber-500/40"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider">
              Parent Entity Website URL (Optional)
            </label>
            <input
              type="text"
              value={formData.parent_company_url || ''}
              onChange={(e) => setFormData({ ...formData, parent_company_url: e.target.value })}
              placeholder="https://globalfixxgroup.com"
              className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-amber-500/40 font-mono"
            />
          </div>
        </div>
      </div>

      {/* 3. BUSINESS CONTACT & JURISDICTION */}
      <div className="glass-panel p-6 md:p-8 rounded-3xl space-y-6">
        <div className="flex items-center gap-3 border-b border-white/[0.08] pb-4">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
            <MapPin className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-heading font-bold text-white">Contact & Legal Jurisdiction</h3>
            <p className="text-xs text-zinc-400">
              Official operating address and contact channels for public display.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider">
              Official Contact Email
            </label>
            <input
              type="email"
              required
              value={formData.contact_email}
              onChange={(e) => setFormData({ ...formData, contact_email: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-amber-500/40"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider">
              Contact Phone
            </label>
            <input
              type="tel"
              value={formData.contact_phone || ''}
              onChange={(e) => setFormData({ ...formData, contact_phone: e.target.value })}
              placeholder="+91 9876543210"
              className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-amber-500/40"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1">
              <span>WhatsApp Direct Number</span>
            </label>
            <input
              type="tel"
              value={formData.whatsapp_number || ''}
              onChange={(e) => setFormData({ ...formData, whatsapp_number: e.target.value })}
              placeholder="+91 9876543210"
              className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-emerald-500/30 text-white text-xs focus:outline-none focus:border-emerald-500/60"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider">
              Operating Address & Jurisdiction
            </label>
            <input
              type="text"
              required
              value={formData.contact_address}
              onChange={(e) => setFormData({ ...formData, contact_address: e.target.value })}
              placeholder="Uttar Pradesh, India"
              className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-amber-500/40"
            />
          </div>
        </div>
      </div>

      {/* 4. SOCIAL MEDIA CHANNELS */}
      <div className="glass-panel p-6 md:p-8 rounded-3xl space-y-6">
        <div className="flex items-center gap-3 border-b border-white/[0.08] pb-4">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
            <Share2 className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-heading font-bold text-white">Social Media Ecosystem</h3>
            <p className="text-xs text-zinc-400">
              Provide URLs for brand presence across networks.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {['instagram', 'youtube', 'facebook', 'twitter_x', 'linkedin', 'github'].map((key) => (
            <div key={key} className="space-y-1.5">
              <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider">
                {key.replace('_', ' ')} URL
              </label>
              <input
                type="text"
                value={(formData.social_links as any)?.[key] || ''}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    social_links: {
                      ...formData.social_links,
                      [key]: e.target.value,
                    },
                  })
                }
                placeholder={`https://${key.replace('_', '')}.com/...`}
                className="w-full px-4 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-amber-500/40 font-mono"
              />
            </div>
          ))}
        </div>
      </div>

      {/* 5. HOMEPAGE CALL TO ACTIONS */}
      <div className="glass-panel p-6 md:p-8 rounded-3xl space-y-6">
        <div className="flex items-center gap-3 border-b border-white/[0.08] pb-4">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-heading font-bold text-white">Call to Action Copy</h3>
            <p className="text-xs text-zinc-400">
              Manage the bottom hero quote banner headlines.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider">
              CTA Banner Headline
            </label>
            <input
              type="text"
              value={formData.cta_headline || ''}
              onChange={(e) => setFormData({ ...formData, cta_headline: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-amber-500/40"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider">
              CTA Banner Subtext
            </label>
            <input
              type="text"
              value={formData.cta_subtext || ''}
              onChange={(e) => setFormData({ ...formData, cta_subtext: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs focus:outline-none focus:border-amber-500/40"
            />
          </div>
        </div>
      </div>
    </form>
  );
};
