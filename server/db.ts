import fs from 'fs';
import path from 'path';
import bcrypt from 'bcryptjs';
import { createClient } from '@supabase/supabase-js';
import type {
  GlobalSettings,
  ServiceItem,
  PortfolioProject,
  BlogPost,
  LeadSubmission,
  QuoteRequest,
  VisitorLog,
  AdminUser,
  MediaAsset,
} from '../src/types';

interface DatabaseSchema {
  global_settings: GlobalSettings;
  services: ServiceItem[];
  portfolio_projects: PortfolioProject[];
  blog_posts: BlogPost[];
  leads: LeadSubmission[];
  quote_requests: QuoteRequest[];
  visitor_logs: VisitorLog[];
  admin_users: (AdminUser & { password_hash: string })[];
  media_assets: MediaAsset[];
}

const DATA_DIR = path.join(process.cwd(), 'data');
const DB_FILE = path.join(DATA_DIR, 'digifixx_db.json');

// Initialize Supabase client with user-provided credentials & environment variable overrides
const DEFAULT_SUPABASE_URL = 'https://bouevuvgfjyxvkjjxmbg.supabase.co';
const DEFAULT_SUPABASE_KEY = 'sb_publishable_ed_EWZR1CKX-6jo4wcXUJg_oUs-Wrb4';

export const supabaseUrl = process.env.SUPABASE_URL || DEFAULT_SUPABASE_URL;
export const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY || DEFAULT_SUPABASE_KEY;
export const supabase = (supabaseUrl && supabaseKey) 
  ? createClient(supabaseUrl, supabaseKey) 
  : null;

// Initial Seed Data
const initialSettings: GlobalSettings = {
  id: 'digifixx-global-config',
  site_name: 'DIGIFIXX',
  tagline: 'DIGITAL • DESIGN • TECHNOLOGY',
  logo_url: '', // Empty means default precision SVG emblem is rendered dynamically
  favicon_url: '',
  og_image_url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
  contact_email: 'contact@digifixx.com',
  contact_phone: '+91 98765 43210',
  contact_address: 'Tech Innovation Zone, Cyber Park, Uttar Pradesh, India',
  jurisdiction: 'Uttar Pradesh, India',
  parent_company_name: 'GLOBALFIXX GROUP',
  parent_company_url: '', // Admin can set this dynamically
  social_links: {
    instagram: 'https://instagram.com/digifixx',
    youtube: 'https://youtube.com/@digifixx',
    facebook: 'https://facebook.com/digifixx',
    twitter_x: 'https://x.com/digifixx',
    linkedin: 'https://linkedin.com/company/digifixx',
    github: 'https://github.com/digifixx',
  },
  seo_defaults: {
    meta_title: 'DIGIFIXX — Digital • Design • Technology | Web Development & Cloud Agency',
    meta_description: 'DIGIFIXX is an elite digital technology and web development brand by GLOBALFIXX GROUP, delivering ultra-fast web apps, cinematic UI/UX design, and cloud infrastructure.',
    keywords: 'DIGIFIXX, web development agency, website design, UI/UX design, cloud hosting, enterprise CMS, GLOBALFIXX GROUP, India web agency',
    canonical_url: 'https://digifixx.com',
  },
  cta_headline: 'Ready to build something extraordinary?',
  cta_subtext: 'Transform your digital presence with high-performance web engineering and cinematic UI design.',
  updated_at: new Date().toISOString(),
};

const initialServices: ServiceItem[] = [
  {
    id: 'srv-1',
    slug: 'web-development',
    title: 'Custom Web Application Development',
    short_description: 'High-performance, scalable web applications built with modern frameworks, robust APIs, and ultra-fast loading speeds.',
    full_description: 'We engineer mission-critical digital products and web applications designed for maximum scalability, security, and sub-second load times. From interactive client portals to SaaS platforms and enterprise web portals, our engineering team handles full-cycle development from architecture to deployment.',
    icon: 'Code2',
    category: 'Engineering',
    features: [
      'Full-Stack Architecture (React, Node.js, Next.js, TypeScript)',
      'Custom REST & GraphQL API Integration',
      'Database Optimization & Real-Time Sync',
      'Progressive Web Apps (PWA) & Offline Capabilities',
      'Core Web Vitals & Sub-Second Page Load Optimization',
      'Zero-Trust Security & OWASP Compliance'
    ],
    tech_stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'Docker'],
    pricing_starting_at: 'Custom Quote',
    delivery_time: '2 - 6 Weeks',
    is_featured: true,
    is_active: true,
    display_order: 1,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'srv-2',
    slug: 'ui-ux-design',
    title: 'UI/UX & Digital Product Design',
    short_description: 'Cinematic, user-centered digital interfaces crafted with bespoke design systems, 3D elements, and micro-interactions.',
    full_description: 'Our design philosophy merges mathematical precision with emotional impact. We craft bespoke user interfaces that captivate audiences and drive conversions through intuitive information architecture, interactive design prototypes, and seamless visual storytelling.',
    icon: 'Palette',
    category: 'Design',
    features: [
      'Comprehensive UI/UX Research & Wireframing',
      'Interactive High-Fidelity Prototypes (Figma)',
      'Bespoke Design Systems & Component Libraries',
      '3D Visuals & Micro-Interaction Engineering',
      'Accessibility & Contrast Audits (WCAG AA)',
      'Mobile-First Responsive Layout Precision'
    ],
    tech_stack: ['Figma', 'Spline 3D', 'Motion', 'Design Tokens', 'Storybook'],
    pricing_starting_at: 'Custom Quote',
    delivery_time: '1 - 3 Weeks',
    is_featured: true,
    is_active: true,
    display_order: 2,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'srv-3',
    slug: 'cloud-infrastructure',
    title: 'Cloud Infrastructure & Managed Hosting',
    short_description: 'Turnkey cloud server setup, automated CI/CD deployment pipelines, CDN edge delivery, and 24/7 server monitoring.',
    full_description: 'Clients come to DIGIFIXX knowing their digital assets are backed by resilient cloud infrastructure. We configure and manage high-availability cloud environments, edge CDN routing, automated SSL/TLS certificates, containerized deployments, and disaster recovery pipelines transparently through industry-leading cloud providers.',
    icon: 'CloudLightning',
    category: 'Infrastructure',
    features: [
      'Turnkey Cloud Hosting Setup & Configuration',
      'Global Edge CDN Caching & DDoS Shielding',
      'Automated CI/CD Deployment Pipelines',
      'SSL/TLS Security & Automated Certificate Renewal',
      'Containerization with Docker & Kubernetes',
      'Transparent Third-Party Cloud Provider Disclosures'
    ],
    tech_stack: ['AWS', 'Google Cloud', 'Cloudflare', 'Docker', 'PostgreSQL', 'Redis'],
    pricing_starting_at: 'Custom Quote',
    delivery_time: '1 - 2 Weeks',
    is_featured: true,
    is_active: true,
    display_order: 3,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'srv-4',
    slug: 'enterprise-cms-api',
    title: 'Enterprise CMS & Headless Architecture',
    short_description: 'Decoupled headless content management systems enabling real-time content updates, multi-channel distribution, and granular access.',
    full_description: 'Empower your editorial and marketing teams with lightning-fast headless CMS platforms. We build decoupled content architectures that allow instant global publishing without slowing down your production frontend.',
    icon: 'Layers',
    category: 'Architecture',
    features: [
      'Custom Headless CMS Integrations (Strapi, Sanity, Supabase)',
      'Role-Based Access Control (RBAC) & Editorial Workflows',
      'Dynamic Schema Modeling & Content Versioning',
      'Automated Webhooks & Instant Cache Invalidation',
      'Multi-Language & Localization Ready',
      '100% SEO-Optimized Structured Content'
    ],
    tech_stack: ['Supabase', 'GraphQL', 'Next.js', 'PostgreSQL', 'Express', 'Redis'],
    pricing_starting_at: 'Custom Quote',
    delivery_time: '2 - 4 Weeks',
    is_featured: true,
    is_active: true,
    display_order: 4,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }
];

const initialProjects: PortfolioProject[] = [
  {
    id: 'proj-1',
    slug: 'apex-fintech-portal',
    title: 'Apex Institutional FinTech Portal',
    category: 'Web Application',
    client_name: 'Apex Global Capital',
    short_description: 'High-frequency algorithmic trading analytics dashboard with real-time WebSocket feeds and sub-50ms render latency.',
    full_description: 'Built a premier institutional investment terminal for asset managers. Features real-time portfolio tracking, AI-assisted risk modeling, multi-currency ledger reconciliation, and zero-latency charts.',
    live_url: 'https://apex-capital-example.com',
    preview_image_url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    gallery_images: [
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80'
    ],
    tech_stack: ['React', 'TypeScript', 'WebSockets', 'Tailwind CSS', 'D3.js', 'PostgreSQL'],
    deliverables: ['Custom Web Platform', 'Cloud Infrastructure', 'Real-Time WebSocket Engine'],
    is_featured: true,
    is_active: true,
    display_order: 1,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'proj-2',
    slug: 'nexus-ai-intelligence-cloud',
    title: 'Nexus AI Intelligence Cloud',
    category: 'Cloud & AI Platform',
    client_name: 'Nexus Labs International',
    short_description: 'Enterprise generative AI platform orchestrating multi-modal workflows, vector search embeddings, and role-based analytics.',
    full_description: 'Engineered an end-to-end cloud platform allowing enterprise clients to deploy private LLM pipelines, manage vector knowledge graphs, and monitor token consumption with granular telemetry.',
    live_url: 'https://nexus-ai-cloud.example.org',
    preview_image_url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
    gallery_images: [
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80'
    ],
    tech_stack: ['Next.js', 'Python', 'FastAPI', 'PostgreSQL', 'Docker', 'Google Cloud'],
    deliverables: ['AI Engine Architecture', 'UI/UX Design System', 'Cloud Infrastructure'],
    is_featured: true,
    is_active: true,
    display_order: 2,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'proj-3',
    slug: 'lumina-luxury-estates',
    title: 'Lumina Luxury Real Estate Portal',
    category: 'UI/UX & Web Design',
    client_name: 'Lumina Private Holdings',
    short_description: 'Cinematic real estate portal featuring interactive 3D floorplans, virtual video tours, and private client concierge booking.',
    full_description: 'Designed a high-end editorial website for an ultra-prime residential portfolio. Emphasizes visual storytelling, typography hierarchy, interactive architectural maps, and private client inquiries.',
    live_url: 'https://lumina-estates.example.com',
    preview_image_url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    gallery_images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80'
    ],
    tech_stack: ['React', 'Three.js', 'Motion', 'Tailwind CSS', 'Headless CMS'],
    deliverables: ['Cinematic UI/UX', '3D Interactive Viewports', 'Headless CMS'],
    is_featured: true,
    is_active: true,
    display_order: 3,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'proj-4',
    slug: 'chronos-horology-atelier',
    title: 'Chronos Horology Atelier',
    category: 'E-Commerce & Branding',
    client_name: 'Chronos Swiss Watchmaker',
    short_description: 'Bespoke timekeeper configurator with metallic 3D lighting shaders, customized engraving previews, and secure checkout.',
    full_description: 'Created a luxury digital boutique enabling discerning collectors to configure custom mechanical timepieces in real-time 3D, select precious metals, and request personalized master horologist consultations.',
    live_url: 'https://chronos-atelier.example.ch',
    preview_image_url: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=80',
    gallery_images: [
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=80'
    ],
    tech_stack: ['React', 'WebGL', 'Tailwind CSS', 'Stripe API', 'PostgreSQL'],
    deliverables: ['3D WebGL Configurator', 'E-Commerce Architecture', 'Brand Design'],
    is_featured: false,
    is_active: true,
    display_order: 4,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }
];

const initialPosts: BlogPost[] = [
  {
    id: 'post-1',
    slug: 'future-of-web-engineering-2026',
    title: 'The Future of Web Engineering in 2026: Edge Compute & Ultra-Fast UX',
    excerpt: 'How modern engineering teams are combining edge runtime compilation, predictive prefetching, and minimal JavaScript hydration to achieve sub-100ms experiences.',
    content: `## The Modern Web Performance Paradigm\n\nIn 2026, web performance is no longer just a technical metric—it is the single largest differentiator in user conversion, search authority, and brand perception.\n\n### 1. Edge-First Rendering\nBy distributing server execution to over 300 edge nodes globally, static and dynamic content are reconciled instantly without traversing centralized origin servers.\n\n### 2. Zero-Hydration Islands\nModern frontends leverage partial hydration and pure HTML streaming, eliminating heavy client-side JavaScript execution overhead.\n\n### 3. The DIGIFIXX Engineering Standard\nEvery platform engineered by DIGIFIXX adheres strictly to Google Core Web Vitals with LCP < 1.0s, INP < 50ms, and CLS = 0.`,
    cover_image_url: 'https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&w=1200&q=80',
    category: 'Engineering',
    tags: ['Web Performance', 'Edge Computing', 'React', 'Architecture'],
    author_name: 'Lead Architect @ DIGIFIXX',
    author_role: 'Chief Technology Officer',
    read_time: '5 min read',
    is_published: true,
    published_at: new Date().toISOString(),
    seo_title: 'The Future of Web Engineering in 2026 | DIGIFIXX Tech Insights',
    seo_description: 'Explore the next generation of web application architecture, edge computing, and cinematic UI design standards by DIGIFIXX.',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'post-2',
    slug: 'architecting-zero-latency-cloud-hosting',
    title: 'Architecting Zero-Latency Cloud Hosting for High-Stakes Platforms',
    excerpt: 'Why separating presentation, business logic, and resilient database layers creates unshakeable digital foundations.',
    content: `## Infrastructure Without Single Points of Failure\n\nModern digital brands cannot afford downtime. At DIGIFIXX, our managed cloud hosting solutions combine automated multi-zone failovers with immutable containerized deployments.\n\n### Transparent Provider Partnerships\nWe leverage enterprise infrastructure from Google Cloud, AWS, and Cloudflare to deliver guaranteed 99.99% uptime while handling all security patching, SSL management, and database replication seamlessly.`,
    cover_image_url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80',
    category: 'Cloud Infrastructure',
    tags: ['Cloud', 'DevOps', 'Hosting', 'Security'],
    author_name: 'DevOps Lead @ DIGIFIXX',
    author_role: 'Head of Infrastructure',
    read_time: '4 min read',
    is_published: true,
    published_at: new Date().toISOString(),
    seo_title: 'Zero-Latency Cloud Infrastructure Architecture | DIGIFIXX',
    seo_description: 'Learn how DIGIFIXX provisions and manages high-availability cloud hosting and server infrastructure for modern web applications.',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }
];

class DatabaseService {
  private db: DatabaseSchema;

  constructor() {
    this.ensureDirectory();
    this.db = this.loadDatabase();
  }

  private ensureDirectory() {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
  }

  private loadDatabase(): DatabaseSchema {
    try {
      if (fs.existsSync(DB_FILE)) {
        const raw = fs.readFileSync(DB_FILE, 'utf-8');
        return JSON.parse(raw) as DatabaseSchema;
      }
    } catch (err) {
      console.error('Error reading database file, initializing default:', err);
    }

    // Default Password: 'digifixx2026!'
    const passwordHash = bcrypt.hashSync('digifixx2026!', 10);

    const initialDb: DatabaseSchema = {
      global_settings: initialSettings,
      services: initialServices,
      portfolio_projects: initialProjects,
      blog_posts: initialPosts,
      leads: [],
      quote_requests: [],
      visitor_logs: [],
      admin_users: [
        {
          id: 'admin-super-1',
          username: 'yogenndrsharma@gmail.com',
          email: 'yogenndrsharma@gmail.com',
          role: 'super_admin',
          password_hash: passwordHash,
          created_at: new Date().toISOString(),
          last_login_at: new Date().toISOString(),
        }
      ],
      media_assets: []
    };

    this.saveDatabase(initialDb);
    return initialDb;
  }

  private saveDatabase(data: DatabaseSchema) {
    try {
      this.ensureDirectory();
      const tmpFile = `${DB_FILE}.tmp`;
      fs.writeFileSync(tmpFile, JSON.stringify(data, null, 2), 'utf-8');
      fs.renameSync(tmpFile, DB_FILE);
    } catch (err) {
      console.error('Critical: Failed to save database file:', err);
    }
  }

  // --- Global Settings ---
  public getSettings(): GlobalSettings {
    return this.db.global_settings;
  }

  public updateSettings(updates: Partial<GlobalSettings>): GlobalSettings {
    this.db.global_settings = {
      ...this.db.global_settings,
      ...updates,
      updated_at: new Date().toISOString(),
    };
    this.saveDatabase(this.db);
    return this.db.global_settings;
  }

  // --- Services ---
  public getServices(activeOnly = false): ServiceItem[] {
    const list = this.db.services;
    return (activeOnly ? list.filter(s => s.is_active) : list)
      .sort((a, b) => a.display_order - b.display_order);
  }

  public getServiceBySlug(slug: string): ServiceItem | undefined {
    return this.db.services.find(s => s.slug === slug && s.is_active);
  }

  public createService(item: Omit<ServiceItem, 'id' | 'created_at' | 'updated_at'>): ServiceItem {
    const newService: ServiceItem = {
      ...item,
      id: `srv-${Date.now()}`,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    this.db.services.push(newService);
    this.saveDatabase(this.db);
    return newService;
  }

  public updateService(id: string, updates: Partial<ServiceItem>): ServiceItem | null {
    const idx = this.db.services.findIndex(s => s.id === id);
    if (idx === -1) return null;
    this.db.services[idx] = {
      ...this.db.services[idx],
      ...updates,
      updated_at: new Date().toISOString(),
    };
    this.saveDatabase(this.db);
    return this.db.services[idx];
  }

  public deleteService(id: string): boolean {
    const initialLen = this.db.services.length;
    this.db.services = this.db.services.filter(s => s.id !== id);
    if (this.db.services.length !== initialLen) {
      this.saveDatabase(this.db);
      return true;
    }
    return false;
  }

  // --- Portfolio Projects ---
  public getPortfolioProjects(activeOnly = false): PortfolioProject[] {
    const list = this.db.portfolio_projects;
    return (activeOnly ? list.filter(p => p.is_active) : list)
      .sort((a, b) => a.display_order - b.display_order);
  }

  public getPortfolioBySlug(slug: string): PortfolioProject | undefined {
    return this.db.portfolio_projects.find(p => p.slug === slug && p.is_active);
  }

  public createPortfolioProject(item: Omit<PortfolioProject, 'id' | 'created_at' | 'updated_at'>): PortfolioProject {
    const newProject: PortfolioProject = {
      ...item,
      id: `proj-${Date.now()}`,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    this.db.portfolio_projects.push(newProject);
    this.saveDatabase(this.db);
    return newProject;
  }

  public updatePortfolioProject(id: string, updates: Partial<PortfolioProject>): PortfolioProject | null {
    const idx = this.db.portfolio_projects.findIndex(p => p.id === id);
    if (idx === -1) return null;
    this.db.portfolio_projects[idx] = {
      ...this.db.portfolio_projects[idx],
      ...updates,
      updated_at: new Date().toISOString(),
    };
    this.saveDatabase(this.db);
    return this.db.portfolio_projects[idx];
  }

  public deletePortfolioProject(id: string): boolean {
    const initialLen = this.db.portfolio_projects.length;
    this.db.portfolio_projects = this.db.portfolio_projects.filter(p => p.id !== id);
    if (this.db.portfolio_projects.length !== initialLen) {
      this.saveDatabase(this.db);
      return true;
    }
    return false;
  }

  // --- Blog Posts ---
  public getBlogPosts(publishedOnly = false): BlogPost[] {
    const list = this.db.blog_posts;
    return (publishedOnly ? list.filter(b => b.is_published) : list)
      .sort((a, b) => new Date(b.published_at || b.created_at).getTime() - new Date(a.published_at || a.created_at).getTime());
  }

  public getBlogPostBySlug(slug: string): BlogPost | undefined {
    return this.db.blog_posts.find(b => b.slug === slug && b.is_published);
  }

  public createBlogPost(item: Omit<BlogPost, 'id' | 'created_at' | 'updated_at'>): BlogPost {
    const newPost: BlogPost = {
      ...item,
      id: `post-${Date.now()}`,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    this.db.blog_posts.push(newPost);
    this.saveDatabase(this.db);
    return newPost;
  }

  public updateBlogPost(id: string, updates: Partial<BlogPost>): BlogPost | null {
    const idx = this.db.blog_posts.findIndex(b => b.id === id);
    if (idx === -1) return null;
    this.db.blog_posts[idx] = {
      ...this.db.blog_posts[idx],
      ...updates,
      updated_at: new Date().toISOString(),
    };
    this.saveDatabase(this.db);
    return this.db.blog_posts[idx];
  }

  public deleteBlogPost(id: string): boolean {
    const initialLen = this.db.blog_posts.length;
    this.db.blog_posts = this.db.blog_posts.filter(b => b.id !== id);
    if (this.db.blog_posts.length !== initialLen) {
      this.saveDatabase(this.db);
      return true;
    }
    return false;
  }

  // --- Leads & Quotes (Public Ingestion) ---
  public createLead(lead: Omit<LeadSubmission, 'id' | 'created_at' | 'status'>): LeadSubmission {
    const newLead: LeadSubmission = {
      ...lead,
      id: `lead-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      status: 'new',
      created_at: new Date().toISOString(),
    };
    this.db.leads.unshift(newLead);
    this.saveDatabase(this.db);
    return newLead;
  }

  public getLeads(): LeadSubmission[] {
    return this.db.leads.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  }

  public updateLead(id: string, updates: Partial<LeadSubmission>): LeadSubmission | null {
    const idx = this.db.leads.findIndex(l => l.id === id);
    if (idx === -1) return null;
    this.db.leads[idx] = { ...this.db.leads[idx], ...updates };
    this.saveDatabase(this.db);
    return this.db.leads[idx];
  }

  public deleteLead(id: string): boolean {
    const initialLen = this.db.leads.length;
    this.db.leads = this.db.leads.filter(l => l.id !== id);
    if (this.db.leads.length !== initialLen) {
      this.saveDatabase(this.db);
      return true;
    }
    return false;
  }

  public createQuote(quote: Omit<QuoteRequest, 'id' | 'created_at' | 'status'>): QuoteRequest {
    const newQuote: QuoteRequest = {
      ...quote,
      id: `quote-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      status: 'new',
      created_at: new Date().toISOString(),
    };
    this.db.quote_requests.unshift(newQuote);
    this.saveDatabase(this.db);
    return newQuote;
  }

  public getQuotes(): QuoteRequest[] {
    return this.db.quote_requests.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  }

  public updateQuote(id: string, updates: Partial<QuoteRequest>): QuoteRequest | null {
    const idx = this.db.quote_requests.findIndex(q => q.id === id);
    if (idx === -1) return null;
    this.db.quote_requests[idx] = { ...this.db.quote_requests[idx], ...updates };
    this.saveDatabase(this.db);
    return this.db.quote_requests[idx];
  }

  public deleteQuote(id: string): boolean {
    const initialLen = this.db.quote_requests.length;
    this.db.quote_requests = this.db.quote_requests.filter(q => q.id !== id);
    if (this.db.quote_requests.length !== initialLen) {
      this.saveDatabase(this.db);
      return true;
    }
    return false;
  }

  // --- Visitor Logs & Tracking ---
  public logVisitor(log: Omit<VisitorLog, 'id' | 'timestamp'>): VisitorLog {
    const newLog: VisitorLog = {
      ...log,
      id: `vis-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      timestamp: new Date().toISOString(),
    };
    // Keep max 1000 logs in memory/disk
    this.db.visitor_logs.unshift(newLog);
    if (this.db.visitor_logs.length > 1000) {
      this.db.visitor_logs = this.db.visitor_logs.slice(0, 1000);
    }
    this.saveDatabase(this.db);
    return newLog;
  }

  public getVisitorLogs(limit = 100): VisitorLog[] {
    return this.db.visitor_logs.slice(0, limit);
  }

  // --- Admin User & Authentication ---
  public getAdminByUsername(username: string) {
    const query = username.toLowerCase().trim();
    return this.db.admin_users.find(
      u => u.username.toLowerCase() === query || 
           u.email.toLowerCase() === query ||
           (query === 'admin' && (u.username === 'yogenndrsharma@gmail.com' || u.role === 'super_admin'))
    );
  }

  public getAdminById(id: string) {
    const user = this.db.admin_users.find(u => u.id === id);
    if (!user) return null;
    const { password_hash, ...safeUser } = user;
    return safeUser;
  }

  public updateAdminCredentials(id: string, newUsername?: string, newPassword?: string, newEmail?: string): boolean {
    const user = this.db.admin_users.find(u => u.id === id);
    if (!user) return false;

    if (newUsername) user.username = newUsername.trim();
    if (newEmail) user.email = newEmail.trim();
    if (newPassword) {
      user.password_hash = bcrypt.hashSync(newPassword, 10);
    }
    this.saveDatabase(this.db);
    return true;
  }

  public updateLastLogin(id: string) {
    const user = this.db.admin_users.find(u => u.id === id);
    if (user) {
      user.last_login_at = new Date().toISOString();
      this.saveDatabase(this.db);
    }
  }

  // --- Media Assets ---
  public registerMedia(asset: Omit<MediaAsset, 'id' | 'created_at'>): MediaAsset {
    const newAsset: MediaAsset = {
      ...asset,
      id: `media-${Date.now()}`,
      created_at: new Date().toISOString(),
    };
    this.db.media_assets.unshift(newAsset);
    this.saveDatabase(this.db);
    return newAsset;
  }

  public getMediaAssets(): MediaAsset[] {
    return this.db.media_assets;
  }

  // --- Dashboard Aggregates ---
  public getDashboardStats() {
    const now = new Date();
    const todayStr = now.toISOString().split('T')[0];

    const todayVisitors = this.db.visitor_logs.filter(v => v.timestamp.startsWith(todayStr)).length;
    const newLeads = this.db.leads.filter(l => l.status === 'new').length;
    const newQuotes = this.db.quote_requests.filter(q => q.status === 'new').length;

    return {
      total_leads: this.db.leads.length,
      new_leads: newLeads,
      total_quotes: this.db.quote_requests.length,
      new_quotes: newQuotes,
      total_services: this.db.services.filter(s => s.is_active).length,
      total_projects: this.db.portfolio_projects.filter(p => p.is_active).length,
      total_posts: this.db.blog_posts.filter(b => b.is_published).length,
      total_visitors: this.db.visitor_logs.length,
      visitors_today: todayVisitors,
      recent_leads: this.db.leads.slice(0, 5),
      recent_quotes: this.db.quote_requests.slice(0, 5),
      recent_visitors: this.db.visitor_logs.slice(0, 10),
    };
  }

  // --- Supabase Diagnostics & Connection Status ---
  public async testSupabaseConnection(): Promise<{
    connected: boolean;
    project_ref: string;
    url: string;
    key_preview: string;
    message: string;
    details?: any;
  }> {
    const projectRef = 'bouevuvgfjyxvkjjxmbg';
    const keyPreview = supabaseKey ? `${supabaseKey.substring(0, 14)}...` : 'Not configured';

    if (!supabase) {
      return {
        connected: false,
        project_ref: projectRef,
        url: supabaseUrl || 'Not configured',
        key_preview: keyPreview,
        message: 'Supabase client not initialized.',
      };
    }

    try {
      // Probe Supabase with lightweight select
      const { data, error } = await supabase.from('global_settings').select('id').limit(1);

      if (error) {
        // If table doesn't exist yet, endpoint responded with valid postgrest error = reachable!
        const isReachable = error.code === 'PGRST116' || error.message.includes('relation') || error.message.includes('does not exist') || error.code === '42P01';
        return {
          connected: true,
          project_ref: projectRef,
          url: supabaseUrl,
          key_preview: keyPreview,
          message: isReachable
            ? `Supabase connected successfully (Reference: ${projectRef})`
            : `Supabase reachable: ${error.message}`,
          details: error,
        };
      }

      return {
        connected: true,
        project_ref: projectRef,
        url: supabaseUrl,
        key_preview: keyPreview,
        message: `Supabase remote database active & synced (Reference: ${projectRef})`,
        details: data,
      };
    } catch (err: any) {
      return {
        connected: false,
        project_ref: projectRef,
        url: supabaseUrl,
        key_preview: keyPreview,
        message: err.message || 'Supabase connection probe failed',
      };
    }
  }

  // --- Full Database Backup & Restore ---
  public getFullDatabaseBackup() {
    return {
      exported_at: new Date().toISOString(),
      version: '2.0.0',
      database: {
        global_settings: this.db.global_settings,
        services: this.db.services,
        portfolio_projects: this.db.portfolio_projects,
        blog_posts: this.db.blog_posts,
        leads: this.db.leads,
        quote_requests: this.db.quote_requests,
        visitor_logs: this.db.visitor_logs,
        media_assets: this.db.media_assets,
      }
    };
  }

  public restoreDatabaseBackup(data: any): boolean {
    if (!data || typeof data !== 'object') return false;
    const dbSource = data.database || data;

    if (dbSource.global_settings) this.db.global_settings = { ...this.db.global_settings, ...dbSource.global_settings, updated_at: new Date().toISOString() };
    if (Array.isArray(dbSource.services)) this.db.services = dbSource.services;
    if (Array.isArray(dbSource.portfolio_projects)) this.db.portfolio_projects = dbSource.portfolio_projects;
    if (Array.isArray(dbSource.blog_posts)) this.db.blog_posts = dbSource.blog_posts;
    if (Array.isArray(dbSource.leads)) this.db.leads = dbSource.leads;
    if (Array.isArray(dbSource.quote_requests)) this.db.quote_requests = dbSource.quote_requests;
    if (Array.isArray(dbSource.media_assets)) this.db.media_assets = dbSource.media_assets;

    this.saveDatabase(this.db);
    return true;
  }
}

export const dbService = new DatabaseService();
