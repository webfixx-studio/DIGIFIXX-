import React from 'react';
import { useApp } from '../context/AppContext';
import { Shield, FileText, Scale, Globe, Building } from 'lucide-react';

export const TermsPage: React.FC = () => {
  const { settings } = useApp();
  const parentName = settings?.parent_company_name || 'GLOBALFIXX GROUP';

  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-300 text-xs font-semibold uppercase tracking-wider border border-amber-500/20">
            <Scale className="w-3.5 h-3.5" />
            <span>Service Terms & Governance</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-heading font-extrabold text-white">
            Terms & Conditions
          </h1>

          <p className="text-xs text-zinc-400">
            Effective Date: August 2026 • Governing Law: <strong>Uttar Pradesh, India</strong>
          </p>
        </div>

        <div className="glass-panel p-8 md:p-12 rounded-3xl space-y-8 text-sm text-zinc-300 leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-xl font-heading font-bold text-white">1. Agreement to Terms</h2>
            <p>
              These Terms and Conditions constitute a legally binding agreement between you and <strong>DIGIFIXX</strong>, an operating digital technology division of <strong>{parentName}</strong> ("DIGIFIXX", "we", "our"). By accessing this website or engaging our development and design services, you accept and agree to be bound by these Terms.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-heading font-bold text-white">2. Scope of Services</h2>
            <p>
              DIGIFIXX provides technical consulting, custom full-stack web application development, UI/UX design systems, software engineering, and turnkey cloud infrastructure setup. Specific project scopes, milestones, pricing, and deliverables are formalized in individual Project Master Service Agreements (MSAs) or Statements of Work (SOWs).
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-heading font-bold text-white">3. Cloud Hosting & Infrastructure Provisioning</h2>
            <p className="p-4 rounded-xl bg-amber-500/5 border border-amber-500/20 text-xs text-zinc-300 leading-relaxed">
              <strong>Transparent Infrastructure Disclosure:</strong> DIGIFIXX engineers, deploys, and configures web applications with cloud hosting, global CDN routing, SSL certificates, and database systems provisioned exclusively through certified Tier-1 third-party cloud infrastructure providers (including Google Cloud, AWS, Cloudflare, Supabase, Vercel, or client-designated cloud environments). DIGIFIXX does not own, manufacture, or operate physical on-premise data center hardware.
            </p>
            <p>
              While DIGIFIXX implements enterprise-grade architecture patterns, service uptime and physical network availability are subject to the upstream SLAs of the respective third-party cloud providers.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-heading font-bold text-white">4. Intellectual Property & Code Ownership</h2>
            <p>
              Upon complete payment of all project fees outlined in a client contract, all custom code, graphical assets, and bespoke deliverables developed specifically for the client are assigned to the client, subject to standard open-source software libraries and third-party dependencies utilized in the build.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-heading font-bold text-white">5. Limitation of Liability</h2>
            <p>
              To the maximum extent permitted by applicable law, DIGIFIXX and its parent entity {parentName} shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from the use of our services, website downtime, or third-party cloud platform disruptions.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-heading font-bold text-white">6. Governing Law & Dispute Resolution</h2>
            <p>
              These Terms and any dispute or claim arising out of or in connection with them shall be governed by and construed in accordance with the laws of <strong>India</strong>. The courts located in <strong>Uttar Pradesh, India</strong> shall have exclusive jurisdiction over any dispute or claim arising under these Terms.
            </p>
          </section>

          <div className="pt-4 border-t border-white/[0.08] text-xs text-zinc-500">
            For legal inquiries, contact:{' '}
            <a
              href={`mailto:${settings?.contact_email || 'contact@digifixx.com'}`}
              className="text-amber-400 hover:underline"
            >
              {settings?.contact_email || 'contact@digifixx.com'}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
