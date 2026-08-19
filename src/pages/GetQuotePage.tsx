import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { submitQuoteRequest } from '../lib/api';
import { BrandLogo } from '../components/BrandLogo';
import {
  Sparkles,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Send,
  Layers,
  Shield,
  Clock,
  DollarSign,
  AlertCircle,
} from 'lucide-react';

export const GetQuotePage: React.FC = () => {
  const { showToast } = useApp();

  const [step, setStep] = useState<number>(1);
  const [projectType, setProjectType] = useState<string>('Custom Web Application');
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([
    'User Authentication & Role Security',
    'Admin Dashboard CMS',
    'Turnkey Cloud Hosting & CI/CD',
  ]);
  const [budgetTier, setBudgetTier] = useState<string>('$5,000 - $15,000 (Growth Platform)');
  const [timeline, setTimeline] = useState<string>('3 - 6 Weeks');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    requirements: '',
  });

  const [submitting, setSubmitting] = useState<boolean>(false);
  const [submittedQuoteId, setSubmittedQuoteId] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const projectTypes = [
    { title: 'Custom Web Application', desc: 'Bespoke full-stack React/Node.js web platform or SaaS tool.' },
    { title: 'UI/UX & Digital Product Design', desc: 'Cinematic design system, interactive Figma prototypes & 3D visuals.' },
    { title: 'Cloud Infrastructure & Managed Hosting', desc: 'Zero-latency edge CDN, Dockerized server setup & multi-AZ database.' },
    { title: 'Enterprise Headless CMS Platform', desc: 'Decoupled content architecture with custom editorial workflows.' },
  ];

  const availableFeatures = [
    'User Authentication & Role Security',
    'Admin Dashboard CMS',
    'Turnkey Cloud Hosting & CI/CD',
    'Payment Gateway & Stripe Integration',
    'Real-Time WebSocket Data Streams',
    'Interactive 3D WebGL / Canvas Elements',
    'Multi-Language & Localization Architecture',
    'SEO-First Structured Data & Sitemap Automation',
  ];

  const budgetOptions = [
    { tier: '< $5,000', label: 'Sprint / Rapid MVP', desc: 'Core feature launch with modern UI.' },
    { tier: '$5,000 - $15,000', label: 'Growth Platform', desc: 'Full custom frontend, backend & cloud setup.' },
    { tier: '$15,000 - $35,000', label: 'Full-Scale Enterprise', desc: 'Multi-service architecture & advanced integrations.' },
    { tier: '$35,000+', label: 'Flagship Ecosystem', desc: 'Complete enterprise software & cloud infrastructure.' },
  ];

  const timelineOptions = ['2 - 4 Weeks (Expedited)', '4 - 8 Weeks (Standard)', '2 - 3 Months (Comprehensive)', 'Flexible'];

  const toggleFeature = (feat: string) => {
    setSelectedFeatures((prev) =>
      prev.includes(feat) ? prev.filter((f) => f !== feat) : [...prev, feat]
    );
  };

  const handleFinalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!formData.name.trim() || !formData.email.trim() || !formData.requirements.trim()) {
      setErrorMessage('Please provide your Name, Email, and Project Overview.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await submitQuoteRequest({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        company: formData.company,
        project_type: projectType,
        budget_tier: budgetTier,
        timeline: timeline,
        requirements: formData.requirements,
        features_needed: selectedFeatures,
      });

      setSubmittedQuoteId(res.quoteId);
      showToast('Project quote specifications recorded in DIGIFIXX database!', 'success');
    } catch (err: any) {
      setErrorMessage(err.message || 'Failed to submit quote request.');
      showToast('Submission error. Please retry.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Official Logo */}
        <div className="text-center space-y-4 mb-12">
          <div className="flex justify-center mb-2">
            <BrandLogo variant="default" />
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-bold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Project Estimator</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-display font-extrabold text-white tracking-tight">
            REQUEST A <span className="text-metallic-silver">TECHNICAL QUOTE</span> <br />
            <span className="text-metallic-gold">& TIMELINE SPECIFICATION</span>
          </h1>

          <p className="text-zinc-400 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
            Configure your technical scope, select needed deliverables, and receive a tailored architectural proposal from DIGIFIXX engineers.
          </p>

          {/* Stepper Indicator */}
          {!submittedQuoteId && (
            <div className="flex items-center justify-center gap-2 pt-6">
              {[1, 2, 3, 4].map((s) => (
                <div key={s} className="flex items-center gap-2">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                      step === s
                        ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/30'
                        : step > s
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                        : 'bg-white/[0.04] text-zinc-500 border border-white/10'
                    }`}
                  >
                    {step > s ? '✓' : s}
                  </div>
                  {s < 4 && <div className="w-6 h-[1px] bg-white/10" />}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Step Container Card */}
        <div className="glass-panel p-8 md:p-12 rounded-3xl border-amber-500/20 shadow-2xl">
          {submittedQuoteId ? (
            <div className="text-center py-10 space-y-5">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto shadow-[0_0_30px_rgba(16,185,129,0.2)]">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <h2 className="text-2xl font-heading font-bold text-white">
                Project Quote Registered
              </h2>
              <p className="text-zinc-300 text-sm max-w-md mx-auto leading-relaxed">
                Your technical specifications have been saved to the DIGIFIXX database with Reference Code:{' '}
                <strong className="text-amber-300 font-mono">{submittedQuoteId}</strong>.
              </p>
              <div className="p-4 rounded-2xl bg-black/40 border border-white/10 max-w-sm mx-auto text-left text-xs font-mono text-zinc-400 space-y-1.5">
                <div>Type: <span className="text-white font-sans">{projectType}</span></div>
                <div>Budget: <span className="text-white font-sans">{budgetTier}</span></div>
                <div>Features: <span className="text-white font-sans">{selectedFeatures.length} selected</span></div>
              </div>
              <button
                onClick={() => {
                  setSubmittedQuoteId(null);
                  setStep(1);
                }}
                className="px-8 py-3 rounded-xl bg-amber-500 text-black font-bold text-xs uppercase tracking-wider hover:bg-amber-400 transition-colors"
              >
                Submit Another Specification
              </button>
            </div>
          ) : (
            <div>
              {/* STEP 1: Project Type */}
              {step === 1 && (
                <div className="space-y-6">
                  <div className="border-b border-white/[0.08] pb-4">
                    <span className="text-[11px] font-bold text-amber-400 uppercase tracking-widest">Step 1 of 4</span>
                    <h3 className="text-2xl font-heading font-bold text-white mt-1">Select Primary Project Type</h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {projectTypes.map((pt) => (
                      <div
                        key={pt.title}
                        onClick={() => setProjectType(pt.title)}
                        className={`p-6 rounded-2xl border cursor-pointer transition-all ${
                          projectType === pt.title
                            ? 'bg-amber-500/10 border-amber-500/50 shadow-[0_0_20px_rgba(212,175,55,0.15)]'
                            : 'bg-white/[0.02] border-white/10 hover:border-white/20'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="text-base font-bold text-white">{pt.title}</h4>
                          {projectType === pt.title && <CheckCircle2 className="w-5 h-5 text-amber-400" />}
                        </div>
                        <p className="text-zinc-400 text-xs leading-relaxed">{pt.desc}</p>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-end pt-4">
                    <button
                      onClick={() => setStep(2)}
                      className="px-8 py-3 rounded-xl bg-amber-500 text-black font-bold text-xs uppercase tracking-wider flex items-center gap-2 hover:bg-amber-400 transition-colors"
                    >
                      <span>Continue to Features</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 2: Features Needed */}
              {step === 2 && (
                <div className="space-y-6">
                  <div className="border-b border-white/[0.08] pb-4">
                    <span className="text-[11px] font-bold text-amber-400 uppercase tracking-widest">Step 2 of 4</span>
                    <h3 className="text-2xl font-heading font-bold text-white mt-1">Select Required Capabilities</h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {availableFeatures.map((feat) => {
                      const selected = selectedFeatures.includes(feat);
                      return (
                        <div
                          key={feat}
                          onClick={() => toggleFeature(feat)}
                          className={`p-4 rounded-xl border cursor-pointer flex items-center justify-between transition-all ${
                            selected
                              ? 'bg-amber-500/10 border-amber-500/40 text-amber-300'
                              : 'bg-white/[0.02] border-white/10 text-zinc-300 hover:border-white/20'
                          }`}
                        >
                          <span className="text-xs font-semibold">{feat}</span>
                          {selected ? (
                            <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                          ) : (
                            <div className="w-4 h-4 rounded-full border border-white/20 shrink-0" />
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-between pt-4">
                    <button
                      onClick={() => setStep(1)}
                      className="px-6 py-3 rounded-xl bg-white/[0.04] text-zinc-300 text-xs font-semibold uppercase tracking-wider flex items-center gap-2"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Back</span>
                    </button>
                    <button
                      onClick={() => setStep(3)}
                      className="px-8 py-3 rounded-xl bg-amber-500 text-black font-bold text-xs uppercase tracking-wider flex items-center gap-2 hover:bg-amber-400 transition-colors"
                    >
                      <span>Continue to Budget</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3: Budget & Timeline */}
              {step === 3 && (
                <div className="space-y-6">
                  <div className="border-b border-white/[0.08] pb-4">
                    <span className="text-[11px] font-bold text-amber-400 uppercase tracking-widest">Step 3 of 4</span>
                    <h3 className="text-2xl font-heading font-bold text-white mt-1">Budget Tier & Delivery Target</h3>
                  </div>

                  <div className="space-y-4">
                    <div className="text-xs font-bold text-metallic-gold uppercase tracking-wider">
                      Select Approximate Budget Tier
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {budgetOptions.map((b) => (
                        <div
                          key={b.tier}
                          onClick={() => setBudgetTier(`${b.tier} (${b.label})`)}
                          className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                            budgetTier.includes(b.tier)
                              ? 'bg-amber-500/10 border-amber-500/50 text-white'
                              : 'bg-white/[0.02] border-white/10 text-zinc-300'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-bold text-amber-400">{b.tier}</span>
                            <span className="text-xs text-zinc-400">{b.label}</span>
                          </div>
                          <p className="text-[11px] text-zinc-500 mt-1">{b.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2 pt-2">
                    <div className="text-xs font-bold text-metallic-gold uppercase tracking-wider">
                      Desired Timeline
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {timelineOptions.map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setTimeline(t)}
                          className={`py-2 px-3 rounded-xl text-xs font-medium border transition-all ${
                            timeline === t
                              ? 'bg-amber-500 text-black font-bold border-amber-500'
                              : 'bg-white/[0.02] border-white/10 text-zinc-400 hover:text-white'
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4">
                    <button
                      onClick={() => setStep(2)}
                      className="px-6 py-3 rounded-xl bg-white/[0.04] text-zinc-300 text-xs font-semibold uppercase tracking-wider flex items-center gap-2"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Back</span>
                    </button>
                    <button
                      onClick={() => setStep(4)}
                      className="px-8 py-3 rounded-xl bg-amber-500 text-black font-bold text-xs uppercase tracking-wider flex items-center gap-2 hover:bg-amber-400 transition-colors"
                    >
                      <span>Final Details</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 4: Contact Info & Submission */}
              {step === 4 && (
                <form onSubmit={handleFinalSubmit} className="space-y-5">
                  <div className="border-b border-white/[0.08] pb-4">
                    <span className="text-[11px] font-bold text-amber-400 uppercase tracking-widest">Step 4 of 4</span>
                    <h3 className="text-2xl font-heading font-bold text-white mt-1">Contact Details & Overview</h3>
                  </div>

                  {errorMessage && (
                    <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider">Your Name *</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe"
                        className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs placeholder:text-zinc-600 focus:outline-none focus:border-amber-500/40"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider">Work Email *</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="john@enterprise.com"
                        className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs placeholder:text-zinc-600 focus:outline-none focus:border-amber-500/40"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider">Phone Number</label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+1 555-0199"
                        className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs placeholder:text-zinc-600 focus:outline-none focus:border-amber-500/40"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider">Company / Entity</label>
                      <input
                        type="text"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="Acme Corp"
                        className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs placeholder:text-zinc-600 focus:outline-none focus:border-amber-500/40"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider">
                      Project Requirements & Target Deliverables *
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={formData.requirements}
                      onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
                      placeholder="Briefly describe what you're building, target audience, technical preferences, or existing repository..."
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs placeholder:text-zinc-600 focus:outline-none focus:border-amber-500/40 resize-none"
                    />
                  </div>

                  <div className="flex items-center justify-between pt-4">
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="px-6 py-3 rounded-xl bg-white/[0.04] text-zinc-300 text-xs font-semibold uppercase tracking-wider flex items-center gap-2"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Back</span>
                    </button>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="px-8 py-4 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600 text-black font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-xl shadow-amber-500/25 hover:shadow-amber-500/40 transition-all disabled:opacity-50"
                    >
                      {submitting ? (
                        <span>Transmitting to Database...</span>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Submit Quote Request</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
