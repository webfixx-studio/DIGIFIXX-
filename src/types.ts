export interface GlobalSettings {
  id: string;
  site_name: string;
  brand_name?: string;
  tagline: string;
  logo_url: string;
  custom_svg_logo?: string;
  favicon_url: string;
  og_image_url: string;
  contact_email: string;
  contact_phone: string;
  whatsapp_number?: string;
  contact_address: string;
  jurisdiction: string;
  parent_company_name: string;
  parent_company_url: string;
  social_links: {
    instagram: string;
    youtube: string;
    facebook: string;
    twitter_x: string;
    linkedin: string;
    github: string;
  };
  seo_defaults: {
    meta_title: string;
    meta_description: string;
    keywords: string;
    canonical_url: string;
  };
  cta_headline: string;
  cta_subtext: string;
  updated_at: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  short_description: string;
  full_description: string;
  icon: string;
  category: string;
  features: string[];
  tech_stack: string[];
  pricing_starting_at?: string;
  price_range?: string;
  delivery_time: string;
  is_featured: boolean;
  is_active: boolean;
  display_order?: number;
  created_at: string;
  updated_at?: string;
}

export interface PortfolioProject {
  id: string;
  slug: string;
  title: string;
  category: string;
  client_name: string;
  short_description: string;
  full_description: string;
  live_url: string;
  preview_image_url: string;
  gallery_images?: string[];
  tech_stack: string[];
  deliverables: string[];
  is_featured: boolean;
  is_active: boolean;
  display_order?: number;
  created_at: string;
  updated_at?: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  cover_image_url: string;
  category: string;
  tags: string[];
  author_name: string;
  author_role: string;
  read_time: string;
  is_published: boolean;
  published_at?: string;
  seo_title?: string;
  seo_description?: string;
  created_at: string;
  updated_at?: string;
}

export type LeadStatus = 'new' | 'contacted' | 'in_progress' | 'converted' | 'closed' | 'archived';

export interface LeadSubmission {
  id: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  service_interest: string;
  message: string;
  budget?: string;
  source?: string;
  status: LeadStatus;
  admin_notes?: string;
  created_at: string;
  ip_address?: string;
  location?: string;
}

export type ContactLead = LeadSubmission;

export type QuoteStatus = 'pending' | 'new' | 'reviewed' | 'contacted' | 'proposal_sent' | 'won' | 'closed' | 'lost';

export interface QuoteRequest {
  id: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  project_type: string;
  budget_tier: string;
  timeline: string;
  requirements: string;
  features_needed: string[];
  status: QuoteStatus;
  admin_notes?: string;
  created_at: string;
  ip_address?: string;
}

export interface VisitorLog {
  id: string;
  ip?: string;
  ip_address?: string;
  path?: string;
  page_path?: string;
  user_agent?: string;
  referer?: string;
  referrer?: string;
  location_country?: string;
  location_city?: string;
  duration_seconds?: number;
  created_at: string;
  timestamp?: string;
}

export interface AdminUser {
  id: string;
  username: string;
  email: string;
  role: 'super_admin' | 'admin';
  created_at: string;
  last_login_at?: string;
}

export interface MediaAsset {
  id: string;
  file_name: string;
  file_url: string;
  file_size?: number;
  mime_type?: string;
  category?: string;
  created_at: string;
}

export interface DashboardStats {
  totalServices: number;
  totalProjects: number;
  totalArticles: number;
  totalLeads: number;
  totalQuotes: number;
  totalVisitors: number;
  total_leads?: number;
  new_leads?: number;
  total_quotes?: number;
  new_quotes?: number;
  total_services?: number;
  total_projects?: number;
  total_posts?: number;
  total_visitors?: number;
  visitors_today?: number;
  recent_leads?: LeadSubmission[];
  recent_quotes?: QuoteRequest[];
  recent_visitors?: VisitorLog[];
}
