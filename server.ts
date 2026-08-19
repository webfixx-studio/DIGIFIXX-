import express, { Request, Response } from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { router as apiRouter } from './server/routes';
import { dbService } from './server/db';

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Basic security & parsing middleware
  app.use(express.json({ limit: '15mb' }));
  app.use(express.urlencoded({ extended: true, limit: '15mb' }));

  // Dynamic Sitemap.xml Generator for Search Engine & LLM Crawlers
  app.get('/sitemap.xml', (req: Request, res: Response) => {
    try {
      const settings = dbService.getSettings();
      const services = dbService.getServices(true);
      const portfolio = dbService.getPortfolioProjects(true);
      const posts = dbService.getBlogPosts(true);

      const baseUrl = settings.seo_defaults.canonical_url || 'https://digifixx.com';
      const today = new Date().toISOString().split('T')[0];

      let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
      xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;

      // Static Core Pages
      const corePages = [
        { url: '', priority: '1.0', changefreq: 'daily' },
        { url: '/services', priority: '0.9', changefreq: 'weekly' },
        { url: '/portfolio', priority: '0.9', changefreq: 'weekly' },
        { url: '/cloud-hosting', priority: '0.85', changefreq: 'weekly' },
        { url: '/about', priority: '0.8', changefreq: 'monthly' },
        { url: '/blog', priority: '0.85', changefreq: 'daily' },
        { url: '/contact', priority: '0.8', changefreq: 'monthly' },
        { url: '/get-quote', priority: '0.95', changefreq: 'weekly' },
        { url: '/privacy-policy', priority: '0.3', changefreq: 'yearly' },
        { url: '/terms-conditions', priority: '0.3', changefreq: 'yearly' },
      ];

      corePages.forEach((p) => {
        xml += `  <url>\n    <loc>${baseUrl}${p.url}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${p.changefreq}</changefreq>\n    <priority>${p.priority}</priority>\n  </url>\n`;
      });

      // Dynamic Services
      services.forEach((s) => {
        xml += `  <url>\n    <loc>${baseUrl}/services/${s.slug}</loc>\n    <lastmod>${s.updated_at.split('T')[0]}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.85</priority>\n  </url>\n`;
      });

      // Dynamic Portfolio
      portfolio.forEach((p) => {
        xml += `  <url>\n    <loc>${baseUrl}/portfolio/${p.slug}</loc>\n    <lastmod>${p.updated_at.split('T')[0]}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>\n`;
      });

      // Dynamic Blog Posts
      posts.forEach((b) => {
        xml += `  <url>\n    <loc>${baseUrl}/blog/${b.slug}</loc>\n    <lastmod>${(b.published_at || b.updated_at).split('T')[0]}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.75</priority>\n  </url>\n`;
      });

      xml += `</urlset>`;

      res.header('Content-Type', 'application/xml');
      res.send(xml);
    } catch (err) {
      res.status(500).send('Error generating sitemap');
    }
  });

  // Dynamic Robots.txt
  app.get('/robots.txt', (req: Request, res: Response) => {
    const settings = dbService.getSettings();
    const baseUrl = settings.seo_defaults.canonical_url || 'https://digifixx.com';
    const content = `User-agent: *\nAllow: /\nDisallow: /api/admin/\n\nSitemap: ${baseUrl}/sitemap.xml\n`;
    res.header('Content-Type', 'text/plain');
    res.send(content);
  });

  // Mount API Router
  app.use('/api', apiRouter);

  // Health check
  app.get('/api/health', (req: Request, res: Response) => {
    res.json({
      status: 'ok',
      brand: 'DIGIFIXX',
      parent_group: 'GLOBALFIXX GROUP',
      timestamp: new Date().toISOString(),
      supabase_synced: Boolean(process.env.SUPABASE_URL),
    });
  });

  // Vite integration (Development vs Production static)
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true, host: '0.0.0.0', port: 3000 },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[DIGIFIXX Platform] Server active on http://0.0.0.0:${PORT}`);
  });
}

startServer();
