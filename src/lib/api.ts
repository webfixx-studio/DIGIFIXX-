import type {
  GlobalSettings,
  ServiceItem,
  PortfolioProject,
  BlogPost,
  LeadSubmission,
  ContactLead,
  QuoteRequest,
  VisitorLog,
  AdminUser,
  DashboardStats,
  MediaAsset,
} from '../types';

const API_BASE = '/api';

// Helper for JWT Token Storage in Session/Memory
let adminToken: string | null = typeof window !== 'undefined' ? localStorage.getItem('digifixx_admin_token') : null;

export function setAuthToken(token: string | null) {
  adminToken = token;
  if (typeof window !== 'undefined') {
    if (token) {
      localStorage.setItem('digifixx_admin_token', token);
    } else {
      localStorage.removeItem('digifixx_admin_token');
    }
  }
}

export function getAuthToken(): string | null {
  if (typeof window !== 'undefined') {
    return adminToken || localStorage.getItem('digifixx_admin_token');
  }
  return adminToken;
}

function getAuthHeaders(customToken?: string): HeadersInit {
  const token = customToken || getAuthToken();
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

// ==========================================
// PUBLIC API CLIENT (Read-only + Submissions)
// ==========================================

export async function fetchPublicSettings(): Promise<GlobalSettings> {
  const res = await fetch(`${API_BASE}/public/settings`);
  if (!res.ok) throw new Error('Failed to fetch settings');
  return res.json();
}

export async function fetchPublicServices(): Promise<ServiceItem[]> {
  const res = await fetch(`${API_BASE}/public/services`);
  if (!res.ok) throw new Error('Failed to fetch services');
  return res.json();
}

export async function fetchPublicServiceBySlug(slug: string): Promise<ServiceItem> {
  const res = await fetch(`${API_BASE}/public/services/${slug}`);
  if (!res.ok) throw new Error('Service not found');
  return res.json();
}

export async function fetchPublicPortfolio(): Promise<PortfolioProject[]> {
  const res = await fetch(`${API_BASE}/public/portfolio`);
  if (!res.ok) throw new Error('Failed to fetch portfolio');
  return res.json();
}

export async function fetchPublicPortfolioBySlug(slug: string): Promise<PortfolioProject> {
  const res = await fetch(`${API_BASE}/public/portfolio/${slug}`);
  if (!res.ok) throw new Error('Project not found');
  return res.json();
}

export async function fetchPublicBlog(): Promise<BlogPost[]> {
  const res = await fetch(`${API_BASE}/public/blog`);
  if (!res.ok) throw new Error('Failed to fetch blog');
  return res.json();
}

export async function fetchPublicBlogPostBySlug(slug: string): Promise<BlogPost> {
  const res = await fetch(`${API_BASE}/public/blog/${slug}`);
  if (!res.ok) throw new Error('Post not found');
  return res.json();
}

export async function submitContactLead(data: {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  service_interest?: string;
  message: string;
  budget?: string;
}): Promise<{ success: boolean; message: string; leadId: string }> {
  const leadId = `lead-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`;
  
  // Forward to email directly (yogenndrsharma@gmail.com) via FormSubmit endpoint
  try {
    fetch('https://formsubmit.co/ajax/yogenndrsharma@gmail.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        _subject: `New Lead: ${data.name} (${data.service_interest || 'General Inquiry'}) - DIGIFIXX`,
        _template: 'table',
        _captcha: 'false',
        ...data,
        lead_id: leadId,
        timestamp: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
      }),
    }).catch(() => {});
  } catch {
    // Non-blocking email dispatch
  }

  try {
    const res = await fetch(`${API_BASE}/public/leads`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (res.ok) {
      const json = await res.json();
      return json;
    }
  } catch {
    // Static hosting fallback
  }

  // Fallback for static hosting (e.g. GitHub Pages)
  try {
    const savedLeads = JSON.parse(localStorage.getItem('digifixx_leads') || '[]');
    savedLeads.unshift({ ...data, id: leadId, status: 'new', created_at: new Date().toISOString() });
    localStorage.setItem('digifixx_leads', JSON.stringify(savedLeads));
  } catch {}

  return {
    success: true,
    message: 'Thank you for reaching out to DIGIFIXX. Your inquiry has been sent to our technical lead.',
    leadId,
  };
}

export async function submitQuoteRequest(data: {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  project_type: string;
  budget_tier: string;
  timeline: string;
  requirements: string;
  features_needed: string[];
}): Promise<{ success: boolean; message: string; quoteId: string }> {
  const quoteId = `quote-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`;

  // Forward to email directly (yogenndrsharma@gmail.com) via FormSubmit endpoint
  try {
    fetch('https://formsubmit.co/ajax/yogenndrsharma@gmail.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        _subject: `New Project Quote: ${data.name} (${data.project_type}) - DIGIFIXX`,
        _template: 'table',
        _captcha: 'false',
        ...data,
        features: (data.features_needed || []).join(', '),
        quote_id: quoteId,
        timestamp: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
      }),
    }).catch(() => {});
  } catch {
    // Non-blocking email dispatch
  }

  try {
    const res = await fetch(`${API_BASE}/public/quotes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (res.ok) {
      const json = await res.json();
      return json;
    }
  } catch {
    // Static hosting fallback
  }

  // Fallback for static hosting
  try {
    const savedQuotes = JSON.parse(localStorage.getItem('digifixx_quotes') || '[]');
    savedQuotes.unshift({ ...data, id: quoteId, status: 'new', created_at: new Date().toISOString() });
    localStorage.setItem('digifixx_quotes', JSON.stringify(savedQuotes));
  } catch {}

  return {
    success: true,
    message: 'Quote request registered successfully! DIGIFIXX technical architects will assemble your proposal.',
    quoteId,
  };
}

export async function trackVisitorLog(pagePath: string, referrer?: string, duration?: number): Promise<void> {
  try {
    await fetch(`${API_BASE}/public/track-visitor`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        page_path: pagePath,
        referrer: referrer || (typeof document !== 'undefined' ? document.referrer : '') || 'Direct',
        duration_seconds: duration || 0,
      }),
    });
  } catch {
    // Non-blocking telemetry
  }
}

// ==========================================
// ADMIN API CLIENT (Authenticated 5 Hubs)
// ==========================================

export async function adminLogin(
  usernameOrCredentials: string | { username: string; password: string },
  maybePassword?: string
): Promise<{ token: string; user: AdminUser }> {
  const payload =
    typeof usernameOrCredentials === 'string'
      ? { username: usernameOrCredentials, password: maybePassword || '' }
      : usernameOrCredentials;

  try {
    const res = await fetch(`${API_BASE}/admin/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      const json = await res.json();
      setAuthToken(json.token);
      return json;
    }
  } catch {
    // Fallback for static hosting (e.g. GitHub Pages)
  }

  // Client-side authentication fallback
  const normalizedUser = payload.username.trim().toLowerCase();
  const validUsers = ['yogenndrsharma@gmail.com', 'admin', 'contact@digifixx.com'];
  
  // Check stored credentials or default
  const storedCreds = JSON.parse(localStorage.getItem('digifixx_admin_creds') || '{}');
  const expectedPassword = storedCreds.password || 'digifixx2026!';
  const expectedUser = (storedCreds.username || 'yogenndrsharma@gmail.com').toLowerCase();

  if ((validUsers.includes(normalizedUser) || normalizedUser === expectedUser) && payload.password === expectedPassword) {
    const fakeToken = `jwt-static-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`;
    const user: AdminUser = {
      id: 'admin-super-1',
      username: payload.username,
      email: 'yogenndrsharma@gmail.com',
      role: 'super_admin',
      created_at: new Date().toISOString(),
      last_login_at: new Date().toISOString(),
    };
    setAuthToken(fakeToken);
    localStorage.setItem('digifixx_admin_session', JSON.stringify({ token: fakeToken, user }));
    return { token: fakeToken, user };
  }

  throw new Error('Invalid username or password. Please verify your credentials.');
}

export async function checkAdminSession(token?: string): Promise<{ user: AdminUser }> {
  try {
    const res = await fetch(`${API_BASE}/admin/me`, {
      headers: getAuthHeaders(token),
    });
    if (res.ok) {
      return res.json();
    }
  } catch {
    // Static fallback
  }

  const session = JSON.parse(localStorage.getItem('digifixx_admin_session') || '{}');
  if (session && session.user) {
    return { user: session.user };
  }
  throw new Error('Session invalid');
}

// Hub 1: Dashboard
export async function fetchDashboardStats(token?: string): Promise<DashboardStats> {
  const res = await fetch(`${API_BASE}/admin/dashboard-stats`, {
    headers: getAuthHeaders(token),
  });
  if (!res.ok) throw new Error('Failed to fetch dashboard stats');
  return res.json();
}

// Hub 2: Global Settings
export async function fetchAdminSettings(token?: string): Promise<GlobalSettings> {
  const res = await fetch(`${API_BASE}/admin/settings`, {
    headers: getAuthHeaders(token),
  });
  if (!res.ok) throw new Error('Failed to fetch settings');
  return res.json();
}

export async function updateAdminSettings(settings: Partial<GlobalSettings>, token?: string): Promise<{ success: boolean; settings: GlobalSettings }> {
  const res = await fetch(`${API_BASE}/admin/settings`, {
    method: 'PUT',
    headers: getAuthHeaders(token),
    body: JSON.stringify(settings),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error || 'Failed to save settings');
  return json;
}

export async function updateSettings(settings: Partial<GlobalSettings>, token?: string): Promise<GlobalSettings> {
  const res = await updateAdminSettings(settings, token);
  return res.settings;
}

// Hub 3: Services CRUD
export async function fetchAdminServices(token?: string): Promise<ServiceItem[]> {
  const res = await fetch(`${API_BASE}/admin/services`, { headers: getAuthHeaders(token) });
  if (!res.ok) throw new Error('Failed to fetch services');
  return res.json();
}

export async function createAdminService(service: Partial<ServiceItem>, token?: string): Promise<ServiceItem> {
  const res = await fetch(`${API_BASE}/admin/services`, {
    method: 'POST',
    headers: getAuthHeaders(token),
    body: JSON.stringify(service),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error || 'Failed to create service');
  return json;
}
export const createService = createAdminService;

export async function updateAdminService(id: string, service: Partial<ServiceItem>, token?: string): Promise<ServiceItem> {
  const res = await fetch(`${API_BASE}/admin/services/${id}`, {
    method: 'PUT',
    headers: getAuthHeaders(token),
    body: JSON.stringify(service),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error || 'Failed to update service');
  return json;
}
export const updateService = updateAdminService;

export async function deleteAdminService(id: string, token?: string): Promise<boolean> {
  const res = await fetch(`${API_BASE}/admin/services/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders(token),
  });
  if (!res.ok) throw new Error('Failed to delete service');
  return true;
}
export const deleteService = deleteAdminService;

// Hub 3: Portfolio CRUD
export async function fetchAdminPortfolio(token?: string): Promise<PortfolioProject[]> {
  const res = await fetch(`${API_BASE}/admin/portfolio`, { headers: getAuthHeaders(token) });
  if (!res.ok) throw new Error('Failed to fetch portfolio');
  return res.json();
}

export async function createAdminPortfolio(project: Partial<PortfolioProject>, token?: string): Promise<PortfolioProject> {
  const res = await fetch(`${API_BASE}/admin/portfolio`, {
    method: 'POST',
    headers: getAuthHeaders(token),
    body: JSON.stringify(project),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error || 'Failed to create project');
  return json;
}
export const createPortfolioProject = createAdminPortfolio;

export async function updateAdminPortfolio(id: string, project: Partial<PortfolioProject>, token?: string): Promise<PortfolioProject> {
  const res = await fetch(`${API_BASE}/admin/portfolio/${id}`, {
    method: 'PUT',
    headers: getAuthHeaders(token),
    body: JSON.stringify(project),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error || 'Failed to update project');
  return json;
}
export const updatePortfolioProject = updateAdminPortfolio;

export async function deleteAdminPortfolio(id: string, token?: string): Promise<boolean> {
  const res = await fetch(`${API_BASE}/admin/portfolio/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders(token),
  });
  if (!res.ok) throw new Error('Failed to delete project');
  return true;
}
export const deletePortfolioProject = deleteAdminPortfolio;

// Hub 4: Blog CRUD
export async function fetchAdminBlog(token?: string): Promise<BlogPost[]> {
  const res = await fetch(`${API_BASE}/admin/blog`, { headers: getAuthHeaders(token) });
  if (!res.ok) throw new Error('Failed to fetch blog posts');
  return res.json();
}

export async function createAdminBlogPost(post: Partial<BlogPost>, token?: string): Promise<BlogPost> {
  const res = await fetch(`${API_BASE}/admin/blog`, {
    method: 'POST',
    headers: getAuthHeaders(token),
    body: JSON.stringify(post),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error || 'Failed to create blog post');
  return json;
}
export const createBlogPost = createAdminBlogPost;

export async function updateAdminBlogPost(id: string, post: Partial<BlogPost>, token?: string): Promise<BlogPost> {
  const res = await fetch(`${API_BASE}/admin/blog/${id}`, {
    method: 'PUT',
    headers: getAuthHeaders(token),
    body: JSON.stringify(post),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error || 'Failed to update blog post');
  return json;
}
export const updateBlogPost = updateAdminBlogPost;

export async function deleteAdminBlogPost(id: string, token?: string): Promise<boolean> {
  const res = await fetch(`${API_BASE}/admin/blog/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders(token),
  });
  if (!res.ok) throw new Error('Failed to delete blog post');
  return true;
}
export const deleteBlogPost = deleteAdminBlogPost;

// Hub 5: Leads & Quotes
export async function fetchAdminLeads(token?: string): Promise<LeadSubmission[]> {
  const res = await fetch(`${API_BASE}/admin/leads`, { headers: getAuthHeaders(token) });
  if (!res.ok) throw new Error('Failed to fetch leads');
  return res.json();
}
export const fetchLeads = fetchAdminLeads;

export async function updateAdminLead(id: string, updates: Partial<LeadSubmission>, token?: string): Promise<LeadSubmission> {
  const res = await fetch(`${API_BASE}/admin/leads/${id}`, {
    method: 'PUT',
    headers: getAuthHeaders(token),
    body: JSON.stringify(updates),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error || 'Failed to update lead');
  return json;
}

export async function updateLeadStatus(id: string, status: string, token?: string): Promise<LeadSubmission> {
  return updateAdminLead(id, { status: status as any }, token);
}

export async function deleteAdminLead(id: string, token?: string): Promise<boolean> {
  const res = await fetch(`${API_BASE}/admin/leads/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders(token),
  });
  if (!res.ok) throw new Error('Failed to delete lead');
  return true;
}
export const deleteLead = deleteAdminLead;

export async function fetchAdminQuotes(token?: string): Promise<QuoteRequest[]> {
  const res = await fetch(`${API_BASE}/admin/quotes`, { headers: getAuthHeaders(token) });
  if (!res.ok) throw new Error('Failed to fetch quotes');
  return res.json();
}
export const fetchQuotes = fetchAdminQuotes;

export async function updateAdminQuote(id: string, updates: Partial<QuoteRequest>, token?: string): Promise<QuoteRequest> {
  const res = await fetch(`${API_BASE}/admin/quotes/${id}`, {
    method: 'PUT',
    headers: getAuthHeaders(token),
    body: JSON.stringify(updates),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error || 'Failed to update quote');
  return json;
}

export async function updateQuoteStatus(id: string, status: string, token?: string): Promise<QuoteRequest> {
  return updateAdminQuote(id, { status: status as any }, token);
}

export async function deleteAdminQuote(id: string, token?: string): Promise<boolean> {
  const res = await fetch(`${API_BASE}/admin/quotes/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders(token),
  });
  if (!res.ok) throw new Error('Failed to delete quote');
  return true;
}
export const deleteQuote = deleteAdminQuote;

export async function fetchVisitorLogs(tokenOrLimit?: string | number, maybeLimit?: number): Promise<VisitorLog[]> {
  const token = typeof tokenOrLimit === 'string' ? tokenOrLimit : undefined;
  const limit = typeof tokenOrLimit === 'number' ? tokenOrLimit : maybeLimit || 100;
  const res = await fetch(`${API_BASE}/admin/visitor-logs?limit=${limit}`, { headers: getAuthHeaders(token) });
  if (!res.ok) throw new Error('Failed to fetch visitor logs');
  return res.json();
}

export async function fetchSupabaseStatus(token?: string): Promise<{
  connected: boolean;
  project_ref: string;
  url: string;
  key_preview: string;
  message: string;
  details?: any;
}> {
  const res = await fetch(`${API_BASE}/admin/supabase-status`, { headers: getAuthHeaders(token) });
  if (!res.ok) throw new Error('Failed to fetch Supabase status');
  return res.json();
}
