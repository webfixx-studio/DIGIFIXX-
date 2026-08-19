import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import type {
  GlobalSettings,
  ServiceItem,
  PortfolioProject,
  BlogPost,
  AdminUser,
  LeadSubmission,
  QuoteRequest,
} from '../types';
import {
  fallbackSettings,
  fallbackServices,
  fallbackPortfolio,
  fallbackBlogPosts,
} from '../lib/fallbackData';
import {
  fetchPublicSettings,
  fetchPublicServices,
  fetchPublicPortfolio,
  fetchPublicBlog,
  checkAdminSession,
  getAuthToken,
  setAuthToken,
  trackVisitorLog,
} from '../lib/api';

export type PublicPage =
  | 'home'
  | 'services'
  | 'service-detail'
  | 'portfolio'
  | 'portfolio-detail'
  | 'cloud-hosting'
  | 'about'
  | 'blog'
  | 'blog-detail'
  | 'contact'
  | 'get-quote'
  | 'privacy-policy'
  | 'terms-conditions'
  | 'admin';

export interface ToastItem {
  id?: string;
  type: 'success' | 'error' | 'info';
  message: string;
}

export interface AppContextType {
  settings: GlobalSettings | null;
  setSettings: (s: GlobalSettings | null) => void;
  services: ServiceItem[];
  setServices: (s: ServiceItem[]) => void;
  portfolio: PortfolioProject[];
  setPortfolio: (p: PortfolioProject[]) => void;
  blogPosts: BlogPost[];
  setBlogPosts: (b: BlogPost[]) => void;
  leads: LeadSubmission[];
  setLeads: (l: LeadSubmission[]) => void;
  quoteRequests: QuoteRequest[];
  setQuoteRequests: (q: QuoteRequest[]) => void;
  loading: boolean;
  currentPage: PublicPage;
  currentSlug: string | null;
  setCurrentPage: (page: PublicPage, slug?: string | null) => void;
  // Admin Session
  token: string | null;
  setToken: (t: string | null) => void;
  adminUser: AdminUser | null;
  isAdminAuthenticated: boolean;
  loginAdmin: (user: AdminUser, token: string) => void;
  logoutAdmin: () => void;
  refreshAppData: () => Promise<void>;
  // Toast
  toast: ToastItem | null;
  toasts: ToastItem[];
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void;
  hideToast: () => void;
  removeToast: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<GlobalSettings | null>(fallbackSettings);
  const [services, setServices] = useState<ServiceItem[]>(fallbackServices);
  const [portfolio, setPortfolio] = useState<PortfolioProject[]>(fallbackPortfolio);
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>(fallbackBlogPosts);
  const [leads, setLeads] = useState<LeadSubmission[]>([]);
  const [quoteRequests, setQuoteRequests] = useState<QuoteRequest[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  // Check initial URL for direct admin entry (#admin, /admin, or ?admin=true)
  const getInitialPage = (): PublicPage => {
    if (typeof window !== 'undefined') {
      const hash = window.location.hash.toLowerCase();
      const path = window.location.pathname.toLowerCase();
      const search = window.location.search.toLowerCase();
      if (hash.includes('admin') || path.startsWith('/admin') || search.includes('admin')) {
        return 'admin';
      }
    }
    return 'home';
  };

  const [currentPage, setCurrentPageInternal] = useState<PublicPage>(getInitialPage);
  const [currentSlug, setCurrentSlug] = useState<string | null>(null);
  const [token, setTokenState] = useState<string | null>(getAuthToken());
  const [adminUser, setAdminUser] = useState<AdminUser | null>(null);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [activeToast, setActiveToast] = useState<ToastItem | null>(null);

  const setToken = useCallback((newToken: string | null) => {
    setAuthToken(newToken);
    setTokenState(newToken);
  }, []);

  const showToast = useCallback((message: string, type: 'success' | 'error' | 'info' = 'info') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substring(2, 5)}`;
    const newToast: ToastItem = { id, type, message };
    setActiveToast(newToast);
    setToasts((prev) => [...prev, newToast]);
    setTimeout(() => {
      setActiveToast((curr) => (curr?.id === id ? null : curr));
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  const hideToast = useCallback(() => {
    setActiveToast(null);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Fetch Public Data
  const refreshAppData = useCallback(async () => {
    try {
      const [settingsRes, servicesRes, portfolioRes, blogRes] = await Promise.all([
        fetchPublicSettings().catch(() => null),
        fetchPublicServices().catch(() => []),
        fetchPublicPortfolio().catch(() => []),
        fetchPublicBlog().catch(() => []),
      ]);

      if (settingsRes) setSettings(settingsRes);
      setServices(servicesRes);
      setPortfolio(portfolioRes);
      setBlogPosts(blogRes);
    } catch (err) {
      console.error('Error fetching public app data:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Check Existing Admin Session
  useEffect(() => {
    refreshAppData();

    const storedToken = getAuthToken();
    if (storedToken) {
      checkAdminSession(storedToken)
        .then((res) => {
          setAdminUser(res.user);
          setTokenState(storedToken);
        })
        .catch(() => {
          setAuthToken(null);
          setTokenState(null);
          setAdminUser(null);
        });
    }
  }, [refreshAppData]);

  // Page Routing & Visitor Tracking
  const setCurrentPage = useCallback((page: PublicPage, slug: string | null = null) => {
    setCurrentPageInternal(page);
    setCurrentSlug(slug);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Update URL hash safely for direct access
    if (typeof window !== 'undefined') {
      if (page === 'admin') {
        window.location.hash = 'admin';
      } else if (window.location.hash === '#admin') {
        history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    }

    // Telemetry tracking for public visits
    if (page !== 'admin') {
      const path = slug ? `/${page}/${slug}` : `/${page === 'home' ? '' : page}`;
      trackVisitorLog(path, typeof document !== 'undefined' ? document.referrer : '');
    }
  }, []);

  // Listen to Hash changes & Secret Admin shortcut (Ctrl+Shift+A)
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.toLowerCase();
      if (hash.includes('admin')) {
        setCurrentPageInternal('admin');
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      // Secret Admin Hotkey: Ctrl + Shift + A or Cmd + Shift + A
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'A' || e.key === 'a')) {
        e.preventDefault();
        setCurrentPageInternal('admin');
        window.location.hash = 'admin';
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const loginAdmin = useCallback((user: AdminUser, jwtToken: string) => {
    setToken(jwtToken);
    setAdminUser(user);
    showToast(`Welcome back, ${user.username}!`, 'success');
  }, [setToken, showToast]);

  const logoutAdmin = useCallback(() => {
    setToken(null);
    setAdminUser(null);
    showToast('Logged out of Admin Portal.', 'info');
  }, [setToken, showToast]);

  return (
    <AppContext.Provider
      value={{
        settings,
        setSettings,
        services,
        setServices,
        portfolio,
        setPortfolio,
        blogPosts,
        setBlogPosts,
        leads,
        setLeads,
        quoteRequests,
        setQuoteRequests,
        loading,
        currentPage,
        currentSlug,
        setCurrentPage,
        token,
        setToken,
        adminUser,
        isAdminAuthenticated: !!token || !!adminUser,
        loginAdmin,
        logoutAdmin,
        refreshAppData,
        toast: activeToast,
        toasts,
        showToast,
        hideToast,
        removeToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp(): AppContextType {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
