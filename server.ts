import path from 'node:path';
import express, { type Request, type Response, type NextFunction } from 'express';
import { createServer as createViteServer } from 'vite';

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

// Legacy / alternate path 301 redirects to preserve rankings
const LEGACY_301_REDIRECTS: Record<string, string> = {
  '/about': '/about-us.html',
  '/about-us': '/about-us.html',
  '/products': '/products.html',
  '/manufacturing': '/manufacturing.html',
  '/blog': '/blog.html',
  '/contact': '/contact-us.html',
  '/contact-us': '/contact-us.html',
  '/privacy-policy': '/privacy-policy.html',
  '/terms-and-conditions': '/terms-and-conditions.html',
  '/products/ms-shuttering-plates.html': '/products/shuttering-plates.html',
  '/products/cuplock-scaffolding.html': '/products/cuplock-vertical.html',
  '/products/scaffolding-standards.html': '/products/cuplock-vertical.html',
  '/products/scaffolding-ledgers.html': '/products/cuplock-horizontal-ledger.html',
  '/products/adjustable-prop-jacks.html': '/products/adjustable-steel-prop.html',
  '/products/u-jacks.html': '/products/scaffolding-u-jack.html',
  '/products/base-jacks.html': '/products/scaffolding-base-jack.html',
  '/products/ms-channels.html': '/products/shuttering-channel.html',
  '/products/ms-challi-walkway.html': '/products/walkway-plank-chali.html',
  '/products/joint-pins.html': '/products/scaffolding-joint-pin.html',
};

async function startServer() {
  const app = express();
  app.set('trust proxy', true);
  app.disable('x-powered-by');

  // Basic security headers for HTML/API responses
  app.use((_req: Request, res: Response, next: NextFunction) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  // Health endpoint
  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  // 301 SEO Redirects for legacy / extensionless URLs
  app.use((req: Request, res: Response, next: NextFunction) => {
    const cleanPath = req.path.length > 1 && req.path.endsWith('/') ? req.path.slice(0, -1) : req.path;
    const target = LEGACY_301_REDIRECTS[cleanPath];
    if (target) {
      res.redirect(301, target);
      return;
    }
    next();
  });

  if (!isProduction) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'mpa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve('dist');
    app.use(express.static(distDir, { extensions: ['html'] }));
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Elegant Scaffoldings server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
