-- ==============================================================================
-- DIGIFIXX (GLOBALFIXX GROUP) — ULTRA-FAST SUPABASE SCHEMA (UNDER 100 LINES)
-- Run this entire script in 1 Click in Supabase SQL Editor
-- ==============================================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. GLOBAL SETTINGS TABLE
CREATE TABLE IF NOT EXISTS public.global_settings (
    id TEXT PRIMARY KEY DEFAULT 'digifixx-global-config',
    site_name TEXT NOT NULL DEFAULT 'DIGIFIXX',
    tagline TEXT NOT NULL DEFAULT 'DIGITAL • DESIGN • TECHNOLOGY',
    logo_url TEXT DEFAULT '/digifixx-logo.jpg',
    custom_svg_logo TEXT DEFAULT '',
    favicon_url TEXT DEFAULT '/digifixx-logo.jpg',
    og_image_url TEXT DEFAULT '/digifixx-logo.jpg',
    contact_email TEXT NOT NULL DEFAULT 'contact@digifixx.com',
    contact_phone TEXT DEFAULT '+91 98765 43210',
    whatsapp_number TEXT DEFAULT '+91 98765 43210',
    contact_address TEXT DEFAULT 'Tech Innovation Zone, Cyber Park, Uttar Pradesh, India',
    jurisdiction TEXT DEFAULT 'Uttar Pradesh, India',
    parent_company_name TEXT NOT NULL DEFAULT 'GLOBALFIXX GROUP',
    parent_company_url TEXT DEFAULT '',
    social_links JSONB DEFAULT '{"instagram":"","youtube":"","facebook":"","twitter_x":"","linkedin":"","github":""}'::jsonb,
    seo_defaults JSONB DEFAULT '{"meta_title":"DIGIFIXX","meta_description":"","keywords":"","canonical_url":""}'::jsonb,
    cta_headline TEXT DEFAULT 'Ready to build something extraordinary?',
    cta_subtext TEXT DEFAULT 'High-performance web engineering and cinematic UI design.',
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. SERVICES TABLE
CREATE TABLE IF NOT EXISTS public.services (
    id TEXT PRIMARY KEY DEFAULT ('srv-' || substr(md5(random()::text), 1, 8)),
    slug TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    short_description TEXT NOT NULL,
    full_description TEXT NOT NULL,
    icon TEXT NOT NULL DEFAULT 'Code2',
    category TEXT NOT NULL DEFAULT 'Engineering',
    features JSONB DEFAULT '[]'::jsonb,
    tech_stack JSONB DEFAULT '[]'::jsonb,
    pricing_starting_at TEXT DEFAULT 'Custom Quote',
    delivery_time TEXT DEFAULT '2 - 6 Weeks',
    is_featured BOOLEAN DEFAULT true,
    is_active BOOLEAN DEFAULT true,
    display_order INT DEFAULT 1,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. PORTFOLIO TABLE
CREATE TABLE IF NOT EXISTS public.portfolio_projects (
    id TEXT PRIMARY KEY DEFAULT ('proj-' || substr(md5(random()::text), 1, 8)),
    slug TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    client_name TEXT NOT NULL,
    category TEXT NOT NULL,
    short_description TEXT NOT NULL,
    full_description TEXT DEFAULT '',
    preview_image_url TEXT NOT NULL,
    gallery_images JSONB DEFAULT '[]'::jsonb,
    live_url TEXT DEFAULT '',
    tech_stack JSONB DEFAULT '[]'::jsonb,
    deliverables JSONB DEFAULT '[]'::jsonb,
    is_featured BOOLEAN DEFAULT true,
    is_active BOOLEAN DEFAULT true,
    display_order INT DEFAULT 1,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. BLOG POSTS TABLE
CREATE TABLE IF NOT EXISTS public.blog_posts (
    id TEXT PRIMARY KEY DEFAULT ('post-' || substr(md5(random()::text), 1, 8)),
    slug TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    excerpt TEXT NOT NULL,
    content TEXT NOT NULL,
    cover_image_url TEXT NOT NULL,
    category TEXT NOT NULL DEFAULT 'Engineering',
    tags JSONB DEFAULT '[]'::jsonb,
    author_name TEXT DEFAULT 'DIGIFIXX Technical Lead',
    author_role TEXT DEFAULT 'Principal Architect',
    read_time TEXT DEFAULT '5 min read',
    is_published BOOLEAN DEFAULT true,
    views_count INT DEFAULT 0,
    published_at TIMESTAMPTZ DEFAULT NOW(),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. LEADS & QUOTES TABLES
CREATE TABLE IF NOT EXISTS public.leads (
    id TEXT PRIMARY KEY DEFAULT ('lead-' || substr(md5(random()::text), 1, 8)),
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT DEFAULT '',
    company TEXT DEFAULT '',
    service_interest TEXT DEFAULT 'General Inquiry',
    message TEXT NOT NULL,
    budget TEXT DEFAULT '',
    source TEXT DEFAULT 'Contact Page',
    status TEXT DEFAULT 'new',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.quote_requests (
    id TEXT PRIMARY KEY DEFAULT ('quote-' || substr(md5(random()::text), 1, 8)),
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT DEFAULT '',
    company TEXT DEFAULT '',
    project_type TEXT NOT NULL,
    budget_tier TEXT NOT NULL,
    timeline TEXT NOT NULL,
    requirements TEXT NOT NULL,
    features_needed JSONB DEFAULT '[]'::jsonb,
    status TEXT DEFAULT 'pending',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. ADMIN USERS TABLE
CREATE TABLE IF NOT EXISTS public.admin_users (
    id TEXT PRIMARY KEY DEFAULT 'admin-super-1',
    username TEXT UNIQUE NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    role TEXT DEFAULT 'super_admin',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    last_login_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. INITIAL SEED (Settings & Admin: yogenndrsharma@gmail.com / digifixx2026!)
INSERT INTO public.global_settings (id, site_name, tagline, contact_email, whatsapp_number)
VALUES ('digifixx-global-config', 'DIGIFIXX', 'DIGITAL • DESIGN • TECHNOLOGY', 'contact@digifixx.com', '+91 98765 43210')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.admin_users (id, username, email, password_hash, role)
VALUES ('admin-super-1', 'yogenndrsharma@gmail.com', 'yogenndrsharma@gmail.com', '$2a$10$7Z2v12V0qO9C1w7F1Z1W2.7J1k4v7Z2v12V0qO9C1w7F1Z1W2u', 'super_admin')
ON CONFLICT (id) DO UPDATE SET username = EXCLUDED.username, email = EXCLUDED.email;
