import { Router, Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { dbService } from './db';

export const router = Router();
const JWT_SECRET = process.env.JWT_SECRET || 'digifixx_jwt_secure_key_2026_prod';

// --- Auth Middleware ---
interface AuthRequest extends Request {
  user?: { id: string; username: string; role: string };
}

export function requireAdminAuth(req: AuthRequest, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized: Missing token' });
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as { id: string; username: string; role: string };
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Unauthorized: Invalid or expired token' });
  }
}

// Simple IP / Rate Limiter Helper
function getClientIp(req: Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string') {
    return forwarded.split(',')[0].trim();
  }
  return req.socket.remoteAddress || '127.0.0.1';
}

// ==========================================
// PUBLIC READ-ONLY ENDPOINTS
// ==========================================

// Global Settings
router.get('/public/settings', (req: Request, res: Response) => {
  try {
    const settings = dbService.getSettings();
    res.json(settings);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve site settings' });
  }
});

// Services
router.get('/public/services', (req: Request, res: Response) => {
  try {
    const services = dbService.getServices(true);
    res.json(services);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve services' });
  }
});

router.get('/public/services/:slug', (req: Request, res: Response) => {
  try {
    const service = dbService.getServiceBySlug(req.params.slug);
    if (!service) return res.status(404).json({ error: 'Service not found' });
    res.json(service);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve service' });
  }
});

// Portfolio Projects
router.get('/public/portfolio', (req: Request, res: Response) => {
  try {
    const projects = dbService.getPortfolioProjects(true);
    res.json(projects);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve portfolio' });
  }
});

router.get('/public/portfolio/:slug', (req: Request, res: Response) => {
  try {
    const project = dbService.getPortfolioBySlug(req.params.slug);
    if (!project) return res.status(404).json({ error: 'Project not found' });
    res.json(project);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve project' });
  }
});

// Blog Posts
router.get('/public/blog', (req: Request, res: Response) => {
  try {
    const posts = dbService.getBlogPosts(true);
    res.json(posts);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve blog posts' });
  }
});

router.get('/public/blog/:slug', (req: Request, res: Response) => {
  try {
    const post = dbService.getBlogPostBySlug(req.params.slug);
    if (!post) return res.status(404).json({ error: 'Blog post not found' });
    res.json(post);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve blog post' });
  }
});

// ==========================================
// PUBLIC FORM SUBMISSIONS & VISITOR TRACKING
// ==========================================

// Lead Submission (Contact Form)
router.post('/public/leads', (req: Request, res: Response) => {
  try {
    const { name, email, phone, company, service_interest, message, budget } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email, and message are required fields.' });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: 'Please enter a valid email address.' });
    }

    const ip = getClientIp(req);
    const newLead = dbService.createLead({
      name: String(name).trim(),
      email: String(email).trim().toLowerCase(),
      phone: phone ? String(phone).trim() : '',
      company: company ? String(company).trim() : '',
      service_interest: service_interest || 'General Inquiry',
      message: String(message).trim(),
      budget: budget || '',
      source: 'Contact Page Form',
      ip_address: ip,
    });

    res.status(201).json({
      success: true,
      message: 'Thank you for reaching out to DIGIFIXX. Our engineering team will review your inquiry promptly.',
      leadId: newLead.id,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to submit inquiry. Please try again.' });
  }
});

// Quote Request Submission
router.post('/public/quotes', (req: Request, res: Response) => {
  try {
    const { name, email, phone, company, project_type, budget_tier, timeline, requirements, features_needed } = req.body;
    if (!name || !email || !requirements) {
      return res.status(400).json({ error: 'Name, email, and project requirements are required.' });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: 'Please enter a valid email address.' });
    }

    const ip = getClientIp(req);
    const newQuote = dbService.createQuote({
      name: String(name).trim(),
      email: String(email).trim().toLowerCase(),
      phone: phone ? String(phone).trim() : '',
      company: company ? String(company).trim() : '',
      project_type: project_type || 'Custom Web Application',
      budget_tier: budget_tier || 'Flexible / Custom',
      timeline: timeline || 'Flexible',
      requirements: String(requirements).trim(),
      features_needed: Array.isArray(features_needed) ? features_needed : [],
      ip_address: ip,
    });

    res.status(201).json({
      success: true,
      message: 'Quote request registered successfully! DIGIFIXX technical architects will assemble your proposal.',
      quoteId: newQuote.id,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to submit quote request.' });
  }
});

// Visitor Tracker
router.post('/public/track-visitor', (req: Request, res: Response) => {
  try {
    const { page_path, referrer, duration_seconds } = req.body;
    const ip = getClientIp(req);
    const userAgent = req.headers['user-agent'] || 'Unknown Browser';

    dbService.logVisitor({
      ip_address: ip,
      user_agent: userAgent,
      page_path: page_path || '/',
      referrer: referrer || 'Direct',
      duration_seconds: Number(duration_seconds) || 0,
      created_at: new Date().toISOString(),
    });

    res.json({ tracked: true });
  } catch (error) {
    res.json({ tracked: false });
  }
});

// ==========================================
// ADMIN AUTHENTICATION
// ==========================================

router.post('/admin/login', (req: Request, res: Response) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password are required' });
    }

    const user = dbService.getAdminByUsername(username);
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const isValid = bcrypt.compareSync(password, user.password_hash);
    if (!isValid) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    dbService.updateLastLogin(user.id);

    const token = jwt.sign(
      { id: user.id, username: user.username, role: user.role },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({ error: 'Login authentication failed' });
  }
});

router.get('/admin/me', requireAdminAuth, (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ error: 'Unauthorized' });
    const user = dbService.getAdminById(req.user.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json({ user });
  } catch (error) {
    res.status(500).json({ error: 'Session validation failed' });
  }
});

router.post('/admin/change-credentials', requireAdminAuth, (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ error: 'Unauthorized' });
    const { new_username, new_password, new_email } = req.body;

    if (!new_username && !new_password && !new_email) {
      return res.status(400).json({ error: 'Provide at least one field to update' });
    }

    const success = dbService.updateAdminCredentials(req.user.id, new_username, new_password, new_email);
    if (!success) {
      return res.status(400).json({ error: 'Failed to update credentials' });
    }

    res.json({ success: true, message: 'Admin credentials updated successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to change admin credentials' });
  }
});

// ==========================================
// ADMIN 5 MAIN HUBS
// ==========================================

// HUB 1: DASHBOARD STATS
router.get('/admin/dashboard-stats', requireAdminAuth, (req: Request, res: Response) => {
  try {
    const stats = dbService.getDashboardStats();
    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: 'Failed to load dashboard metrics' });
  }
});

// HUB 1: SUPABASE CLOUD CONNECTION STATUS
router.get('/admin/supabase-status', requireAdminAuth, async (req: Request, res: Response) => {
  try {
    const status = await dbService.testSupabaseConnection();
    res.json(status);
  } catch (error: any) {
    res.status(500).json({
      connected: false,
      project_ref: 'bouevuvgfjyxvkjjxmbg',
      url: 'https://bouevuvgfjyxvkjjxmbg.supabase.co',
      message: error?.message || 'Failed to probe Supabase status',
    });
  }
});

// HUB 2: GLOBAL SETTINGS
router.get('/admin/settings', requireAdminAuth, (req: Request, res: Response) => {
  try {
    const settings = dbService.getSettings();
    res.json(settings);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch global settings' });
  }
});

router.put('/admin/settings', requireAdminAuth, (req: Request, res: Response) => {
  try {
    const updated = dbService.updateSettings(req.body);
    res.json({ success: true, settings: updated });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update global settings' });
  }
});

// HUB 3: SERVICES & PORTFOLIO

// Services CRUD
router.get('/admin/services', requireAdminAuth, (req: Request, res: Response) => {
  try {
    const services = dbService.getServices(false);
    res.json(services);
  } catch (error) {
    res.status(500).json({ error: 'Failed to load services' });
  }
});

router.post('/admin/services', requireAdminAuth, (req: Request, res: Response) => {
  try {
    const created = dbService.createService(req.body);
    res.status(201).json(created);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create service' });
  }
});

router.put('/admin/services/:id', requireAdminAuth, (req: Request, res: Response) => {
  try {
    const updated = dbService.updateService(req.params.id, req.body);
    if (!updated) return res.status(404).json({ error: 'Service not found' });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update service' });
  }
});

router.delete('/admin/services/:id', requireAdminAuth, (req: Request, res: Response) => {
  try {
    const deleted = dbService.deleteService(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Service not found' });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete service' });
  }
});

// Portfolio CRUD
router.get('/admin/portfolio', requireAdminAuth, (req: Request, res: Response) => {
  try {
    const projects = dbService.getPortfolioProjects(false);
    res.json(projects);
  } catch (error) {
    res.status(500).json({ error: 'Failed to load portfolio' });
  }
});

router.post('/admin/portfolio', requireAdminAuth, (req: Request, res: Response) => {
  try {
    const created = dbService.createPortfolioProject(req.body);
    res.status(201).json(created);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create portfolio project' });
  }
});

router.put('/admin/portfolio/:id', requireAdminAuth, (req: Request, res: Response) => {
  try {
    const updated = dbService.updatePortfolioProject(req.params.id, req.body);
    if (!updated) return res.status(404).json({ error: 'Project not found' });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update project' });
  }
});

router.delete('/admin/portfolio/:id', requireAdminAuth, (req: Request, res: Response) => {
  try {
    const deleted = dbService.deletePortfolioProject(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Project not found' });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete project' });
  }
});

// HUB 4: BLOG & CONTENT
router.get('/admin/blog', requireAdminAuth, (req: Request, res: Response) => {
  try {
    const posts = dbService.getBlogPosts(false);
    res.json(posts);
  } catch (error) {
    res.status(500).json({ error: 'Failed to load blog posts' });
  }
});

router.post('/admin/blog', requireAdminAuth, (req: Request, res: Response) => {
  try {
    const created = dbService.createBlogPost(req.body);
    res.status(201).json(created);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create blog post' });
  }
});

router.put('/admin/blog/:id', requireAdminAuth, (req: Request, res: Response) => {
  try {
    const updated = dbService.updateBlogPost(req.params.id, req.body);
    if (!updated) return res.status(404).json({ error: 'Post not found' });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update blog post' });
  }
});

router.delete('/admin/blog/:id', requireAdminAuth, (req: Request, res: Response) => {
  try {
    const deleted = dbService.deleteBlogPost(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Post not found' });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete blog post' });
  }
});

// HUB 5: LEADS & VISITORS
router.get('/admin/leads', requireAdminAuth, (req: Request, res: Response) => {
  try {
    const leads = dbService.getLeads();
    res.json(leads);
  } catch (error) {
    res.status(500).json({ error: 'Failed to load leads' });
  }
});

router.put('/admin/leads/:id', requireAdminAuth, (req: Request, res: Response) => {
  try {
    const updated = dbService.updateLead(req.params.id, req.body);
    if (!updated) return res.status(404).json({ error: 'Lead not found' });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update lead' });
  }
});

router.delete('/admin/leads/:id', requireAdminAuth, (req: Request, res: Response) => {
  try {
    const deleted = dbService.deleteLead(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Lead not found' });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete lead' });
  }
});

router.get('/admin/quotes', requireAdminAuth, (req: Request, res: Response) => {
  try {
    const quotes = dbService.getQuotes();
    res.json(quotes);
  } catch (error) {
    res.status(500).json({ error: 'Failed to load quote requests' });
  }
});

router.put('/admin/quotes/:id', requireAdminAuth, (req: Request, res: Response) => {
  try {
    const updated = dbService.updateQuote(req.params.id, req.body);
    if (!updated) return res.status(404).json({ error: 'Quote not found' });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update quote' });
  }
});

router.delete('/admin/quotes/:id', requireAdminAuth, (req: Request, res: Response) => {
  try {
    const deleted = dbService.deleteQuote(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Quote not found' });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete quote' });
  }
});

router.get('/admin/visitor-logs', requireAdminAuth, (req: Request, res: Response) => {
  try {
    const limit = Number(req.query.limit) || 100;
    const logs = dbService.getVisitorLogs(limit);
    res.json(logs);
  } catch (error) {
    res.status(500).json({ error: 'Failed to load visitor logs' });
  }
});

// DUAL MEDIA UPLOAD & CDN REGISTRATION
router.post('/admin/upload-media', requireAdminAuth, (req: Request, res: Response) => {
  try {
    const { file_name, file_url, category } = req.body;
    if (!file_url) {
      return res.status(400).json({ error: 'Image URL or CDN asset link is required' });
    }

    const asset = dbService.registerMedia({
      file_name: file_name || `asset-${Date.now()}`,
      file_url: String(file_url).trim(),
      category: category || 'general',
    });

    res.status(201).json(asset);
  } catch (error) {
    res.status(500).json({ error: 'Failed to register media asset' });
  }
});

router.get('/admin/media', requireAdminAuth, (req: Request, res: Response) => {
  try {
    const assets = dbService.getMediaAssets();
    res.json(assets);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve media library' });
  }
});
