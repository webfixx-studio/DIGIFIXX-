import React from 'react';
import { useApp } from '../context/AppContext';
import { ShieldCheck, Lock, Globe, FileText, MapPin } from 'lucide-react';

export const PrivacyPolicyPage: React.FC = () => {
  const { settings } = useApp();
  const parentName = settings?.parent_company_name || 'GLOBALFIXX GROUP';

  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-300 text-xs font-semibold uppercase tracking-wider border border-amber-500/20">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Compliance & Data Protection</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-heading font-extrabold text-white">
            Privacy Policy
          </h1>

          <p className="text-xs text-zinc-400">
            Last Updated: August 2026 • Governing Jurisdiction: <strong>Uttar Pradesh, India</strong>
          </p>
        </div>

        <div className="glass-panel p-8 md:p-12 rounded-3xl space-y-8 text-sm text-zinc-300 leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-xl font-heading font-bold text-white">1. Entity & Scope</h2>
            <p>
              This Privacy Policy applies to the digital technology and web development website operated by <strong>DIGIFIXX</strong>, a division of <strong>{parentName}</strong> ("we", "us", or "our"), based in Uttar Pradesh, India, serving clients worldwide.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-heading font-bold text-white">2. Information We Collect</h2>
            <p>We collect information directly from you when you interact with our platform, including:</p>
            <ul className="list-disc pl-5 space-y-1.5 text-zinc-400">
              <li><strong>Contact & Lead Inquiries:</strong> Full name, work email address, telephone number, company affiliation, and project messages submitted via our forms.</li>
              <li><strong>Project Quote Specifications:</strong> Selected technology stacks, budget parameters, target timelines, and functional requirements.</li>
              <li><strong>Visitor Telemetry & Logs:</strong> IP address, browser user-agent, pages accessed, referral headers, and session duration to ensure security and optimize platform performance.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-heading font-bold text-white">3. How We Use and Store Data</h2>
            <p>
              Submitted information is used exclusively to evaluate project feasibility, respond to inquiries, assemble technical proposals, maintain platform security, and manage client communications.
            </p>
            <p>
              Data is stored securely in structured cloud databases with strict role-based access control, cryptographic password hashing, and encrypted data-in-transit (TLS 1.3).
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-heading font-bold text-white">4. Third-Party Infrastructure Disclosures</h2>
            <p>
              DIGIFIXX leverages certified third-party infrastructure and cloud service providers (including Google Cloud, Supabase, Cloudflare, AWS, and Vercel) for database hosting, asset storage, edge routing, and computation. Your data may be processed through these enterprise cloud networks in compliance with modern data protection standards.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-heading font-bold text-white">5. User Rights & Data Retention</h2>
            <p>
              You retain the right to request access to, correction of, or deletion of your personal contact information stored in our databases. To submit a data inquiry or deletion request, email us at:
            </p>
            <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 font-mono text-xs text-amber-300">
              Email: {settings?.contact_email || 'contact@digifixx.com'}
              <br />
              Entity: DIGIFIXX (A {parentName} Company)
              <br />
              Location: {settings?.contact_address || 'Uttar Pradesh, India'}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
