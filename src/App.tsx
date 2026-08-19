import React, { useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { CinematicCanvas } from './components/CinematicCanvas';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';

// Public Pages
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { CloudHostingPage } from './pages/CloudHostingPage';
import { AboutPage } from './pages/AboutPage';
import { BlogPage } from './pages/BlogPage';
import { ContactPage } from './pages/ContactPage';
import { GetQuotePage } from './pages/GetQuotePage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsPage } from './pages/TermsPage';

// Admin Portal (Separate Isolated Command Center)
import { AdminPortal } from './pages/admin/AdminPortal';

import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

const AppContent: React.FC = () => {
  const { currentPage, toast, hideToast, settings } = useApp();

  // Scroll to top whenever page changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  // Dynamic Page Title & Meta based on Settings
  useEffect(() => {
    const brand = settings?.site_name || settings?.brand_name || 'DIGIFIXX';
    const tagline = settings?.tagline || 'DIGITAL • DESIGN • TECHNOLOGY';
    const parent = settings?.parent_company_name || 'GLOBALFIXX GROUP';

    let pageTitle = `${brand} — ${tagline} | ${parent}`;
    if (currentPage === 'services') pageTitle = `Services & Capabilities — ${brand}`;
    else if (currentPage === 'portfolio') pageTitle = `Engineered Portfolio & Case Studies — ${brand}`;
    else if (currentPage === 'cloud-hosting') pageTitle = `Cloud Hosting & Server Deployments — ${brand}`;
    else if (currentPage === 'about') pageTitle = `About Us — ${brand} (${parent})`;
    else if (currentPage === 'blog' || currentPage === 'blog-detail') pageTitle = `Engineering Journal & Insights — ${brand}`;
    else if (currentPage === 'contact') pageTitle = `Contact Technical Leads — ${brand}`;
    else if (currentPage === 'get-quote') pageTitle = `Request Project Quote — ${brand}`;
    else if (currentPage === 'privacy-policy') pageTitle = `Privacy Policy — ${brand}`;
    else if (currentPage === 'terms-conditions') pageTitle = `Terms & Conditions — ${brand}`;
    else if (currentPage === 'admin') pageTitle = `Admin Command Center — ${brand}`;

    document.title = pageTitle;
  }, [currentPage, settings]);

  return (
    <div className="relative min-h-screen bg-[#07070a] text-zinc-100 selection:bg-amber-500 selection:text-black font-sans antialiased overflow-x-hidden">
      {/* 3D Particle Cinematic Canvas Background */}
      <CinematicCanvas />

      {/* Global Glass Navbar (Rendered exclusively on public pages) */}
      {currentPage !== 'admin' && <Navbar />}

      {/* Toast Notification Container */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 animate-fade-in max-w-md">
          <div
            className={`p-4 rounded-2xl border backdrop-blur-xl shadow-2xl flex items-center gap-3 ${
              toast.type === 'success'
                ? 'bg-emerald-950/90 border-emerald-500/40 text-emerald-200'
                : toast.type === 'error'
                ? 'bg-rose-950/90 border-rose-500/40 text-rose-200'
                : 'bg-zinc-900/90 border-amber-500/40 text-amber-200'
            }`}
          >
            {toast.type === 'success' && <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />}
            {toast.type === 'error' && <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />}
            {toast.type === 'info' && <Info className="w-5 h-5 text-amber-400 shrink-0" />}

            <span className="text-xs font-medium leading-snug flex-1">{toast.message}</span>

            <button
              onClick={hideToast}
              className="p-1 rounded-lg hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Dynamic View Router */}
      <main className="relative z-10">
        {currentPage === 'home' && <HomePage />}
        {currentPage === 'services' && <ServicesPage />}
        {currentPage === 'portfolio' && <PortfolioPage />}
        {currentPage === 'cloud-hosting' && <CloudHostingPage />}
        {currentPage === 'about' && <AboutPage />}
        {(currentPage === 'blog' || currentPage === 'blog-detail') && <BlogPage />}
        {currentPage === 'contact' && <ContactPage />}
        {currentPage === 'get-quote' && <GetQuotePage />}
        {currentPage === 'privacy-policy' && <PrivacyPolicyPage />}
        {currentPage === 'terms-conditions' && <TermsPage />}
        {currentPage === 'admin' && <AdminPortal />}
      </main>

      {/* Global Footer (Rendered exclusively on public pages) */}
      {currentPage !== 'admin' && <Footer />}
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
