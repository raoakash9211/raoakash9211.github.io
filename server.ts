import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import express, { type Request, type Response, type NextFunction } from 'express';
import nodemailer from 'nodemailer';
import { createServer as createViteServer } from 'vite';

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

// Ensure local SQLite storage directory exists
const dataDir = path.resolve('data');
fs.mkdirSync(dataDir, { recursive: true });

const db = new DatabaseSync(path.join(dataDir, 'enquiries.sqlite'));
db.exec(`
  CREATE TABLE IF NOT EXISTS enquiries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    reference_id TEXT NOT NULL UNIQUE,
    name TEXT NOT NULL,
    company_name TEXT NOT NULL,
    mobile TEXT NOT NULL,
    email TEXT NOT NULL DEFAULT '',
    product_required TEXT NOT NULL,
    quantity_required TEXT NOT NULL,
    delivery_location TEXT NOT NULL,
    additional_requirements TEXT NOT NULL DEFAULT '',
    source_page TEXT NOT NULL,
    email_status TEXT NOT NULL DEFAULT 'saved_pending_smtp',
    created_at TEXT NOT NULL
  );
`);

const insertEnquiryStmt = db.prepare(`
  INSERT INTO enquiries (
    reference_id, name, company_name, mobile, email,
    product_required, quantity_required, delivery_location,
    additional_requirements, source_page, email_status, created_at
  ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
`);

const updateEmailStatusStmt = db.prepare(`
  UPDATE enquiries SET email_status = ? WHERE reference_id = ?
`);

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
  '/products/joint-pins.html': '/products/scaffolding-accessories.html',
};

// Simple sliding-window IP rate limiter for public enquiry endpoint
const ipWindowMap = new Map<string, number[]>();
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 15;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipWindowMap.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    ipWindowMap.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipWindowMap.set(ip, timestamps);
  return false;
}

function cleanStr(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  return val.replace(/[\r\n\t]+/g, ' ').trim().slice(0, maxLen);
}

function cleanMultilineStr(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  return val.replace(/\r/g, '').trim().slice(0, maxLen);
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isValidEmail(email: string): boolean {
  if (!email) return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) && email.length <= 150;
}

function normalizePhoneDigits(phone: string): string {
  return phone.replace(/[^\d]/g, '');
}

function isSafeHttpsWebhook(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '::1' ||
      host === '169.254.169.254' ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      /^172\.(1[6-9]|2\d|3[01])\./.test(host)
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

interface EnquiryRecord {
  referenceId: string;
  name: string;
  companyName: string;
  mobile: string;
  email: string;
  productRequired: string;
  quantityRequired: string;
  deliveryLocation: string;
  additionalRequirements: string;
  sourcePage: string;
  createdAt: string;
}

async function dispatchEnquiryNotification(record: EnquiryRecord): Promise<'sent' | 'webhook_sent' | 'saved_pending_smtp' | 'failed'> {
  const smtpHost = process.env.SMTP_HOST?.trim() || '';
  const smtpUser = process.env.SMTP_USER?.trim() || '';
  const smtpPass = process.env.SMTP_PASS?.trim() || '';
  const toEmail = process.env.ENQUIRY_TO_EMAIL?.trim() || 'elegantscaffoldings@gmail.com';
  const fromEmail = process.env.ENQUIRY_FROM_EMAIL?.trim() || smtpUser || toEmail;

  if (smtpHost && smtpUser && smtpPass) {
    try {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: Number(process.env.SMTP_PORT || 587),
        secure: process.env.SMTP_SECURE === 'true',
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      const safeSubjectProduct = record.productRequired.replace(/[\r\n]/g, ' ');
      const textBody = [
        `New B2B Enquiry Received — Elegant Scaffoldings`,
        `Reference ID: ${record.referenceId}`,
        `Date (UTC): ${record.createdAt}`,
        `Source Page: ${record.sourcePage}`,
        ``,
        `Name: ${record.name}`,
        `Company Name: ${record.companyName}`,
        `Mobile Number: ${record.mobile}`,
        `Email Address: ${record.email || 'Not provided'}`,
        `Product Required: ${record.productRequired}`,
        `Quantity Required: ${record.quantityRequired}`,
        `Delivery City / State: ${record.deliveryLocation}`,
        `Additional Requirements:\n${record.additionalRequirements || 'None specified'}`,
      ].join('\n');

      const htmlBody = `
        <div style="font-family:Arial,sans-serif;color:#0f172a;max-width:640px;">
          <h2 style="color:#0b1f3a;margin-bottom:8px;">New B2B Quotation Enquiry (${escapeHtml(record.referenceId)})</h2>
          <p style="font-size:13px;color:#475569;margin-top:0;">Source page: ${escapeHtml(record.sourcePage)} | Submitted: ${escapeHtml(record.createdAt)}</p>
          <table style="width:100%;border-collapse:collapse;font-size:14px;margin-top:16px;">
            <tr><td style="padding:8px;border:1px solid #e2e8f0;font-weight:bold;">Name</td><td style="padding:8px;border:1px solid #e2e8f0;">${escapeHtml(record.name)}</td></tr>
            <tr><td style="padding:8px;border:1px solid #e2e8f0;font-weight:bold;">Company Name</td><td style="padding:8px;border:1px solid #e2e8f0;">${escapeHtml(record.companyName)}</td></tr>
            <tr><td style="padding:8px;border:1px solid #e2e8f0;font-weight:bold;">Mobile Number</td><td style="padding:8px;border:1px solid #e2e8f0;">${escapeHtml(record.mobile)}</td></tr>
            <tr><td style="padding:8px;border:1px solid #e2e8f0;font-weight:bold;">Email</td><td style="padding:8px;border:1px solid #e2e8f0;">${escapeHtml(record.email || 'Not provided')}</td></tr>
            <tr><td style="padding:8px;border:1px solid #e2e8f0;font-weight:bold;">Product Required</td><td style="padding:8px;border:1px solid #e2e8f0;">${escapeHtml(record.productRequired)}</td></tr>
            <tr><td style="padding:8px;border:1px solid #e2e8f0;font-weight:bold;">Quantity Required</td><td style="padding:8px;border:1px solid #e2e8f0;">${escapeHtml(record.quantityRequired)}</td></tr>
            <tr><td style="padding:8px;border:1px solid #e2e8f0;font-weight:bold;">Delivery City / State</td><td style="padding:8px;border:1px solid #e2e8f0;">${escapeHtml(record.deliveryLocation)}</td></tr>
            <tr><td style="padding:8px;border:1px solid #e2e8f0;font-weight:bold;">Additional Requirements</td><td style="padding:8px;border:1px solid #e2e8f0;white-space:pre-line;">${escapeHtml(record.additionalRequirements || 'None specified')}</td></tr>
          </table>
        </div>
      `;

      await transporter.sendMail({
        from: `"Elegant Scaffoldings Website" <${fromEmail}>`,
        to: toEmail,
        replyTo: record.email || undefined,
        subject: `[${record.referenceId}] Quote Enquiry: ${safeSubjectProduct} — ${record.deliveryLocation}`,
        text: textBody,
        html: htmlBody,
      });

      return 'sent';
    } catch (err) {
      console.error('SMTP delivery error for enquiry', record.referenceId, err);
      return 'failed';
    }
  }

  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL?.trim() || '';
  if (webhookUrl && isSafeHttpsWebhook(webhookUrl)) {
    try {
      const resp = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(record),
        signal: AbortSignal.timeout(8000),
      });
      return resp.ok ? 'webhook_sent' : 'failed';
    } catch (err) {
      console.error('Webhook delivery error for enquiry', record.referenceId, err);
      return 'failed';
    }
  }

  return 'saved_pending_smtp';
}

async function startServer() {
  const app = express();
  app.set('trust proxy', true);
  app.disable('x-powered-by');
  app.use(express.json({ limit: '64kb' }));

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

  // Secure B2B Enquiry submission endpoint
  app.post('/api/enquiries', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        error: 'Too many enquiries submitted recently. Please call or WhatsApp our team directly.',
      });
      return;
    }

    if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
      res.status(400).json({ ok: false, error: 'Invalid request payload.' });
      return;
    }

    // Silent honeypot check for spam bots
    const honeypot = cleanStr((req.body as Record<string, unknown>).website_url, 100);
    if (honeypot) {
      res.status(200).json({ ok: true, referenceId: 'ES-RECEIVED', message: 'Enquiry received.' });
      return;
    }

    const body = req.body as Record<string, unknown>;
    const name = cleanStr(body.name, 100);
    const companyName = cleanStr(body.companyName, 150) || 'Not Specified';
    const mobile = cleanStr(body.mobile, 25);
    const email = cleanStr(body.email, 150);
    const productRequired = cleanStr(body.productRequired, 150);
    const quantityRequired = cleanStr(body.quantityRequired, 100);
    const deliveryLocation = cleanStr(body.deliveryLocation, 150);
    const additionalRequirements = cleanMultilineStr(body.additionalRequirements, 1500);
    const sourcePage = cleanStr(body.sourcePage, 200) || '/';

    if (name.length < 2) {
      res.status(400).json({ ok: false, error: 'Please enter your full name.' });
      return;
    }
    const mobileDigits = normalizePhoneDigits(mobile);
    if (mobileDigits.length < 10 || mobileDigits.length > 15) {
      res.status(400).json({ ok: false, error: 'Please enter a valid 10-digit mobile number.' });
      return;
    }
    if (!isValidEmail(email)) {
      res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
      return;
    }
    if (productRequired.length < 2) {
      res.status(400).json({ ok: false, error: 'Please select or enter the product required.' });
      return;
    }
    if (!quantityRequired) {
      res.status(400).json({ ok: false, error: 'Please enter the approximate quantity required.' });
      return;
    }
    if (deliveryLocation.length < 2) {
      res.status(400).json({ ok: false, error: 'Please enter the delivery city and state.' });
      return;
    }

    const dateStamp = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    const suffix = crypto.randomBytes(3).toString('hex').toUpperCase();
    const referenceId = `ES-${dateStamp}-${suffix}`;
    const createdAt = new Date().toISOString();

    const record: EnquiryRecord = {
      referenceId,
      name,
      companyName,
      mobile,
      email,
      productRequired,
      quantityRequired,
      deliveryLocation,
      additionalRequirements,
      sourcePage,
      createdAt,
    };

    try {
      insertEnquiryStmt.run(
        record.referenceId,
        record.name,
        record.companyName,
        record.mobile,
        record.email,
        record.productRequired,
        record.quantityRequired,
        record.deliveryLocation,
        record.additionalRequirements,
        record.sourcePage,
        'pending',
        record.createdAt
      );

      const emailStatus = await dispatchEnquiryNotification(record);
      updateEmailStatusStmt.run(emailStatus, record.referenceId);

      const waDigits = (process.env.WHATSAPP_NUMBER || '917056400331').replace(/[^\d]/g, '');
      const waText = [
        `Hello Elegant Scaffoldings, I submitted a quote enquiry (Ref: ${record.referenceId}).`,
        `Name: ${record.name}`,
        `Company: ${record.companyName}`,
        `Product: ${record.productRequired}`,
        `Quantity: ${record.quantityRequired}`,
        `Delivery Location: ${record.deliveryLocation}`,
        record.additionalRequirements ? `Notes: ${record.additionalRequirements}` : '',
      ]
        .filter(Boolean)
        .join('\n');

      res.status(201).json({
        ok: true,
        referenceId: record.referenceId,
        emailDispatched: emailStatus === 'sent' || emailStatus === 'webhook_sent',
        whatsappUrl: `https://wa.me/${waDigits}?text=${encodeURIComponent(waText)}`,
        message: 'Thank you. Your quotation enquiry has been recorded with our sales team.',
      });
    } catch (err) {
      console.error('Database failure saving enquiry:', err);
      res.status(500).json({
        ok: false,
        error: 'Unable to save your enquiry right now. Please connect with us on WhatsApp or phone.',
      });
    }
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
