import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { submitContactLead } from '../lib/api';
import { BrandLogo } from '../components/BrandLogo';
import {
  Send,
  Mail,
  Phone,
  MapPin,
  MessageSquare,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  ChevronDown,
  Sparkles,
} from 'lucide-react';

export const ContactPage: React.FC = () => {
  const { settings, services, showToast } = useApp();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service_interest: 'Custom Web Application',
    budget: '$5,000 - $15,000',
    message: '',
  });

  const [submitting, setSubmitting] = useState(false);
  const [submittedLeadId, setSubmittedLeadId] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setErrorMessage('Please fill in all required fields (Name, Email, Message).');
      return;
    }

    setSubmitting(true);
    try {
      const res = await submitContactLead(formData);
      setSubmittedLeadId(res.leadId);
      showToast('Your inquiry has been registered in the DIGIFIXX database!', 'success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        service_interest: 'Custom Web Application',
        budget: '$5,000 - $15,000',
        message: '',
      });
    } catch (err: any) {
      setErrorMessage(err.message || 'Failed to submit message. Please try again.');
      showToast(err.message || 'Submission failed', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const faqs = [
    {
      q: 'What is DIGIFIXX’s primary specialty?',
      a: 'DIGIFIXX specializes in engineering ultra-fast, high-end web applications, bespoke UI/UX design systems, and turnkey cloud hosting deployments for modern enterprises.',
    },
    {
      q: 'Do you provide website hosting with your development projects?',
      a: 'Yes. Every project can be delivered with managed cloud hosting, global edge CDN caching, and automated SSL renewals configured through certified Tier-1 cloud providers.',
    },
    {
      q: 'Where is DIGIFIXX located and do you work with global clients?',
      a: 'DIGIFIXX operates from Uttar Pradesh, India, under parent group GLOBALFIXX GROUP, delivering software engineering and design solutions for clients worldwide across US, Europe, Middle East, and Asia.',
    },
    {
      q: 'How does DIGIFIXX ensure sub-second page performance?',
      a: 'We leverage modern edge rendering frameworks, mathematical typography tokens, optimized asset pipelines, and zero-hydration server architecture.',
    },
  ];

  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-bold uppercase tracking-widest">
            <Send className="w-3.5 h-3.5" />
            <span>Connect with Technical Architects</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold text-white tracking-tight">
            INITIATE <span className="text-metallic-silver">PROJECT</span> <br />
            <span className="text-metallic-gold">CONSULTATION</span>
          </h1>

          <p className="text-zinc-400 text-sm md:text-base leading-relaxed">
            Have a project in mind or need an architectural evaluation? Send us your requirements and our engineering team will get back to you promptly.
          </p>
        </div>

        {/* Main Grid: Form + Info */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-24">
          {/* Left Column: Direct Info Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-panel p-8 md:p-10 rounded-3xl border-amber-500/20 space-y-6">
              <div className="pb-2">
                <BrandLogo variant="default" />
              </div>

              <h2 className="text-2xl font-heading font-bold text-white">
                Direct Communication Channels
              </h2>
              <p className="text-zinc-400 text-xs leading-relaxed">
                Connect with DIGIFIXX technical leads directly through our verified channels.
              </p>

              <div className="space-y-4 pt-2">
                <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06] flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider">Official Email</div>
                    <a
                      href={`mailto:${settings?.contact_email || 'contact@digifixx.com'}`}
                      className="text-sm font-semibold text-white hover:text-amber-300 transition-colors"
                    >
                      {settings?.contact_email || 'contact@digifixx.com'}
                    </a>
                  </div>
                </div>

                {settings?.contact_phone && (
                  <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06] flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider">Direct Phone</div>
                      <a
                        href={`tel:${settings.contact_phone}`}
                        className="text-sm font-semibold text-white hover:text-amber-300 transition-colors"
                      >
                        {settings.contact_phone}
                      </a>
                    </div>
                  </div>
                )}

                {/* Direct WhatsApp Consultation Button */}
                <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <div className="text-[11px] font-bold text-emerald-300 uppercase tracking-wider">Instant WhatsApp Chat</div>
                    <a
                      href={`https://wa.me/${(settings?.whatsapp_number || settings?.contact_phone || '+919876543210').replace(/[^0-9]/g, '')}?text=${encodeURIComponent('Hello DIGIFIXX Group, I would like to discuss a project inquiry.')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400 hover:text-emerald-300 transition-colors underline decoration-emerald-500/40"
                    >
                      <span>Start Direct WhatsApp Conversation →</span>
                    </a>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06] flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider">Operating Jurisdiction</div>
                    <div className="text-sm font-semibold text-white">
                      {settings?.contact_address || 'Uttar Pradesh, India'}
                    </div>
                    <div className="text-xs text-zinc-400 mt-0.5">Global Client Operations</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Intake Form */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-8 md:p-12 rounded-3xl border-white/10 space-y-6">
              {submittedLeadId ? (
                <div className="p-8 text-center space-y-4 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl">
                  <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-heading font-bold text-white">Inquiry Registered Successfully</h3>
                  <p className="text-xs text-zinc-300 max-w-md mx-auto leading-relaxed">
                    Thank you. Your message has been saved in the DIGIFIXX database with Reference ID{' '}
                    <code className="text-amber-300 font-mono">{submittedLeadId}</code>. Our engineering leads will review your requirements.
                  </p>
                  <button
                    onClick={() => setSubmittedLeadId(null)}
                    className="px-6 py-2.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.12] text-xs font-semibold text-white uppercase tracking-wider transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
                    <h3 className="text-xl font-heading font-bold text-white">Send Direct Requirement</h3>
                    <span className="text-xs text-amber-400 font-mono">* Required Fields</span>
                  </div>

                  {errorMessage && (
                    <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Alex Morgan"
                        className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs placeholder:text-zinc-600 focus:outline-none focus:border-amber-500/40"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="alex@enterprise.com"
                        className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs placeholder:text-zinc-600 focus:outline-none focus:border-amber-500/40"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider">
                        Phone Number (Optional)
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+1 (555) 000-0000"
                        className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs placeholder:text-zinc-600 focus:outline-none focus:border-amber-500/40"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider">
                        Company Name
                      </label>
                      <input
                        type="text"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="e.g. Global Tech Labs"
                        className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs placeholder:text-zinc-600 focus:outline-none focus:border-amber-500/40"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider">
                        Service of Interest
                      </label>
                      <select
                        value={formData.service_interest}
                        onChange={(e) => setFormData({ ...formData, service_interest: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#0e0f17] border border-white/10 text-white text-xs focus:outline-none focus:border-amber-500/40"
                      >
                        <option value="Custom Web Application">Custom Web Application</option>
                        <option value="UI/UX & Digital Product Design">UI/UX & Digital Product Design</option>
                        <option value="Cloud Infrastructure & Hosting">Cloud Infrastructure & Hosting</option>
                        <option value="Enterprise CMS & Headless API">Enterprise CMS & Headless API</option>
                        <option value="Complete Digital Ecosystem">Complete Digital Ecosystem</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider">
                        Target Budget Tier
                      </label>
                      <select
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#0e0f17] border border-white/10 text-white text-xs focus:outline-none focus:border-amber-500/40"
                      >
                        <option value="< $5,000">&lt; $5,000 (Sprint / MVP)</option>
                        <option value="$5,000 - $15,000">$5,000 - $15,000 (Growth Platform)</option>
                        <option value="$15,000 - $35,000">$15,000 - $35,000 (Full-Scale System)</option>
                        <option value="$35,000+">$35,000+ (Enterprise Architecture)</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider">
                      Project Specifications & Goals *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Describe your project vision, target timeline, technical requirements, or questions..."
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-white text-xs placeholder:text-zinc-600 focus:outline-none focus:border-amber-500/40 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600 text-black font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl shadow-amber-500/25 hover:shadow-amber-500/40 transition-all disabled:opacity-50"
                  >
                    {submitting ? (
                      <span>Synchronizing to Database...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Submit Project Inquiry</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="text-center space-y-2">
            <h3 className="text-2xl font-heading font-bold text-white">Frequently Asked Questions</h3>
            <p className="text-xs text-zinc-400">Everything you need to know about partnering with DIGIFIXX.</p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="glass-panel rounded-2xl overflow-hidden border border-white/[0.06] transition-colors"
              >
                <button
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between text-sm font-semibold text-white hover:text-amber-300"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-amber-400 transition-transform duration-200 ${
                      activeFaq === idx ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {activeFaq === idx && (
                  <div className="px-6 pb-4 text-xs text-zinc-400 leading-relaxed border-t border-white/[0.04] pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
