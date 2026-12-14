import fs from 'fs';
import {
  company,
  buildWhatsAppUrl,
  trustHighlights,
  whyChoosePoints,
  manufacturingSlots,
  testimonialSlots,
  siteRating,
  products,
  allProductPages,
  blogArticles,
} from './site-data.mjs';
import { locationPages } from './seo-locations.mjs';
import { industryPages } from './seo-industries.mjs';
import { buyerIntentPages } from './seo-buyer-intent.mjs';
import { generateSeoExpansionPages, getAllSeoSitemapPaths } from './build-seo-pages.mjs';

fs.mkdirSync('products', { recursive: true });
fs.mkdirSync('blog', { recursive: true });

function webpPath(relPath) {
  return relPath.replace(/\.(jpe?g|png)$/i, '.webp');
}

function pictureHtml(prefix, relPath, alt, { className = '', style = '', eager = false } = {}) {
  const webp = `${prefix}${webpPath(relPath)}`;
  const fallback = `${prefix}${relPath}`;
  const loadingAttr = eager ? 'fetchpriority="high"' : 'loading="lazy"';
  const classAttr = className ? ` class="${className}"` : '';
  const styleAttr = style ? ` style="${style}"` : '';
  return `<picture><source srcset="${webp}" type="image/webp" /><img src="${fallback}" alt="${alt}" referrerpolicy="no-referrer" decoding="async" ${loadingAttr}${classAttr}${styleAttr} /></picture>`;
}

function brandSvg(inverted = false) {
  const bg = inverted ? '#FFFFFF' : '#0B1F3A';
  const fg = inverted ? '#0B1F3A' : '#FFFFFF';
  const accent = '#C84409';
  return `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" class="brand-mark" aria-hidden="true">
    <rect width="40" height="40" rx="4" fill="${bg}"/>
    <path d="M13 11.5H27M13 20H24.5M13 28.5H27M13 11.5V28.5" stroke="${fg}" stroke-width="2.5" stroke-linecap="square"/>
    <rect x="26" y="18.75" width="3" height="2.5" fill="${accent}"/>
  </svg>`;
}

function schematicSvg(type, label) {
  let inner = '';
  if (type === 'shuttering-plate') {
    inner = `<g stroke="#0B1F3A" stroke-width="2"><rect x="48" y="34" width="224" height="148" fill="#FFFFFF"/><rect x="56" y="42" width="208" height="132" stroke="#475569" stroke-width="1.5"/><line x1="160" y1="42" x2="160" y2="174" stroke="#64748B" stroke-width="1.5"/><line x1="56" y1="108" x2="264" y2="108" stroke="#64748B" stroke-width="1.5"/><circle cx="64" cy="50" r="2.5" fill="#C84409"/><circle cx="256" cy="50" r="2.5" fill="#C84409"/><circle cx="64" cy="166" r="2.5" fill="#C84409"/><circle cx="256" cy="166" r="2.5" fill="#C84409"/></g>`;
  } else if (type === 'prop-jack') {
    inner = `<g stroke="#0B1F3A" stroke-width="2"><rect x="122" y="24" width="76" height="7" fill="#FFFFFF"/><rect x="150" y="31" width="20" height="78" fill="#E2E8F0"/><circle cx="160" cy="48" r="2" fill="#0B1F3A"/><circle cx="160" cy="64" r="2" fill="#0B1F3A"/><circle cx="160" cy="80" r="2" fill="#0B1F3A"/><rect x="138" y="102" width="44" height="16" fill="#C84409"/><path d="M182 110 H202 V126" stroke="#0B1F3A" stroke-width="2.5" stroke-linecap="round"/><line x1="136" y1="96" x2="184" y2="96" stroke="#334155" stroke-width="2"/><rect x="145" y="118" width="30" height="72" fill="#FFFFFF"/><rect x="122" y="190" width="76" height="8" fill="#FFFFFF"/></g>`;
  } else if (type === 'standard') {
    inner = `<g stroke="#0B1F3A" stroke-width="2"><rect x="150" y="20" width="20" height="178" fill="#FFFFFF"/><rect x="153" y="10" width="14" height="10" fill="#CBD5E1"/>${[50, 95, 140, 180].map((y) => `<path d="M140 ${y} H180 L175 ${y + 10} H145 Z" fill="#0B1F3A"/><path d="M140 ${y + 20} H180 L175 ${y + 11} H145 Z" fill="#C84409"/>`).join('')}</g>`;
  } else if (type === 'ledger') {
    inner = `<g stroke="#0B1F3A" stroke-width="2"><rect x="52" y="100" width="216" height="18" fill="#FFFFFF"/><path d="M32 95 H52 V123 H32 L26 116 V102 Z" fill="#C84409"/><path d="M268 95 H288 L294 102 V116 L288 123 H268 Z" fill="#C84409"/><line x1="32" y1="148" x2="288" y2="148" stroke="#64748B" stroke-width="1.25" stroke-dasharray="4 3"/></g>`;
  } else if (type === 'u-jack') {
    inner = `<g stroke="#0B1F3A" stroke-width="2"><path d="M114 34 V82 H206 V34 H194 V70 H126 V34 Z" fill="#FFFFFF"/><rect x="148" y="82" width="24" height="114" fill="#E2E8F0"/><rect x="132" y="128" width="56" height="16" fill="#C84409"/><circle cx="126" cy="136" r="6" fill="#FFFFFF"/><circle cx="194" cy="136" r="6" fill="#FFFFFF"/></g>`;
  } else if (type === 'base-jack') {
    inner = `<g stroke="#0B1F3A" stroke-width="2"><rect x="148" y="34" width="24" height="148" fill="#E2E8F0"/><rect x="132" y="116" width="56" height="16" fill="#C84409"/><circle cx="126" cy="124" r="6" fill="#FFFFFF"/><circle cx="194" cy="124" r="6" fill="#FFFFFF"/><rect x="98" y="182" width="124" height="12" fill="#FFFFFF"/><circle cx="112" cy="188" r="2.5" fill="#0B1F3A"/><circle cx="208" cy="188" r="2.5" fill="#0B1F3A"/></g>`;
  } else if (type === 'ms-channel') {
    inner = `<g stroke="#0B1F3A" stroke-width="2"><path d="M46 140 L108 60 H264 L202 140 Z" fill="#FFFFFF"/><path d="M46 140 V168 H74 V152 H184 V168 H202 V140" fill="#CBD5E1"/><path d="M202 140 L264 60 V88 L202 168 Z" fill="#94A3B8"/></g>`;
  } else if (type === 'column-farma') {
    inner = `<g stroke="#0B1F3A" stroke-width="2"><rect x="108" y="24" width="60" height="172" fill="#FFFFFF"/><path d="M168 24 L212 40 V212 L168 196 Z" fill="#E2E8F0"/><line x1="108" y1="80" x2="168" y2="80" stroke="#475569" stroke-width="1.5"/><line x1="108" y1="140" x2="168" y2="140" stroke="#475569" stroke-width="1.5"/></g>`;
  } else if (type === 'ms-challi') {
    inner = `<g stroke="#0B1F3A" stroke-width="2"><rect x="42" y="72" width="236" height="72" fill="#FFFFFF"/><rect x="42" y="144" width="236" height="14" fill="#CBD5E1"/>${[64, 92, 120, 148, 176, 204, 232, 256].map((x) => `<circle cx="${x}" cy="92" r="3" fill="#334155" stroke="none"/><circle cx="${x}" cy="108" r="3" fill="#334155" stroke="none"/><circle cx="${x}" cy="124" r="3" fill="#334155" stroke="none"/>`).join('')}</g>`;
  } else if (type === 'ms-pipe') {
    inner = `<g stroke="#0B1F3A" stroke-width="2"><rect x="48" y="68" width="132" height="13" rx="2" fill="#FFFFFF"/><ellipse cx="48" cy="74.5" rx="4" ry="6.5" fill="#CBD5E1"/><ellipse cx="180" cy="74.5" rx="4" ry="6.5" fill="#E2E8F0"/><rect x="48" y="102" width="224" height="13" rx="2" fill="#FFFFFF"/><ellipse cx="48" cy="108.5" rx="4" ry="6.5" fill="#CBD5E1"/><ellipse cx="272" cy="108.5" rx="4" ry="6.5" fill="#E2E8F0"/><line x1="48" y1="142" x2="180" y2="142" stroke="#C84409" stroke-width="1.5" stroke-dasharray="4 3"/><line x1="48" y1="162" x2="272" y2="162" stroke="#0B1F3A" stroke-width="1.5" stroke-dasharray="4 3"/></g>`;
  } else {
    inner = `<g stroke="#0B1F3A" stroke-width="2"><circle cx="102" cy="94" r="28" fill="#FFFFFF"/><circle cx="102" cy="94" r="14" fill="#E2E8F0"/><circle cx="102" cy="142" r="24" fill="#FFFFFF"/><circle cx="102" cy="142" r="11" fill="#E2E8F0"/><rect x="172" y="106" width="106" height="10" fill="#CBD5E1"/><path d="M210 86 L222 98 V124 L210 136 L198 124 V98 Z" fill="#C84409"/><rect x="242" y="96" width="12" height="30" fill="#FFFFFF"/></g>`;
  }

  return `<div class="blueprint-box" role="img" aria-label="${label} engineering elevation schematic">
    <svg viewBox="0 0 320 220" fill="none" xmlns="http://www.w3.org/2000/svg">${inner}</svg>
    <div class="blueprint-caption">Engineering Elevation &middot; Custom Dimensions on Enquiry</div>
  </div>`;
}

function manufacturingSlotHtml(slot, prefix = './') {
  if (slot.photoSrc) {
    return `<figure class="card" style="margin:0;">
      <div class="card-media">${pictureHtml(prefix, slot.photoSrc, `${slot.title} — ${company.name}`)}</div>
      <figcaption style="padding:1.125rem;">
        <p class="card-meta">Production Stage ${slot.id}</p>
        <h3 style="margin-top:0.25rem;font-size:1rem;font-weight:700;">${slot.title}</h3>
        <p style="margin-top:0.375rem;font-size:0.8125rem;color:#475569;">${slot.processNote}</p>
      </figcaption>
    </figure>`;
  }
  return `<div class="card" style="margin:0;">
    <div class="facility-slot">
      <div class="facility-top">
        <span>SLOT ${slot.id}</span>
        <span>${slot.title.toUpperCase()}</span>
      </div>
      <div class="facility-center">
        <div class="facility-icon-box" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="M21 15l-5-5L5 20"/></svg>
        </div>
        <p style="font-size:0.8125rem;font-weight:600;color:#0b1f3a;">Genuine Company Photo Slot</p>
        <p style="margin-top:0.25rem;font-size:0.75rem;color:#475569;">${slot.caption}</p>
      </div>
      <div class="facility-bottom">
        <span>Path: ${slot.slotPath}</span>
        <span>Editable</span>
      </div>
    </div>
    <div style="padding:1rem 1.25rem;">
      <h3 style="font-size:1rem;font-weight:700;">${slot.title}</h3>
      <p style="margin-top:0.375rem;font-size:0.8125rem;color:#475569;">${slot.processNote}</p>
    </div>
  </div>`;
}

function productCardHtml(p, prefix, filterAttrs = false) {
  const attrs = filterAttrs
    ? ` data-product-card data-category="${p.category}" data-search="${p.name} ${p.shortName} ${p.category} ${p.short}"`
    : '';
  const waUrl = buildWhatsAppUrl(p.name);
  return `<article class="card card-interactive"${attrs}>
    <a href="${prefix}products/${p.slug}.html" class="card-media card-media-product" aria-label="View details for ${p.name}">
      ${pictureHtml(prefix, p.image, p.imageAlt)}
    </a>
    <div class="card-body">
      <p class="card-meta">${p.category}</p>
      <h3 class="card-title"><a href="${prefix}products/${p.slug}.html">${p.name}</a></h3>
      <p class="card-text">${p.short}</p>
      <div class="card-footer">
        <a href="${prefix}products/${p.slug}.html" class="text-link">View Details &rarr;</a>
        <a href="${waUrl}" target="_blank" rel="noopener noreferrer" data-product="${p.name}" class="btn btn-accent btn-sm">WhatsApp</a>
      </div>
    </div>
  </article>`;
}

function ratingBadgeHtml({ dark = false, linkHref = '#customer-reviews' } = {}) {
  const starSvg = '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>';
  return `<a href="${linkHref}" class="rating-inline${dark ? ' rating-inline-dark' : ''}" aria-label="Rated ${siteRating.ratingValue} out of ${siteRating.bestRating} from ${siteRating.reviewCount} customer reviews">
    <span class="rating-score">${siteRating.ratingValue}</span>
    <span class="rating-stars" aria-hidden="true">${starSvg.repeat(5)}</span>
    <span class="rating-count">(${siteRating.reviewCount} Customer Reviews)</span>
  </a>`;
}

function productRatingFields() {
  return {
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: siteRating.ratingValue,
      bestRating: siteRating.bestRating,
      worstRating: siteRating.worstRating,
      ratingCount: siteRating.ratingCount,
      reviewCount: siteRating.reviewCount,
    },
    review: testimonialSlots.map((t) => ({
      '@type': 'Review',
      author: { '@type': 'Person', name: t.reviewerName },
      datePublished: t.publishedIso,
      reviewRating: {
        '@type': 'Rating',
        ratingValue: t.rating || '5',
        bestRating: siteRating.bestRating,
        worstRating: siteRating.worstRating,
      },
      reviewBody: t.quote,
    })),
  };
}

function productSchemaJsonLd({
  name,
  description,
  url,
  image,
  category = '',
  sku = '',
  mpn = '',
  material = '',
}) {
  const obj = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name,
    description,
    url,
    image: [`${company.siteUrl}/${image}`],
    brand: { '@type': 'Brand', name: company.name },
    manufacturer: {
      '@type': 'Organization',
      name: company.name,
      url: `${company.siteUrl}/index.html`,
    },
    ...productRatingFields(),
  };
  if (category) obj.category = category;
  if (sku) obj.sku = sku;
  if (mpn) obj.mpn = mpn;
  if (material) obj.material = material;
  return obj;
}

function faqSchemaJsonLd(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(([q, a]) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: a,
      },
    })),
  };
}

function faqSectionHtml(faqs, heading, bgClass = 'bg-white') {
  return `<section class="section ${bgClass} border-b" aria-label="${heading}">
        <div class="container" style="max-width:56rem;">
          <h2 style="font-size:1.5rem;font-weight:700;margin-bottom:1.5rem;">${heading}</h2>
          <div class="faq-list">
            ${faqs.map(([q, a], idx) => `<div class="faq-item${idx === 0 ? ' open' : ''}">
              <button type="button" class="faq-trigger" data-faq-trigger aria-expanded="${idx === 0}">
                <span>${q}</span>
                <svg class="faq-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
              </button>
              <div class="faq-answer">${a}</div>
            </div>`).join('\n            ')}
          </div>
        </div>
      </section>`;
}

function compactTestimonialsSection(subjectLabel = 'Scaffolding & Shuttering') {
  return `<section id="customer-reviews" class="section bg-light border-b" aria-label="Customer Reviews">
        <div class="container">
          <div class="section-header-row" style="margin-bottom:1.75rem;">
            <div>
              <p class="kicker">Client Rating &amp; Reviews</p>
              <h2 style="font-size:1.375rem;font-weight:700;">Verified Contractor &amp; Buyer Feedback &mdash; ${subjectLabel}</h2>
            </div>
            ${ratingBadgeHtml({ dark: false, linkHref: '#customer-reviews' })}
          </div>
          <div class="grid-3">
            ${testimonialSlots.map((t) => `<article class="card" style="padding:1.375rem;background:#ffffff;">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:0.75rem;">
                <p style="font-size:0.75rem;font-weight:600;color:#c84409;">${t.clientType}</p>
                <span class="rating-stars" aria-label="${t.rating || '5'} out of 5 rating">
                  ${'<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>'.repeat(5)}
                </span>
              </div>
              <p style="margin-top:0.75rem;font-size:0.875rem;color:#334155;line-height:1.6;flex:1;">&ldquo;${t.quote}&rdquo;</p>
              <div style="margin-top:1rem;padding-top:0.75rem;border-top:1px solid #e2e8f0;">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;">
                  <p style="font-size:0.8125rem;font-weight:700;color:#0b1f3a;">${t.reviewerName}</p>
                  <time datetime="${t.publishedIso}" style="font-size:0.75rem;color:#64748b;">${t.publishedDate}</time>
                </div>
                <p style="margin-top:0.125rem;font-size:0.75rem;color:#64748b;">${t.reviewerRole}</p>
              </div>
            </article>`).join('\n            ')}
          </div>
        </div>
      </section>`;
}

function directContactCtaSection(prefix, productName = '', quoteSection = null) {
  const waCta = buildWhatsAppUrl(productName);
  const heading = quoteSection?.heading
    ? quoteSection.heading
    : productName
      ? `Direct Orders &amp; Quotations for ${productName}`
      : 'Looking for Reliable Scaffolding &amp; Shuttering Materials?';
  const lead = quoteSection?.lead
    ? quoteSection.lead
    : productName
      ? `Connect directly with our Gurgaon sales desk on WhatsApp, phone, or email for sizing details, stock availability, and bulk pricing on ${productName}.`
      : 'Connect directly with our Gurgaon sales desk via WhatsApp, phone call, or email to discuss product specifications, bulk orders, and pan-India delivery.';
  const noteHtml = quoteSection?.note
    ? `<p style="margin-top:0.5rem;font-size:0.875rem;color:#475569;">${quoteSection.note}</p>`
    : '';

  return `<section id="contact-section" class="section bg-light border-t border-b" aria-labelledby="direct-contact-heading">
    <div class="container grid-split-12" style="align-items:center;">
      <div class="col-span-6">
        <p class="kicker">Direct Factory Contact &middot; ${company.locationShort}</p>
        <h2 id="direct-contact-heading" class="section-title text-balance">${heading}</h2>
        <p class="section-lead">${lead}</p>
        ${noteHtml}
        <div style="margin-top:1.5rem;display:flex;flex-direction:column;gap:0.5rem;font-size:0.9375rem;">
          <p><strong style="color:#0b1f3a;">Phone / WhatsApp:</strong> <a href="${company.phoneHref}" class="tabular-nums text-link">${company.phoneDisplay}</a></p>
          <p><strong style="color:#0b1f3a;">Email:</strong> <a href="${company.emailHref}" class="text-link">${company.email}</a></p>
          <p><strong style="color:#0b1f3a;">Supply Market:</strong> ${company.market} from ${company.locationShort}</p>
        </div>
      </div>
      <div class="col-span-6">
        <div class="card" style="padding:2rem;background:#ffffff;">
          <h3 style="font-size:1.25rem;font-weight:700;">Contact ${company.name} Directly</h3>
          <p style="margin-top:0.375rem;font-size:0.875rem;color:#475569;">Instant access via WhatsApp, phone call, or email &mdash; bulk orders and custom dimensions welcome.</p>
          <div style="margin-top:1.5rem;display:flex;flex-direction:column;gap:0.75rem;">
            <a href="${waCta}" target="_blank" rel="noopener noreferrer"${productName ? ` data-product="${productName}"` : ''} class="btn btn-accent btn-lg" style="width:100%;">WhatsApp Now</a>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.75rem;">
              <a href="${company.phoneHref}" class="btn btn-primary btn-lg tabular-nums">Call Now</a>
              <a href="${company.emailHref}" class="btn btn-outline btn-lg">Email Us</a>
            </div>
            <a href="${prefix}${company.catalogueFile}" download="${company.catalogueFile}" class="btn btn-outline" style="width:100%;">Download Product Catalogue (PDF)</a>
          </div>
        </div>
      </div>
    </div>
  </section>`;
}

function pageShell({
  prefix,
  activeNav,
  canonicalPath = '',
  ogImage = 'assets/images/hero_scaffolding_structure_1796264699377.jpg',
  title,
  description,
  ogType = 'website',
  jsonLd = null,
  productContextName = '',
  content,
}) {
  const canonicalUrl = canonicalPath ? `${company.siteUrl}/${canonicalPath}` : `${company.siteUrl}/`;
  const ogImageUrl = `${company.siteUrl}/${ogImage}`;
  const navItems = [
    { key: 'home', label: 'Home', href: `${prefix}index.html` },
    { key: 'about', label: 'About Us', href: `${prefix}about-us.html` },
    { key: 'products', label: 'Products', href: `${prefix}products.html` },
    { key: 'manufacturing', label: 'Manufacturing', href: `${prefix}manufacturing.html` },
    { key: 'blog', label: 'Blog', href: `${prefix}blog.html` },
    { key: 'contact', label: 'Contact Us', href: `${prefix}contact-us.html` },
  ];

  const navLinksHtml = navItems
    .map((n) => `<a href="${n.href}" class="${n.key === activeNav ? 'active' : ''}">${n.label}</a>`)
    .join('\n          ');

  const ldScript = jsonLd
    ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd])
        .map((obj) => `<script type="application/ld+json">${JSON.stringify(obj)}</script>`)
        .join('\n    ')
    : '';

  const pageWaUrl = buildWhatsAppUrl(productContextName);

  const ga4Snippet = company.ga4MeasurementId
    ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${company.ga4MeasurementId}"></script>
    <script>gtag('config', '${company.ga4MeasurementId}');</script>`
    : '';

  const gscMeta = company.gscMetaContent
    ? `<meta name="google-site-verification" content="${company.gscMetaContent}" />`
    : '';

  return `<!doctype html>
<html lang="en">
  <head>
    <script async src="https://www.googletagmanager.com/gtm.js?id=${company.gtmId}"></script>
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
    </script>
    ${ga4Snippet}
    ${gscMeta}
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${title}</title>
    <meta name="description" content="${description}" />
    <link rel="canonical" href="${canonicalUrl}" />
    <meta property="og:type" content="${ogType}" />
    <meta property="og:site_name" content="${company.name}" />
    <meta property="og:url" content="${canonicalUrl}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:image" content="${ogImageUrl}" />
    <meta name="thumbnail" content="${ogImageUrl}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />
    <meta name="twitter:image" content="${ogImageUrl}" />
    <link rel="icon" type="image/svg+xml" href="${prefix}assets/favicon.svg" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@500;600;700;800&family=Public+Sans:wght@400;500;600&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="${prefix}css/styles.css" />
    ${ldScript}
  </head>
  <body>
    <header class="site-header">
      <div class="container header-inner">
        <a href="${prefix}index.html" class="brand-link">
          ${brandSvg(false)}
          <span class="brand-name">${company.name}</span>
        </a>
        <nav class="desktop-nav" aria-label="Primary Navigation">
          ${navLinksHtml}
        </nav>
        <div class="header-actions">
          <a href="${pageWaUrl}" target="_blank" rel="noopener noreferrer"${productContextName ? ` data-product="${productContextName}"` : ''} class="header-icon-btn header-wa-icon" aria-label="WhatsApp Enquiry (${company.phoneDisplay})" title="WhatsApp Enquiry: ${company.phoneDisplay}">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 2C6.477 2 2 6.365 2 11.75c0 1.89.552 3.655 1.506 5.154L2.4 21.6l4.866-1.26A10.11 10.11 0 0 0 12 21.5c5.523 0 10-4.365 10-9.75S17.523 2 12 2Z" fill="#16A34A"/>
              <path d="M9.45 7.95c-.22-.48-.45-.49-.66-.5h-.56c-.2 0-.52.07-.79.37-.27.3-1.03 1-1.03 2.45 0 1.44 1.06 2.84 1.2 3.03.15.2 2.04 3.24 5.03 4.41 2.49.98 2.99.78 3.53.73.54-.05 1.74-.7 1.99-1.39.24-.68.24-1.27.17-1.39-.07-.12-.27-.2-.57-.35-.3-.15-1.74-.85-2.01-.95-.27-.1-.47-.15-.66.15-.2.3-.76.95-.94 1.14-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.46-.88-.78-1.48-1.74-1.65-2.04-.17-.3-.02-.46.13-.6.13-.14.3-.35.44-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.65-1.58-.91-2.16Z" fill="#FFFFFF"/>
            </svg>
          </a>
          <button type="button" id="mobile-menu-toggle" class="menu-toggle" aria-expanded="false" aria-label="Toggle navigation menu">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
          </button>
        </div>
      </div>
      <div id="mobile-drawer" class="mobile-drawer">
        <nav class="mobile-nav-links" aria-label="Mobile Navigation">
          ${navLinksHtml}
        </nav>
        <div class="mobile-drawer-actions">
          <div class="mobile-drawer-row">
            <a href="${company.phoneHref}" class="btn btn-primary btn-sm tabular-nums">Call ${company.phoneRaw}</a>
            <a href="${pageWaUrl}" target="_blank" rel="noopener noreferrer"${productContextName ? ` data-product="${productContextName}"` : ''} class="btn btn-accent btn-sm">WhatsApp</a>
          </div>
          <a href="${company.emailHref}" class="btn btn-outline btn-sm" style="width:100%;">Email Us: ${company.email}</a>
        </div>
      </div>
    </header>

    <main>
${content}
    </main>

    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div>
            <a href="${prefix}index.html" class="brand-link">
              ${brandSvg(true)}
              <span class="brand-name" style="color:#ffffff;">${company.name}</span>
            </a>
            <p style="margin-top:1rem;font-size:0.875rem;color:#cbd5e1;max-width:22rem;">
              Manufacturer and bulk supplier of Cuplock scaffolding, adjustable prop jacks, shuttering plates, C channels, and scaffolding accessories in ${company.locationShort}. Serving builders, contractors, and EPC firms across ${company.market}.
            </p>
            <p style="margin-top:0.875rem;font-size:0.75rem;color:#94a3b8;">Location: ${company.factoryAddress}</p>
          </div>
          <div>
            <h3 class="footer-heading">Quick Links</h3>
            <ul class="footer-links">
              <li><a href="${prefix}index.html">Home</a></li>
              <li><a href="${prefix}about-us.html">About Us</a></li>
              <li><a href="${prefix}products.html">Products</a></li>
              <li><a href="${prefix}manufacturing.html">Manufacturing</a></li>
              <li><a href="${prefix}locations.html">Supply Locations</a></li>
              <li><a href="${prefix}industries.html">Industries &amp; Supply</a></li>
              <li><a href="${prefix}blog.html">Blog</a></li>
              <li><a href="${prefix}contact-us.html">Contact Us</a></li>
              <li><a href="${prefix}${company.catalogueFile}" download="${company.catalogueFile}">Download Catalogue</a></li>
            </ul>
          </div>
          <div>
            <h3 class="footer-heading">Product Links</h3>
            <ul class="footer-links">
              ${products.map((p) => `<li><a href="${prefix}products/${p.slug}.html">${p.shortName}</a></li>`).join('\n              ')}
              <li><a href="${prefix}products.html" style="color:#ffffff;font-weight:600;text-decoration:underline;text-underline-offset:4px;">View All ${products.length} Products</a></li>
            </ul>
          </div>
          <div>
            <h3 class="footer-heading">Contact &amp; Legal</h3>
            <div style="display:flex;flex-direction:column;gap:0.55rem;font-size:0.875rem;">
              <a href="${company.phoneHref}" class="tabular-nums" style="color:#ffffff;font-weight:600;">Call Now: ${company.phoneDisplay}</a>
              <a href="${pageWaUrl}" target="_blank" rel="noopener noreferrer"${productContextName ? ` data-product="${productContextName}"` : ''} style="color:#fb923c;font-weight:600;">WhatsApp: ${company.phoneDisplay}</a>
              <a href="${company.emailHref}" style="font-size:0.8125rem;color:#cbd5e1;word-break:break-all;">Email Us: ${company.email}</a>
              <p style="font-size:0.8125rem;color:#94a3b8;margin-top:0.25rem;">Location: ${company.locationShort}</p>
              <div style="margin-top:0.5rem;padding-top:0.625rem;border-top:1px solid #1e293b;display:flex;flex-wrap:wrap;gap:0.75rem;font-size:0.75rem;">
                <a href="${prefix}privacy-policy.html">Privacy Policy</a>
                <a href="${prefix}terms-and-conditions.html">Terms &amp; Conditions</a>
              </div>
            </div>
          </div>
        </div>
        <div class="footer-directory">
          <div class="footer-dir-group">
            <p class="footer-dir-heading">Scaffolding Manufacturer by City</p>
            <p class="footer-dir-links">
              ${locationPages.filter((l) => l.locationType === 'city').map((l) => `<a href="${prefix}locations/${l.slug}.html">Scaffolding Manufacturer in ${l.locationName}</a>`).join('<span class="footer-dir-dot" aria-hidden="true">&bull;</span>')}
            </p>
          </div>
          <div class="footer-dir-group">
            <p class="footer-dir-heading">Scaffolding Manufacturer by State</p>
            <p class="footer-dir-links">
              ${locationPages.filter((l) => l.locationType === 'state').map((l) => `<a href="${prefix}locations/${l.slug}.html">Scaffolding Manufacturer in ${l.locationName}</a>`).join('<span class="footer-dir-dot" aria-hidden="true">&bull;</span>')}
            </p>
          </div>
          <div class="footer-dir-group">
            <p class="footer-dir-heading">Bulk Scaffolding &amp; Formwork Guides</p>
            <p class="footer-dir-links">
              ${buyerIntentPages.map((b) => `<a href="${prefix}supply/${b.slug}.html">${b.primaryKeyword}</a>`).join('<span class="footer-dir-dot" aria-hidden="true">&bull;</span>')}
            </p>
          </div>
        </div>
        <div class="footer-bottom" style="margin-top:2rem;">
          <p>&copy; ${company.establishedYear} ${company.name}. Gurgaon, Haryana, India.</p>
          <p>${company.minOrderPolicy}</p>
        </div>
      </div>
    </footer>

    <!-- Desktop Floating WhatsApp Enquiry Button -->
    <a href="${pageWaUrl}" target="_blank" rel="noopener noreferrer"${productContextName ? ` data-product="${productContextName}"` : ''} class="desktop-float-wa" aria-label="WhatsApp Enquiry with ${company.name}">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
      <span>WhatsApp Enquiry</span>
    </a>

    <!-- Mobile Sticky Bottom Direct Contact Bar -->
    <div class="mobile-sticky-bar" role="region" aria-label="Quick contact actions">
      <a href="${company.phoneHref}" class="mobile-sticky-btn">Call Now</a>
      <a href="${pageWaUrl}" target="_blank" rel="noopener noreferrer"${productContextName ? ` data-product="${productContextName}"` : ''} class="mobile-sticky-btn mobile-sticky-btn-accent">WhatsApp</a>
      <a href="${company.emailHref}" class="mobile-sticky-btn">Email Us</a>
    </div>

    <script src="${prefix}js/main.js"></script>
  </body>
</html>
`;
}

// =========================================================================
// 1. HOME PAGE (index.html)
// =========================================================================
const latestArticles = blogArticles.slice(0, 3);
const homeWaUrl = buildWhatsAppUrl();
const homeCategoryGroups = [
  {
    name: 'Shuttering',
    subtitle: 'Shuttering Plates, Adjustable Prop Jacks & C Channels',
    gridClass: 'grid-3',
  },
  {
    name: 'Scaffolding',
    subtitle: 'MS Cuplock Standard Verticals, Ledgers & MS Pipe (3M & 6M)',
    gridClass: 'grid-3',
  },
  {
    name: 'Accessories',
    subtitle: 'U Jacks, Base Jacks, Challi, Joint Pins & Clamps / Couplers',
    gridClass: 'grid-5',
  },
];

const homeFaqs = [
  [
    'Where is Elegant Scaffoldings located and do you supply outside Gurgaon?',
    'Our manufacturing unit is in Gurgaon, Haryana, and we coordinate full-truckload and consolidated part-load scaffolding and shuttering dispatches to construction sites, dealers, and rental companies across India.',
  ],
  [
    'What product categories does Elegant Scaffoldings manufacture?',
    'We supply equipment across three main categories: Shuttering (MS Shuttering Plates, Adjustable Prop Jacks, and Shuttering C Channels), Scaffolding (MS Cuplock Standard Verticals, Cuplock Horizontal Ledgers, and MS Pipe 3M & 6M), and Accessories (U Jacks, Base Jacks, Steel Challi Planks, Joint Pins, and Clamps/Couplers).',
  ],
  [
    'Can we order custom dimensions for Shuttering Plates, C Channels, or Column Farma?',
    'Yes. Alongside standard modular dimensions, we fabricate custom shuttering plate sizes, sheet thicknesses, cut-to-length C channels, custom U-saddle widths, and specific Column Farma cross-sections upon order confirmation.',
  ],
  [
    'Are your Cuplock Verticals and Ledgers compatible with existing 48.3 mm rental stock?',
    'Yes, our Cuplock standards, forged-blade ledgers, joint pins, and couplers follow standard 48.3 mm NB grid profiles. Share your cup pitch or bay lengths with our sales desk to ensure batch compatibility.',
  ],
  [
    'How can contractors or dealers request a factory-direct quotation?',
    `Call or WhatsApp +91 7056400331 or email ${company.email} with your product list, approximate quantities, and delivery city for direct manufacturer rates.`,
  ],
];

const homeContent = `
      <section class="hero">
        <div class="container hero-grid">
          <div style="display:flex;flex-direction:column;justify-content:center;">
            <p class="kicker kicker-light">Gurgaon, Haryana &middot; All-India Direct Supply</p>
            <h1 class="hero-headline text-balance">Leading Manufacturer of Scaffolding &amp; Shuttering Products in India</h1>
            <p class="hero-subtitle">Your Trusted Manufacturing Partner for Cuplock Scaffolding, Adjustable Prop Jacks, Shuttering Plates and Construction Support Systems. Direct Factory Supply from Gurgaon, Haryana.</p>
            <div style="margin-top:1.125rem;">${ratingBadgeHtml({ dark: true, linkHref: '#customer-reviews' })}</div>
            <div class="hero-cta-row">
              <a href="${homeWaUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-accent btn-lg">WhatsApp Now</a>
              <a href="${company.phoneHref}" class="btn btn-outline-dark btn-lg tabular-nums">Call Now: ${company.phoneDisplay}</a>
              <a href="${company.emailHref}" class="btn btn-outline-dark btn-lg">Email Us</a>
            </div>
            <div class="hero-facts">
              <div><p class="hero-fact-label">Headquarters</p><p class="hero-fact-value">Gurgaon, Haryana</p></div>
              <div><p class="hero-fact-label">Supply Coverage</p><p class="hero-fact-value">Pan-India Dispatch</p></div>
              <div><p class="hero-fact-label">Fabrication</p><p class="hero-fact-value">Standard &amp; Custom</p></div>
            </div>
          </div>
          <div class="hero-media">
            ${pictureHtml('./', 'assets/images/hero_scaffolding_structure_1796264699377.jpg', 'Industrial modular steel scaffolding and concrete slab formwork construction visual', { eager: true })}
            <div class="hero-media-caption">Representative industrial scaffolding &amp; formwork construction application &mdash; Factory-direct supply across India.</div>
          </div>
        </div>
      </section>

      <!-- Trust Highlights -->
      <section class="trust-strip" aria-label="Core manufacturing highlights">
        <div class="container trust-grid">
          ${trustHighlights.map((item) => `<div class="trust-item">
            <h2 class="trust-item-title">${item.title}</h2>
            <p class="trust-item-note">${item.desc}</p>
          </div>`).join('\n          ')}
        </div>
      </section>

      <!-- Product Categories (Strictly Shuttering, Scaffolding & Accessories) -->
      <section class="section bg-light border-b" aria-labelledby="home-products-heading">
        <div class="container">
          <div class="section-header-row">
            <div>
              <p class="kicker">3 Core Categories</p>
              <h2 id="home-products-heading" class="section-title text-balance">Shuttering, Scaffolding &amp; Accessories Range</h2>
              <p class="section-lead">Explore our complete product lineup organized across Shuttering, Cuplock Scaffolding, and Scaffolding Accessories for direct factory dispatch across India.</p>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:0.75rem;">
              <a href="./products.html" class="btn btn-outline">View All ${products.length} Products &rarr;</a>
              <a href="./${company.catalogueFile}" download="${company.catalogueFile}" class="btn btn-primary">Download Catalogue</a>
            </div>
          </div>

          <div style="display:flex;flex-direction:column;gap:2.75rem;">
            ${homeCategoryGroups.map((group, idx) => {
              const items = products.filter((p) => p.category === group.name);
              return `<div${idx > 0 ? ' style="padding-top:2.25rem;border-top:1px solid #cbd5e1;"' : ''}>
                <div style="display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:0.75rem;margin-bottom:1.25rem;">
                  <div>
                    <p class="kicker" style="margin-bottom:0.25rem;">Category ${String(idx + 1).padStart(2, '0')} &middot; ${items.length} Products</p>
                    <h3 style="font-size:1.375rem;font-weight:700;color:#0b1f3a;">${group.name}</h3>
                    <p style="margin-top:0.25rem;font-size:0.875rem;color:#475569;">${group.subtitle}</p>
                  </div>
                  <a href="./products.html?category=${encodeURIComponent(group.name)}" class="text-link">View ${group.name} &rarr;</a>
                </div>
                <div class="${group.gridClass}">
                  ${items.map((p) => productCardHtml(p, './')).join('\n                  ')}
                </div>
              </div>`;
            }).join('\n            ')}
          </div>
        </div>
      </section>

      <!-- Why Choose Elegant Scaffoldings? -->
      <section class="section bg-white border-b" aria-labelledby="why-choose-heading">
        <div class="container grid-split-12" style="align-items:start;">
          <div class="col-span-4">
            <p class="kicker">Why Partner With Us</p>
            <h2 id="why-choose-heading" class="section-title text-balance">Why Choose ${company.name}?</h2>
            <p style="margin-top:0.75rem;font-size:0.9375rem;color:#475569;">Structured around honest manufacturer communication, dependable batch fitment, and scalable dispatch schedules for Indian construction buyers.</p>
            <div style="margin-top:1.5rem;display:flex;flex-direction:column;gap:0.625rem;">
              <a href="${homeWaUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-accent">WhatsApp for Bulk Rates</a>
              <a href="${company.phoneHref}" class="btn btn-outline tabular-nums">Call Now: ${company.phoneDisplay}</a>
              <a href="./about-us.html" class="text-link" style="margin-top:0.25rem;">About Our Company &rarr;</a>
            </div>
          </div>
          <div class="col-span-8 grid-2">
            ${whyChoosePoints.map((pt, idx) => `<div style="border:1px solid #e2e8f0;background:#f8fafc;padding:1.25rem;">
              <span class="tabular-nums" style="font-family:var(--font-mono);font-size:0.75rem;color:#64748b;">${String(idx + 1).padStart(2, '0')}.</span>
              <h3 style="margin-top:0.25rem;font-size:1rem;font-weight:700;">${pt.title}</h3>
              <p style="margin-top:0.375rem;font-size:0.875rem;color:#475569;">${pt.desc}</p>
            </div>`).join('\n            ')}
          </div>
        </div>
      </section>

      <!-- Manufacturing Section (Genuine Editable Slots) -->
      <section class="section bg-light border-b" aria-labelledby="manufacturing-heading">
        <div class="container">
          <div class="section-header-row">
            <div>
              <p class="kicker">Production &amp; Quality Control</p>
              <h2 id="manufacturing-heading" class="section-title text-balance">Manufacturing Strength You Can Trust</h2>
              <p class="section-lead">From sheet cutting and fixture-aligned welding to dimensional quality inspection and bulk loading for Gurgaon &amp; pan-India dispatches.</p>
            </div>
            <a href="./manufacturing.html" class="btn btn-outline">View Manufacturing Details &rarr;</a>
          </div>
          <div class="grid-3">
            ${manufacturingSlots.map((slot) => manufacturingSlotHtml(slot, './')).join('\n            ')}
          </div>
        </div>
      </section>

      <!-- Industries We Serve -->
      <section class="section bg-white border-b" aria-labelledby="industries-heading">
        <div class="container">
          <div class="section-header-row">
            <div>
              <p class="kicker">Pan-India B2B Sectors</p>
              <h2 id="industries-heading" class="section-title">Industries We Serve</h2>
              <p class="section-lead">Supplying reliable steel shuttering and modular scaffolding to project teams, rental fleets, and hardware networks across India.</p>
            </div>
            <a href="./industries.html" class="btn btn-outline">Industries &amp; Bulk Guides &rarr;</a>
          </div>
          <div class="grid-4">
            ${industryPages.map((ind, idx) => `<a href="./industries/${ind.slug}.html" class="card card-interactive" style="padding:1.375rem;">
              <span class="tabular-nums" style="font-family:var(--font-mono);font-size:0.75rem;color:#94a3b8;">${String(idx + 1).padStart(2, '0')}.</span>
              <h3 style="margin-top:0.375rem;font-size:1.0625rem;font-weight:700;">${ind.industryName}</h3>
              <p style="margin-top:0.5rem;font-size:0.875rem;color:#475569;flex:1;">${ind.seoDescription}</p>
              <span class="text-link" style="margin-top:0.875rem;font-size:0.8125rem;">View Solutions &rarr;</span>
            </a>`).join('\n            ')}
          </div>
        </div>
      </section>

      <!-- Pan-India Supply Network -->
      <section class="section bg-light border-b" aria-labelledby="supply-locations-heading">
        <div class="container">
          <div class="section-header-row">
            <div>
              <p class="kicker">Direct Gurgaon Dispatch</p>
              <h2 id="supply-locations-heading" class="section-title">Pan-India Scaffolding &amp; Shuttering Supply</h2>
              <p class="section-lead">Manufactured at our Gurgaon, Haryana plant and dispatched across North &amp; West India construction corridors.</p>
            </div>
            <a href="./locations.html" class="btn btn-outline">View All Supply Locations &rarr;</a>
          </div>
          <div class="grid-4" style="gap:0.875rem;">
            ${locationPages.map((loc) => `<a href="./locations/${loc.slug}.html" class="card card-interactive" style="padding:1rem 1.125rem;">
              <span style="font-size:0.75rem;font-weight:600;color:#c84409;">${loc.regionTag}</span>
              <span style="margin-top:0.2rem;font-size:0.9375rem;font-weight:700;color:#0b1f3a;">${loc.locationName} &rarr;</span>
            </a>`).join('\n            ')}
          </div>
        </div>
      </section>

      <!-- Homepage Direct Contact Section (No Enquiry Form) -->
      ${directContactCtaSection('./')}

      <!-- Customer Reviews Section -->
      <section id="customer-reviews" class="section bg-white border-b" aria-labelledby="testimonials-heading">
        <div class="container">
          <div class="section-header-row" style="margin-bottom:2rem;">
            <div style="max-width:44rem;">
              <p class="kicker">Client Reviews</p>
              <h2 id="testimonials-heading" class="section-title">Customer Feedback &amp; Site Testimonials</h2>
              <p class="section-lead">Feedback from construction contractors, scaffolding rental buyers, and builders sourcing formwork and staging equipment across India.</p>
            </div>
            ${ratingBadgeHtml({ dark: false, linkHref: '#customer-reviews' })}
          </div>
          <div class="grid-3">
            ${testimonialSlots.map((t) => `<article class="card" style="padding:1.5rem;background:#f8fafc;">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:0.75rem;">
                <p style="font-size:0.75rem;font-weight:600;color:#c84409;">${t.clientType}</p>
                <span style="display:inline-flex;align-items:center;gap:2px;color:#c84409;" aria-label="5 out of 5 rating">
                  ${'<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>'.repeat(5)}
                </span>
              </div>
              <p style="margin-top:0.875rem;font-size:0.9375rem;color:#334155;line-height:1.6;flex:1;">&ldquo;${t.quote}&rdquo;</p>
              <div style="margin-top:1.25rem;padding-top:0.875rem;border-top:1px solid #e2e8f0;">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;">
                  <p style="font-size:0.875rem;font-weight:700;color:#0b1f3a;">${t.reviewerName}</p>
                  <time datetime="${t.publishedIso}" style="font-size:0.75rem;color:#64748b;">${t.publishedDate}</time>
                </div>
                <p style="margin-top:0.125rem;font-size:0.75rem;color:#64748b;">${t.reviewerRole}</p>
                <p style="margin-top:0.25rem;font-size:0.75rem;font-weight:600;color:#475569;">Supplied: ${t.productSupplied}</p>
              </div>
            </article>`).join('\n            ')}
          </div>
        </div>
      </section>

      <!-- Blog Section -->
      <section class="section bg-light border-b" aria-labelledby="home-blog-heading">
        <div class="container">
          <div class="section-header-row">
            <div>
              <p class="kicker">Knowledge Centre</p>
              <h2 id="home-blog-heading" class="section-title">Latest Guides &amp; Technical Articles</h2>
            </div>
            <a href="./blog.html" class="text-link">View All ${blogArticles.length} Articles &rarr;</a>
          </div>
          <div class="grid-3">
            ${latestArticles.map((a) => `<article class="card card-interactive">
              <a href="./blog/${a.slug}.html" class="card-media card-media-16x10">${pictureHtml('./', a.image, a.imageAlt)}</a>
              <div class="card-body">
                <div class="card-meta-inline"><span>${a.category}</span><span>&middot;</span><span>${a.publishedDate}</span><span>&middot;</span><span>${a.readTime}</span></div>
                <h3 class="card-title"><a href="./blog/${a.slug}.html">${a.title}</a></h3>
                <p class="card-text">${a.excerpt}</p>
                <div class="card-footer"><a href="./blog/${a.slug}.html" class="text-link">Read Article &rarr;</a></div>
              </div>
            </article>`).join('\n            ')}
          </div>
        </div>
      </section>

      <!-- Frequently Asked Questions (Matches FAQPage Schema) -->
      ${faqSectionHtml(homeFaqs, `Frequently Asked Questions &mdash; ${company.name}`, 'bg-white')}`;

fs.writeFileSync('index.html', pageShell({
  prefix: './',
  activeNav: 'home',
  canonicalPath: 'index.html',
  title: `${company.name} | Scaffolding &amp; Shuttering Manufacturer in India (Gurgaon)`,
  description: `Elegant Scaffoldings manufactures MS Cuplock scaffolding, prop jacks, and shuttering plates in Gurgaon for builders across India.`,
  jsonLd: [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: company.name,
      url: `${company.siteUrl}/index.html`,
      logo: `${company.siteUrl}/assets/favicon.svg`,
      image: `${company.siteUrl}/assets/images/hero_scaffolding_structure_1796264699377.jpg`,
      telephone: company.phoneE164,
      email: company.email,
      description: company.businessType,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Gurgaon',
        addressRegion: 'Haryana',
        addressCountry: 'IN',
      },
      areaServed: 'IN',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: company.name,
      url: `${company.siteUrl}/index.html`,
      image: `${company.siteUrl}/assets/images/hero_scaffolding_structure_1796264699377.jpg`,
      description: company.businessType,
      priceRange: '₹₹',
      telephone: company.phoneE164,
      email: company.email,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Gurgaon',
        addressRegion: 'Haryana',
        addressCountry: 'IN',
      },
      areaServed: 'India',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: company.name,
      url: `${company.siteUrl}/index.html`,
      publisher: {
        '@type': 'Organization',
        name: company.name,
        url: `${company.siteUrl}/index.html`,
      },
    },
    productSchemaJsonLd({
      name: `${company.name} — Scaffolding & Shuttering Product Range`,
      description: `Complete manufacturer-direct range of Shuttering Plates, Adjustable Prop Jacks, C Channels, Cuplock Standards, Ledgers, U Jacks, Base Jacks, Challi, Joint Pins, and Clamps from Gurgaon, Haryana.`,
      url: `${company.siteUrl}/index.html`,
      image: 'assets/images/cuplock-vertical.jpg',
    }),
    faqSchemaJsonLd(homeFaqs),
  ],
  content: homeContent,
}));

// =========================================================================
// 2. ABOUT US PAGE (about-us.html)
// =========================================================================
const aboutContent = `
      <section class="page-banner">
        <div class="container">
          <nav class="breadcrumbs breadcrumbs-dark" aria-label="Breadcrumb"><ol><li><a href="./index.html">Home</a></li><li class="crumb-sep">/</li><li class="crumb-current">About Us</li></ol></nav>
          <h1>About ${company.name}</h1>
          <div style="margin-top:0.875rem;">${ratingBadgeHtml({ dark: true, linkHref: '#customer-reviews' })}</div>
          <p class="page-banner-lead">Manufacturer and bulk supplier of steel scaffolding and concrete shuttering systems based in Gurgaon, Haryana, serving construction buyers across India.</p>
        </div>
      </section>

      <section class="section bg-white border-b">
        <div class="container grid-split-12" style="align-items:start;">
          <div class="col-span-6" style="display:flex;flex-direction:column;gap:1.125rem;">
            <p class="kicker">Company Profile</p>
            <h2 class="section-title text-balance">${company.positioning}</h2>
            <p style="color:#475569;">Headquartered in ${company.locationShort}, <strong style="color:#0f172a;">${company.name}</strong> manufactures and supplies steel scaffolding and formwork equipment built for builders, civil contractors, infrastructure EPC firms, scaffolding rental yards, and building material dealers nationwide.</p>
            <p style="color:#475569;">Our product line spans MS Cuplock Standard Verticals, Cuplock Horizontal Ledgers, Adjustable Steel Props, Scaffolding U Jacks, Scaffolding Base Jacks, Shuttering C Channels, Walkway Planks (Challi), Shuttering Plates, Column Shuttering (Column Farma), and Scaffolding Accessories.</p>
            <div class="grid-2" style="padding-top:1rem;border-top:1px solid #e2e8f0;">
              <div><p class="kicker" style="margin-bottom:0.2rem;">Location</p><p style="font-weight:700;color:#0b1f3a;">Gurgaon, Haryana</p></div>
              <div><p class="kicker" style="margin-bottom:0.2rem;">Supply Market</p><p style="font-weight:700;color:#0b1f3a;">All India</p></div>
              <div><p class="kicker" style="margin-bottom:0.2rem;">Phone / WhatsApp</p><a href="${company.phoneHref}" class="tabular-nums text-link">${company.phoneDisplay}</a></div>
              <div><p class="kicker" style="margin-bottom:0.2rem;">Email</p><a href="${company.emailHref}" class="text-link" style="font-size:0.8125rem;word-break:break-all;">${company.email}</a></div>
            </div>
          </div>
          <div class="col-span-6">
            ${manufacturingSlotHtml(manufacturingSlots[0], './')}
          </div>
        </div>
      </section>

      <section class="section bg-light border-b">
        <div class="container grid-2">
          <div class="card" style="padding:2rem;">
            <p class="kicker">Quality &amp; Consistency</p>
            <h2 style="font-size:1.375rem;font-weight:700;">Built for Repeated Site Deployment</h2>
            <p style="margin-top:0.75rem;color:#475569;">Every shuttering plate, Cuplock vertical, horizontal ledger, prop jack, and accessory batch is checked visually and dimensionally before dispatch so field teams experience clean interchangeability on site.</p>
          </div>
          <div class="card" style="padding:2rem;">
            <p class="kicker">Direct B2B Support</p>
            <h2 style="font-size:1.375rem;font-weight:700;">Flexible Orders &amp; Custom Fabrication</h2>
            <p style="margin-top:0.75rem;color:#475569;">${company.minOrderPolicy} Contractors, rental companies, and dealers can connect directly via phone, WhatsApp, or email for tailored sizing and bulk dispatch across India.</p>
          </div>
        </div>
      </section>

      ${compactTestimonialsSection('About Elegant Scaffoldings')}
      ${directContactCtaSection('./')}`;

fs.writeFileSync('about-us.html', pageShell({
  prefix: './',
  activeNav: 'about',
  canonicalPath: 'about-us.html',
  ogImage: 'assets/images/facility_exterior_clean_1796614245207.jpg',
  title: `About Us | ${company.name} — Gurgaon, Haryana`,
  description: `Meet Elegant Scaffoldings, a Gurgaon manufacturer of steel scaffolding, adjustable props, and shuttering plates serving builders nationwide.`,
  jsonLd: [
    productSchemaJsonLd({
      name: `${company.name} — Gurgaon Scaffolding & Shuttering Manufacturer`,
      description: `Manufacturer and pan-India supplier of Cuplock scaffolding, adjustable prop jacks, shuttering plates, C channels, and formwork hardware in Gurgaon.`,
      url: `${company.siteUrl}/about-us.html`,
      image: 'assets/images/facility_exterior_clean_1796614245207.jpg',
    }),
    {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: `About ${company.name}`,
      url: `${company.siteUrl}/about-us.html`,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${company.siteUrl}/index.html` },
        { '@type': 'ListItem', position: 2, name: 'About Us', item: `${company.siteUrl}/about-us.html` },
      ],
    },
  ],
  content: aboutContent,
}));

// =========================================================================
// 3. MANUFACTURING PAGE (manufacturing.html)
// =========================================================================
const manufacturingWa = buildWhatsAppUrl();
const manufacturingContent = `
      <section class="page-banner">
        <div class="container">
          <nav class="breadcrumbs breadcrumbs-dark" aria-label="Breadcrumb"><ol><li><a href="./index.html">Home</a></li><li class="crumb-sep">/</li><li class="crumb-current">Manufacturing</li></ol></nav>
          <h1>Manufacturing Strength You Can Trust</h1>
          <div style="margin-top:0.875rem;">${ratingBadgeHtml({ dark: true, linkHref: '#customer-reviews' })}</div>
          <p class="page-banner-lead">In-house fabrication workflow in Gurgaon, Haryana covering cutting, forming, fixture welding, thread rolling, and pan-India bulk dispatch.</p>
        </div>
      </section>

      <section class="section bg-white border-b">
        <div class="container">
          <div class="section-header-row">
            <div>
              <p class="kicker">Production &amp; Quality Workflow</p>
              <h2 class="section-title">Factory &amp; Production Stage Gallery</h2>
              <p class="section-lead">Representative visuals illustrating Gurgaon plant operations, fabrication welding, dimensional inspection, finished stock, and dispatch loading across India.</p>
            </div>
            <a href="${manufacturingWa}" target="_blank" rel="noopener noreferrer" class="btn btn-accent">WhatsApp for Custom Manufacturing</a>
          </div>
          <div class="grid-3">
            ${manufacturingSlots.map((slot) => manufacturingSlotHtml(slot, './')).join('\n            ')}
          </div>
        </div>
      </section>

      <section class="section bg-light border-b">
        <div class="container">
          <div style="max-width:44rem;margin-bottom:2rem;">
            <p class="kicker">Production Controls</p>
            <h2 class="section-title">Core Fabrication Capabilities</h2>
          </div>
          <div class="grid-3">
            <div class="card" style="padding:1.5rem;">
              <h3 style="font-size:1.0625rem;font-weight:700;">Sheet Shearing &amp; Plate Framing</h3>
              <p style="margin-top:0.5rem;font-size:0.875rem;color:#475569;">Accurate mild steel sheet cutting, perimeter angle framing, and stiffener rib welding for Shuttering Plates and Column Farma boxes.</p>
            </div>
            <div class="card" style="padding:1.5rem;">
              <h3 style="font-size:1.0625rem;font-weight:700;">Cuplock Assembly &amp; Forged Blades</h3>
              <p style="margin-top:0.5rem;font-size:0.875rem;color:#475569;">Jig-aligned cup positioning along MS standards and clean forged blade welding on horizontal ledgers for fast, square bay locking.</p>
            </div>
            <div class="card" style="padding:1.5rem;">
              <h3 style="font-size:1.0625rem;font-weight:700;">Thread Rolling &amp; Finishing</h3>
              <p style="margin-top:0.5rem;font-size:0.875rem;color:#475569;">Clean thread engagement on Adjustable Steel Props, Base Jacks, and U Jacks, plus industrial primer, paint, or galvanized surface options.</p>
            </div>
          </div>
        </div>
      </section>

      ${compactTestimonialsSection('Manufacturing Quality & Dispatch')}
      ${directContactCtaSection('./')}`;

fs.writeFileSync('manufacturing.html', pageShell({
  prefix: './',
  activeNav: 'manufacturing',
  canonicalPath: 'manufacturing.html',
  ogImage: 'assets/images/facility_welding_line_1796295271615.jpg',
  title: `Manufacturing Facility | ${company.name} — Gurgaon, Haryana`,
  description: `See how Elegant Scaffoldings fabricates steel shuttering plates, Cuplock grids, and prop jacks in Gurgaon with strict batch quality checks.`,
  jsonLd: [
    productSchemaJsonLd({
      name: `Steel Scaffolding & Shuttering Fabrication — ${company.name}`,
      description: `In-house sheet shearing, Cuplock welding, prop thread rolling, and batch inspection in Gurgaon, Haryana.`,
      url: `${company.siteUrl}/manufacturing.html`,
      image: 'assets/images/facility_welding_line_1796295271615.jpg',
    }),
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${company.siteUrl}/index.html` },
        { '@type': 'ListItem', position: 2, name: 'Manufacturing', item: `${company.siteUrl}/manufacturing.html` },
      ],
    },
  ],
  content: manufacturingContent,
}));

// =========================================================================
// 4. PRODUCTS INDEX PAGE (products.html)
// =========================================================================
const productCategories = ['All', 'Shuttering', 'Scaffolding', 'Accessories'];
const productsWa = buildWhatsAppUrl();
const productsFaqs = [
  [
    'Can I bundle Shuttering Plates, Prop Jacks, and Cuplock Scaffolding in one order?',
    'Yes. Buyers regularly combine MS Shuttering Plates, Adjustable Prop Jacks, C Channels, Cuplock Standards, Ledgers, and Accessories into one consolidated truckload from our Gurgaon facility.',
  ],
  [
    'Do you manufacture custom dimensions for concrete shuttering and scaffolding bays?',
    'Yes, custom plate dimensions, sheet thickness gauges, prop height ranges, horizontal ledger spans, and cut-to-length C channels are fabricated against confirmed project requirements.',
  ],
  [
    'What surface finishes are available across your scaffolding and shuttering products?',
    'Products are supplied in anti-rust oxide primer or industrial enamel paint, with pre-galvanized, electro-galvanized, or hot-dip galvanized options available on enquiry.',
  ],
  [
    'How can contractors and hardware dealers verify unit weights and current rates?',
    `Contact our Gurgaon sales desk on call or WhatsApp at ${company.phoneDisplay} or email ${company.email} with required quantities and your delivery city for a factory quotation.`,
  ],
];

const productsContent = `
      <section class="page-banner">
        <div class="container">
          <nav class="breadcrumbs breadcrumbs-dark" aria-label="Breadcrumb"><ol><li><a href="./index.html">Home</a></li><li class="crumb-sep">/</li><li class="crumb-current">Products</li></ol></nav>
          <div class="section-header-row" style="margin-bottom:0;">
            <div>
              <h1>Scaffolding &amp; Shuttering Product Range</h1>
              <div style="margin-top:0.875rem;">${ratingBadgeHtml({ dark: true, linkHref: '#customer-reviews' })}</div>
              <p class="page-banner-lead">Direct manufacturer supply from Gurgaon, Haryana across India. Select any product for specifications or contact us directly via WhatsApp, call, or email.</p>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:0.75rem;">
              <a href="${productsWa}" target="_blank" rel="noopener noreferrer" class="btn btn-accent btn-lg">WhatsApp Now</a>
              <a href="${company.phoneHref}" class="btn btn-white btn-lg tabular-nums">Call Now</a>
              <a href="./${company.catalogueFile}" download="${company.catalogueFile}" class="btn btn-outline-dark btn-lg">Download Catalogue</a>
            </div>
          </div>
        </div>
      </section>

      <section class="toolbar">
        <div class="container toolbar-inner">
          <div class="filter-tabs" role="tablist" aria-label="Filter products by category">
            ${productCategories.map((cat, idx) => `<button type="button" role="tab" aria-selected="${idx === 0}" data-filter-cat="${cat}" class="filter-tab${idx === 0 ? ' active' : ''}">${cat === 'All' ? 'All Products' : cat}</button>`).join('\n            ')}
          </div>
          <div class="search-input-wrap">
            <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input type="search" id="product-search" class="search-input" placeholder="Search ${products.length} products..." aria-label="Search products" />
          </div>
        </div>
      </section>

      <section class="section bg-white border-b">
        <div class="container">
          <div style="margin-bottom:1.5rem;display:flex;flex-wrap:wrap;justify-content:space-between;gap:0.75rem;font-size:0.8125rem;color:#475569;">
            <span id="product-count" class="tabular-nums">Showing ${products.length} of ${products.length} products</span>
            <span>${company.minOrderPolicy}</span>
          </div>
          <div class="grid-3">
            ${products.map((p) => productCardHtml(p, './', true)).join('\n            ')}
          </div>
          <div id="products-empty" style="display:none;border:1px solid #e2e8f0;background:#f8fafc;padding:3rem;text-align:center;">
            <p style="font-weight:600;color:#0b1f3a;">No products matched your current filter.</p>
            <button type="button" id="reset-product-filters" class="btn btn-primary" style="margin-top:1rem;">Reset Filters</button>
          </div>
        </div>
      </section>

      ${compactTestimonialsSection('All Scaffolding & Shuttering Products')}
      ${faqSectionHtml(productsFaqs, 'Frequently Asked Questions &mdash; Product Catalog', 'bg-white')}
      ${directContactCtaSection('./')}`;

fs.writeFileSync('products.html', pageShell({
  prefix: './',
  activeNav: 'products',
  canonicalPath: 'products.html',
  ogImage: 'assets/images/cuplock-vertical.jpg',
  title: `Products | Scaffolding &amp; Shuttering Manufacturer India — ${company.name}`,
  description: `Browse Shuttering Plates, Prop Jacks, C Channels, Cuplock Standards, Ledgers, U Jacks, Base Jacks, Challi, Joint Pins, and Clamps in India.`,
  ogType: 'product',
  jsonLd: [
    productSchemaJsonLd({
      name: `Scaffolding & Shuttering Product Range — ${company.name}`,
      description: `Complete catalog of Shuttering, Scaffolding, and Accessories supplied directly from Gurgaon across India.`,
      url: `${company.siteUrl}/products.html`,
      image: 'assets/images/cuplock-vertical.jpg',
    }),
    faqSchemaJsonLd(productsFaqs),
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: `Scaffolding & Shuttering Product Range — ${company.name}`,
      url: `${company.siteUrl}/products.html`,
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: products.map((p, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: p.name,
          url: `${company.siteUrl}/products/${p.slug}.html`,
        })),
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${company.siteUrl}/index.html` },
        { '@type': 'ListItem', position: 2, name: 'Products', item: `${company.siteUrl}/products.html` },
      ],
    },
  ],
  content: productsContent,
}));

// =========================================================================
// 5. INDIVIDUAL PRODUCT PAGES (/products/*.html — Product-Specific WhatsApp + Call + Email)
// =========================================================================
allProductPages.forEach((p) => {
  const relatedList = p.related.map((slug) => allProductPages.find((item) => item.slug === slug)).filter(Boolean);
  const waProd = buildWhatsAppUrl(p.name);

  const detailContent = `
      <div class="bg-light border-b" style="padding:0.875rem 0;">
        <div class="container">
          <nav class="breadcrumbs breadcrumbs-light" style="margin-bottom:0;" aria-label="Breadcrumb"><ol><li><a href="../index.html">Home</a></li><li class="crumb-sep">/</li><li><a href="../products.html">Products</a></li><li class="crumb-sep">/</li><li class="crumb-current">${p.name}</li></ol></nav>
        </div>
      </div>

      <!-- Product Overview & Direct Contact Actions -->
      <section class="section bg-white border-b">
        <div class="container grid-split-12" style="align-items:start;">
          <div class="col-span-6">
            <div id="media-studio-panel" style="border:1px solid #e2e8f0;background:#ffffff;padding:1.25rem;overflow:hidden;aspect-ratio:4/3;">
              ${pictureHtml('../', p.image, p.imageAlt, { style: 'width:100%;height:100%;object-fit:contain;', eager: true })}
            </div>
            <div id="media-schematic-panel" style="display:none;border:1px solid #e2e8f0;overflow:hidden;aspect-ratio:4/3;">
              ${schematicSvg(p.schematic, p.name)}
            </div>
            <div style="display:flex;gap:0.5rem;margin-top:0.75rem;">
              <button type="button" id="view-studio-btn" class="btn btn-primary btn-sm">Product Photograph</button>
              <button type="button" id="view-schematic-btn" class="btn btn-outline btn-sm">Engineering Elevation</button>
            </div>
          </div>
          <div class="col-span-6">
            <p class="kicker">${p.category} &middot; ${company.locationShort}</p>
            <h1 style="font-size:clamp(1.75rem,3vw,2.375rem);font-weight:700;">${p.headline || p.name}</h1>
            <div style="margin-top:0.75rem;">${ratingBadgeHtml({ dark: false, linkHref: '#customer-reviews' })}</div>
            <p style="margin-top:1rem;font-size:1.0625rem;color:#0f172a;">${p.overview}</p>
            <p style="margin-top:0.875rem;font-size:0.9375rem;color:#475569;">${p.details}</p>
            <div style="margin-top:1.5rem;padding:1rem 1.25rem;background:#f8fafc;border:1px solid #e2e8f0;font-size:0.8125rem;color:#334155;display:flex;flex-direction:column;gap:0.375rem;">
              <p><strong style="color:#0b1f3a;">Manufacturer:</strong> ${company.name} (${company.locationShort})</p>
              <p><strong style="color:#0b1f3a;">Supply Coverage:</strong> Bulk &amp; Project Orders Across India</p>
              <p><strong style="color:#0b1f3a;">Direct Support:</strong> <a href="${company.phoneHref}" class="tabular-nums" style="text-decoration:underline;">${company.phoneDisplay}</a> &middot; <a href="${company.emailHref}" style="text-decoration:underline;">${company.email}</a></p>
            </div>
            <div style="margin-top:1.75rem;display:flex;flex-wrap:wrap;gap:0.75rem;">
              <a href="${waProd}" target="_blank" rel="noopener noreferrer" data-product="${p.name}" class="btn btn-accent btn-lg">WhatsApp for ${p.shortName}</a>
              <a href="${company.phoneHref}" class="btn btn-primary btn-lg tabular-nums">Call Now: ${company.phoneDisplay}</a>
              <a href="${company.emailHref}" class="btn btn-outline btn-lg">Email Us</a>
            </div>
          </div>
        </div>
      </section>

      <!-- Technical Specifications, Sizes, Material, Finish & Manufacturing -->
      <section class="section bg-light border-b">
        <div class="container grid-split-12" style="align-items:start;">
          <div class="col-span-7" style="display:flex;flex-direction:column;gap:1.5rem;">
            <div class="card" style="padding:1.75rem;">
              <h2 style="font-size:1.25rem;font-weight:700;">Technical Specifications</h2>
              <p style="margin-top:0.25rem;margin-bottom:1.25rem;font-size:0.75rem;color:#64748b;">Standard and custom specifications available on direct WhatsApp, phone, or email enquiry.</p>
              <div style="overflow-x:auto;">
                <table class="spec-table">
                  <thead><tr><th>Parameter</th><th>Specification / Availability</th></tr></thead>
                  <tbody>
                    ${p.specs.map(([k, v]) => `<tr><td>${k}</td><td class="tabular-nums">${v}</td></tr>`).join('\n                    ')}
                  </tbody>
                </table>
              </div>
            </div>

            <div class="card" style="padding:1.75rem;">
              <h2 style="font-size:1.25rem;font-weight:700;margin-bottom:1rem;">Available Sizes, Material &amp; Surface Finish</h2>
              <div style="display:flex;flex-direction:column;gap:1rem;font-size:0.875rem;color:#475569;">
                <div>
                  <h3 style="font-size:0.9375rem;font-weight:700;color:#0b1f3a;">Available Sizes</h3>
                  ${p.availableSizesList
                    ? `<ul class="check-list" style="margin-top:0.5rem;">
                    ${p.availableSizesList.map((sz) => `<li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg><span class="tabular-nums">${sz}</span></li>`).join('\n                    ')}
                  </ul>
                  ${p.customSizeNote ? `<p style="margin-top:0.625rem;">${p.customSizeNote}</p>` : ''}`
                    : `<p style="margin-top:0.25rem;">${p.sizesSummary}</p>`}
                </div>
                <div><h3 style="font-size:0.9375rem;font-weight:700;color:#0b1f3a;">Material Specifications</h3><p style="margin-top:0.25rem;">${p.materialSpec}</p></div>
                <div><h3 style="font-size:0.9375rem;font-weight:700;color:#0b1f3a;">Surface Finish Options</h3><p style="margin-top:0.25rem;">${p.surfaceFinish}</p></div>
              </div>
            </div>
          </div>

          <div class="col-span-5" style="display:flex;flex-direction:column;gap:1.5rem;">
            <div class="card" style="padding:1.5rem;">
              <h2 style="font-size:1.25rem;font-weight:700;margin-bottom:1rem;">Site Applications</h2>
              <ul class="check-list">
                ${p.apps.map((a) => `<li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg><span>${a}</span></li>`).join('\n                ')}
              </ul>
            </div>

            <div class="card" style="padding:1.5rem;">
              <h2 style="font-size:1.25rem;font-weight:700;margin-bottom:1rem;">Key Product Features</h2>
              <ul class="check-list">
                ${p.features.map((f) => `<li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg><span>${f}</span></li>`).join('\n                ')}
              </ul>
            </div>

            <div class="card" style="padding:1.5rem;background:#ffffff;">
              <h2 style="font-size:1.125rem;font-weight:700;">Manufacturing Information &amp; Pricing Guides</h2>
              <p style="margin-top:0.5rem;font-size:0.875rem;color:#475569;">Manufactured and batch-inspected by ${company.name} in ${company.locationShort} for contractors, EPC firms, and rental yards across India. <a href="../manufacturing.html" class="text-link">See our production process &rarr;</a></p>
              <div style="margin-top:0.875rem;padding-top:0.875rem;border-top:1px solid #e2e8f0;display:flex;flex-wrap:wrap;gap:0.75rem;font-size:0.8125rem;">
                <a href="../manufacturers/${({
                  'cuplock-vertical': 'cuplock-standard-manufacturer',
                  'cuplock-horizontal-ledger': 'cuplock-ledger-manufacturer',
                  'ms-pipe-3m-6m': 'cuplock-scaffolding-manufacturer-india',
                  'adjustable-steel-prop': 'adjustable-prop-jack-manufacturer',
                  'scaffolding-u-jack': 'u-jack-manufacturer',
                  'scaffolding-base-jack': 'base-jack-manufacturer',
                  'shuttering-channel': 'c-channel-manufacturer',
                  'shuttering-plates': 'shuttering-plate-manufacturer',
                  'column-shuttering-farma': 'shuttering-plate-manufacturer',
                  'walkway-plank-chali': 'scaffolding-accessories-manufacturer',
                  'scaffolding-joint-pin': 'scaffolding-accessories-manufacturer',
                  'scaffolding-clamp': 'scaffolding-accessories-manufacturer',
                  'scaffolding-accessories': 'scaffolding-accessories-manufacturer',
                }[p.slug] || 'cuplock-scaffolding-manufacturer-india')}.html" class="text-link">Manufacturing Overview &rarr;</a>
                <a href="../supply/${({
                  'adjustable-steel-prop': 'adjustable-prop-jack-price',
                  'shuttering-plates': 'shuttering-plate-price',
                  'cuplock-vertical': 'bulk-cuplock-scaffolding-supplier',
                  'cuplock-horizontal-ledger': 'bulk-cuplock-scaffolding-supplier',
                  'ms-pipe-3m-6m': 'bulk-cuplock-scaffolding-supplier',
                }[p.slug] || 'scaffolding-material-price-india')}.html" class="text-link">Price &amp; Bulk Supply Guide &rarr;</a>
                <a href="../locations.html" class="text-link">All-India Supply &rarr;</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Direct Order & Quotation CTA (No Enquiry Form) -->
      ${directContactCtaSection('../', p.name, p.quoteSection || null)}

      ${compactTestimonialsSection(p.name)}

      <!-- Frequently Asked Questions -->
      <section class="section bg-white border-b">
        <div class="container" style="max-width:56rem;">
          <h2 style="font-size:1.5rem;font-weight:700;margin-bottom:1.5rem;">Frequently Asked Questions &mdash; ${p.name}</h2>
          <div class="faq-list">
            ${p.faqs.map(([q, a], idx) => `<div class="faq-item${idx === 0 ? ' open' : ''}">
              <button type="button" class="faq-trigger" data-faq-trigger aria-expanded="${idx === 0}">
                <span>${q}</span>
                <svg class="faq-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
              </button>
              <div class="faq-answer">${a}</div>
            </div>`).join('\n            ')}
          </div>
        </div>
      </section>

      <!-- Related Products -->
      <section class="section bg-light">
        <div class="container">
          <div class="section-header-row" style="margin-bottom:2rem;">
            <h2 style="font-size:1.5rem;font-weight:700;">Related Scaffolding &amp; Shuttering Products</h2>
            <a href="../products.html" class="text-link">View All Products &rarr;</a>
          </div>
          <div class="grid-3">
            ${relatedList.map((rel) => productCardHtml(rel, '../')).join('\n            ')}
          </div>
        </div>
      </section>`;

  const productSchemas = [
    productSchemaJsonLd({
      name: p.headline || p.name,
      category: p.category,
      description: p.overview,
      url: `${company.siteUrl}/products/${p.slug}.html`,
      image: p.image,
      sku: `ES-${p.slug.toUpperCase()}`,
      mpn: p.slug.toUpperCase(),
      material: 'Mild Steel (MS)',
    }),
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${company.siteUrl}/index.html` },
        { '@type': 'ListItem', position: 2, name: 'Products', item: `${company.siteUrl}/products.html` },
        { '@type': 'ListItem', position: 3, name: p.name, item: `${company.siteUrl}/products/${p.slug}.html` },
      ],
    },
    faqSchemaJsonLd(p.faqs),
  ];

  fs.writeFileSync(`products/${p.slug}.html`, pageShell({
    prefix: '../',
    activeNav: 'products',
    canonicalPath: `products/${p.slug}.html`,
    ogImage: p.image,
    title: p.seoTitle,
    description: p.seoDescription,
    ogType: 'product',
    jsonLd: productSchemas,
    productContextName: p.name,
    content: detailContent,
  }));
});

// =========================================================================
// 6. BLOG INDEX PAGE (blog.html) & INDIVIDUAL BLOG ARTICLES (/blog/*.html)
// =========================================================================
const blogCategories = ['All', ...Array.from(new Set(blogArticles.map((a) => a.category)))];
const blogContent = `
      <section class="page-banner">
        <div class="container">
          <nav class="breadcrumbs breadcrumbs-dark" aria-label="Breadcrumb"><ol><li><a href="./index.html">Home</a></li><li class="crumb-sep">/</li><li class="crumb-current">Blog</li></ol></nav>
          <h1>Scaffolding &amp; Formwork Knowledge Centre</h1>
          <div style="margin-top:0.875rem;">${ratingBadgeHtml({ dark: true, linkHref: '#customer-reviews' })}</div>
          <p class="page-banner-lead">Technical articles on Cuplock scaffolding, adjustable prop jack sizing, shuttering plates, site inspection, and bulk buying across India.</p>
        </div>
      </section>

      <section class="toolbar">
        <div class="container filter-tabs">
          ${blogCategories.map((cat, idx) => `<button type="button" data-blog-cat="${cat}" class="filter-tab${idx === 0 ? ' active' : ''}">${cat}</button>`).join('\n          ')}
        </div>
      </section>

      <section class="section bg-white border-b">
        <div class="container grid-3">
          ${blogArticles.map((a) => `<article class="card card-interactive" data-blog-card data-category="${a.category}">
            <a href="./blog/${a.slug}.html" class="card-media card-media-16x10">${pictureHtml('./', a.image, a.imageAlt)}</a>
            <div class="card-body">
              <div class="card-meta-inline"><span>${a.category}</span><span>&middot;</span><span>${a.publishedDate}</span><span>&middot;</span><span>${a.readTime}</span></div>
              <h2 class="card-title"><a href="./blog/${a.slug}.html">${a.title}</a></h2>
              <p class="card-text">${a.excerpt}</p>
              <div class="card-footer"><a href="./blog/${a.slug}.html" class="text-link">Read Article &rarr;</a></div>
            </div>
          </article>`).join('\n          ')}
        </div>
      </section>

      ${compactTestimonialsSection('Scaffolding & Formwork Guides')}
      ${directContactCtaSection('./')}`;

fs.writeFileSync('blog.html', pageShell({
  prefix: './',
  activeNav: 'blog',
  canonicalPath: 'blog.html',
  ogImage: 'assets/images/hero_scaffolding_structure_1796264699377.jpg',
  title: `Scaffolding &amp; Shuttering Blog | ${company.name}`,
  description: 'Read practical guides on Cuplock scaffolding assembly, prop jack selection, shuttering plate care, and bulk buying for Indian building sites.',
  jsonLd: [
    productSchemaJsonLd({
      name: `Scaffolding & Formwork Systems — ${company.name}`,
      description: `Technical resources and direct product supply for Cuplock scaffolding, adjustable prop jacks, and shuttering plates.`,
      url: `${company.siteUrl}/blog.html`,
      image: 'assets/images/hero_scaffolding_structure_1796264699377.jpg',
    }),
    {
      '@context': 'https://schema.org',
      '@type': 'Blog',
      name: `${company.name} Knowledge Centre`,
      url: `${company.siteUrl}/blog.html`,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${company.siteUrl}/index.html` },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${company.siteUrl}/blog.html` },
      ],
    },
  ],
  content: blogContent,
}));

blogArticles.forEach((a) => {
  const relProds = a.relatedProducts.map((s) => allProductPages.find((p) => p.slug === s)).filter(Boolean);
  const relPosts = a.relatedArticles.map((s) => blogArticles.find((b) => b.slug === s)).filter(Boolean);
  const articleWa = buildWhatsAppUrl(relProds[0] ? relProds[0].name : '');

  const normalizedSections = a.sections.map((sec, idx) => {
    if (Array.isArray(sec)) {
      return {
        id: `section-${idx + 1}`,
        kicker: '',
        heading: sec[0],
        paragraphs: sec[1] || [],
        bullets: [],
        table: null,
      };
    }
    return {
      id: sec.id || `section-${idx + 1}`,
      kicker: sec.kicker || '',
      heading: sec.heading,
      paragraphs: sec.paragraphs || [],
      bullets: sec.bullets || [],
      table: sec.table || null,
    };
  });

  const takeawaysHtml = Array.isArray(a.keyTakeaways) && a.keyTakeaways.length
    ? `<div class="prose-callout">
        <div class="prose-callout-title">Quick Pre-Visit &amp; Inspection Summary</div>
        <ul>
          ${a.keyTakeaways.map((item) => `<li>${item}</li>`).join('\n          ')}
        </ul>
      </div>`
    : '';

  const tocHtml = a.showToc
    ? `<nav class="prose-toc" aria-label="Article table of contents">
        <div class="prose-toc-title">In This Factory Inspection Guide</div>
        <ol>
          ${normalizedSections.map((sec) => `<li><a href="#${sec.id}">${sec.heading.replace(/^\d+\.\s*/, '')}</a></li>`).join('\n          ')}
        </ol>
      </nav>`
    : '';

  const articleFaqsHtml = Array.isArray(a.faqs) && a.faqs.length
    ? `<section style="margin-top:3rem;padding-top:2rem;border-top:1px solid #e2e8f0;">
        <h2 style="font-size:1.375rem;font-weight:700;margin-bottom:1.25rem;">Frequently Asked Questions</h2>
        <div class="faq-list">
          ${a.faqs.map(([q, ans]) => `<div class="faq-item">
            <button type="button" class="faq-trigger" aria-expanded="false">
              <span>${q}</span>
              <svg class="faq-chevron" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
            </button>
            <div class="faq-answer">${ans}</div>
          </div>`).join('\n          ')}
        </div>
      </section>`
    : '';

  const introHtml = Array.isArray(a.introParagraphs) && a.introParagraphs.length
    ? `<div style="margin-bottom:2rem;">
        ${a.introParagraphs.map((p) => `<p>${p}</p>`).join('\n        ')}
      </div>`
    : '';

  const articleContent = `
      <article class="bg-white">
        <header class="bg-light border-b" style="padding:3rem 0;">
          <div class="container" style="max-width:56rem;">
            <nav class="breadcrumbs breadcrumbs-light" aria-label="Breadcrumb"><ol><li><a href="../index.html">Home</a></li><li class="crumb-sep">/</li><li><a href="../blog.html">Blog</a></li><li class="crumb-sep">/</li><li class="crumb-current">${a.category}</li></ol></nav>
            <div class="card-meta-inline" style="margin-bottom:0.75rem;"><span>${a.category}</span><span>&middot;</span><time datetime="${a.publishedIso}">${a.publishedDate}</time><span>&middot;</span><span>${a.readTime}</span></div>
            <h1 style="font-size:clamp(1.75rem,3vw,2.5rem);font-weight:700;">${a.title}</h1>
            <div style="margin-top:0.875rem;">${ratingBadgeHtml({ dark: false, linkHref: '#customer-reviews' })}</div>
            <p style="margin-top:1rem;font-size:1.0625rem;color:#475569;">${a.excerpt}</p>
          </div>
        </header>

        <div class="container" style="max-width:56rem;padding-top:2rem;">
          <div style="border:1px solid #e2e8f0;overflow:hidden;aspect-ratio:16/9;">
            ${pictureHtml('../', a.image, a.imageAlt, { style: 'width:100%;height:100%;object-fit:cover;', eager: true })}
          </div>
        </div>

        <div class="container" style="max-width:56rem;padding-top:2.5rem;padding-bottom:3.5rem;">
          <div class="prose">
            ${introHtml}
            ${takeawaysHtml}
            ${tocHtml}
            ${normalizedSections.map((sec) => `<section id="${sec.id}">
              ${sec.kicker ? `<span class="prose-kicker">${sec.kicker}</span>` : ''}
              <h2>${sec.heading}</h2>
              ${sec.paragraphs.map((p) => `<p>${p}</p>`).join('\n              ')}
              ${sec.bullets.length ? `<ul>
                ${sec.bullets.map((b) => `<li>${b}</li>`).join('\n                ')}
              </ul>` : ''}
              ${sec.table ? `<div class="prose-table-wrap">
                <table class="spec-table">
                  <thead>
                    <tr>${sec.table.headers.map((h) => `<th>${h}</th>`).join('')}</tr>
                  </thead>
                  <tbody>
                    ${sec.table.rows.map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join('')}</tr>`).join('\n                    ')}
                  </tbody>
                </table>
              </div>` : ''}
            </section>`).join('\n            ')}
          </div>

          ${articleFaqsHtml}

          <div style="margin-top:3rem;padding-top:2rem;border-top:1px solid #e2e8f0;">
            <h2 style="font-size:1.125rem;font-weight:700;margin-bottom:1rem;">Related Products From ${company.name}</h2>
            <div class="grid-3">
              ${relProds.map((rp) => `<div class="card" style="padding:1rem;background:#f8fafc;">
                <span class="card-meta">${rp.category}</span>
                <a href="../products/${rp.slug}.html" style="margin-top:0.25rem;color:#0b1f3a;font-size:0.9375rem;font-weight:700;">${rp.name}</a>
                <div style="margin-top:0.875rem;display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
                  <a href="../products/${rp.slug}.html" class="text-link" style="font-size:0.75rem;">View Details &rarr;</a>
                  <a href="${buildWhatsAppUrl(rp.name)}" target="_blank" rel="noopener noreferrer" data-product="${rp.name}" class="btn btn-accent btn-sm">WhatsApp</a>
                </div>
              </div>`).join('\n              ')}
            </div>
          </div>

          <div class="bg-navy" style="margin-top:2.5rem;padding:2rem;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1.5rem;">
            <div>
              <h2 style="font-size:1.25rem;font-weight:700;color:#ffffff;">Need Bulk Pricing or Custom Sizing for Your Site?</h2>
              <p style="margin-top:0.25rem;font-size:0.875rem;color:#cbd5e1;">Reach our Gurgaon sales team directly on WhatsApp, phone, or email.</p>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:0.75rem;">
              <a href="${articleWa}" target="_blank" rel="noopener noreferrer" class="btn btn-accent">WhatsApp Now</a>
              <a href="${company.phoneHref}" class="btn btn-white tabular-nums">Call ${company.phoneDisplay}</a>
              <a href="${company.emailHref}" class="btn btn-outline-dark">Email Us</a>
            </div>
          </div>
        </div>
      </article>

      <section class="section-sm bg-light border-t">
        <div class="container">
          <h2 style="font-size:1.5rem;font-weight:700;margin-bottom:1.5rem;">Related Technical Articles</h2>
          <div class="grid-2">
            ${relPosts.map((rp) => `<a href="../blog/${rp.slug}.html" class="card card-interactive" style="padding:1.5rem;">
              <div class="card-meta-inline">${rp.category} &middot; ${rp.publishedDate}</div>
              <h3 style="margin-top:0.5rem;font-size:1.125rem;font-weight:700;">${rp.title}</h3>
              <p style="margin-top:0.5rem;font-size:0.875rem;color:#475569;">${rp.excerpt}</p>
              <span class="text-link" style="margin-top:1rem;">Read Article &rarr;</span>
            </a>`).join('\n            ')}
          </div>
        </div>
      </section>

      ${compactTestimonialsSection(relProds[0] ? relProds[0].name : a.category)}`;

  const articleJsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': `${company.siteUrl}/blog/${a.slug}.html`,
      },
      headline: a.title,
      description: a.metaDescription,
      url: `${company.siteUrl}/blog/${a.slug}.html`,
      image: [`${company.siteUrl}/${a.image}`],
      datePublished: a.publishedIso,
      dateModified: a.publishedIso,
      author: {
        '@type': 'Organization',
        name: company.name,
        url: `${company.siteUrl}/index.html`,
      },
      publisher: {
        '@type': 'Organization',
        name: company.name,
        url: `${company.siteUrl}/index.html`,
        logo: {
          '@type': 'ImageObject',
          url: `${company.siteUrl}/assets/favicon.svg`,
        },
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${company.siteUrl}/index.html` },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${company.siteUrl}/blog.html` },
        { '@type': 'ListItem', position: 3, name: a.title, item: `${company.siteUrl}/blog/${a.slug}.html` },
      ],
    },
    productSchemaJsonLd({
      name: relProds[0] ? relProds[0].name : a.title,
      description: a.metaDescription,
      url: `${company.siteUrl}/blog/${a.slug}.html`,
      image: a.image,
    }),
  ];

  if (Array.isArray(a.faqs) && a.faqs.length) {
    articleJsonLd.push(faqSchemaJsonLd(a.faqs));
  }

  fs.writeFileSync(`blog/${a.slug}.html`, pageShell({
    prefix: '../',
    activeNav: 'blog',
    canonicalPath: `blog/${a.slug}.html`,
    ogImage: a.image,
    title: a.metaTitle,
    description: a.metaDescription,
    ogType: 'article',
    jsonLd: articleJsonLd,
    content: articleContent,
  }));
});

// =========================================================================
// 7. CONTACT US PAGE (contact-us.html — Direct Call, WhatsApp & Email Only)
// =========================================================================
const directWa = buildWhatsAppUrl();
const contactTopics = [
  'Bulk Cuplock Scaffolding Order',
  'Adjustable Prop Jacks & Formwork',
  'MS Shuttering Plates & C Channels',
  'Custom Manufacturing Sizing',
  'Dealer / Rental Fleet Supply',
  'Pan-India Dispatch Enquiry',
];

const contactContent = `
      <section class="page-banner">
        <div class="container">
          <nav class="breadcrumbs breadcrumbs-dark" aria-label="Breadcrumb"><ol><li><a href="./index.html">Home</a></li><li class="crumb-sep">/</li><li class="crumb-current">Contact Us</li></ol></nav>
          <h1>Contact ${company.name}</h1>
          <div style="margin-top:0.875rem;">${ratingBadgeHtml({ dark: true, linkHref: '#customer-reviews' })}</div>
          <p class="page-banner-lead">Reach our Gurgaon, Haryana sales team directly by phone, WhatsApp, or email for product specifications, bulk pricing, and all-India dispatch.</p>
        </div>
      </section>

      <section class="section bg-white border-b">
        <div class="container grid-split-12" style="align-items:start;">
          <div class="col-span-5" style="display:flex;flex-direction:column;gap:1.5rem;">
            <div class="card" style="padding:1.75rem;background:#f8fafc;">
              <h2 style="font-size:1.25rem;font-weight:700;margin-bottom:1.25rem;">Business Contact Information</h2>
              <div style="display:flex;flex-direction:column;gap:1.125rem;font-size:0.875rem;">
                <div>
                  <p class="kicker" style="margin-bottom:0.2rem;">Business Name</p>
                  <p style="font-size:1rem;font-weight:700;color:#0b1f3a;">${company.name}</p>
                  <p style="font-size:0.8125rem;color:#475569;">${company.market} Bulk Supply</p>
                </div>
                <div>
                  <p class="kicker" style="margin-bottom:0.2rem;">Location</p>
                  <p style="font-weight:600;color:#0f172a;">${company.factoryAddress}</p>
                </div>
                <div>
                  <p class="kicker" style="margin-bottom:0.2rem;">Phone &amp; WhatsApp</p>
                  <a href="${company.phoneHref}" class="tabular-nums" style="font-weight:700;color:#0b1f3a;display:block;">${company.phoneDisplay}</a>
                  <a href="${directWa}" target="_blank" rel="noopener noreferrer" style="color:#c84409;font-weight:600;display:inline-block;margin-top:0.25rem;">Message on WhatsApp &rarr;</a>
                </div>
                <div>
                  <p class="kicker" style="margin-bottom:0.2rem;">Email</p>
                  <a href="${company.emailHref}" style="font-weight:600;color:#0b1f3a;word-break:break-all;">${company.email}</a>
                </div>
              </div>
              <div style="margin-top:1.5rem;display:flex;flex-direction:column;gap:0.75rem;">
                <a href="${company.phoneHref}" class="btn btn-primary btn-lg tabular-nums" style="width:100%;">Call Now: ${company.phoneDisplay}</a>
                <a href="${directWa}" target="_blank" rel="noopener noreferrer" class="btn btn-accent btn-lg" style="width:100%;">WhatsApp Us</a>
                <a href="${company.emailHref}" class="btn btn-outline btn-lg" style="width:100%;">Email Us</a>
              </div>
            </div>

            <div class="card" style="padding:1.5rem;font-size:0.875rem;color:#475569;">
              <h3 style="font-size:1rem;font-weight:700;">Catalogue &amp; Order Policy</h3>
              <p style="margin-top:0.5rem;">${company.minOrderPolicy}</p>
              <a href="./${company.catalogueFile}" download="${company.catalogueFile}" class="btn btn-outline btn-sm" style="margin-top:1rem;">Download Product Catalogue (PDF)</a>
            </div>
          </div>

          <div class="col-span-7">
            <div class="card" style="padding:2rem;">
              <p class="kicker">Direct Sales Desk</p>
              <h2 style="font-size:1.5rem;font-weight:700;">Connect Directly With Our Team</h2>
              <p style="margin-top:0.5rem;font-size:0.9375rem;color:#475569;">Select your requirement below to start an immediate pre-filled WhatsApp conversation, or call and email our sales desk directly.</p>

              <div class="grid-2" style="margin-top:1.5rem;gap:0.75rem;">
                ${contactTopics.map((topic) => `<a href="${buildWhatsAppUrl(topic)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline" style="justify-content:space-between;white-space:normal;text-align:left;padding:0.875rem 1rem;"><span>${topic}</span><span aria-hidden="true">&rarr;</span></a>`).join('\n                ')}
              </div>

              <div style="margin-top:2rem;padding-top:1.5rem;border-top:1px solid #e2e8f0;display:flex;flex-wrap:wrap;gap:0.75rem;">
                <a href="${company.phoneHref}" class="btn btn-primary tabular-nums">Call Now: ${company.phoneDisplay}</a>
                <a href="${directWa}" target="_blank" rel="noopener noreferrer" class="btn btn-accent">Open WhatsApp Chat</a>
                <a href="${company.emailHref}" class="btn btn-outline">Email Us: ${company.email}</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      ${compactTestimonialsSection('Direct Factory Supply & Sales Support')}`;

fs.writeFileSync('contact-us.html', pageShell({
  prefix: './',
  activeNav: 'contact',
  canonicalPath: 'contact-us.html',
  ogImage: 'assets/images/cuplock-vertical.jpg',
  title: `Contact Us | ${company.name} — Gurgaon, Haryana`,
  description: `Call or WhatsApp ${company.phoneDisplay} or email ${company.name} in Gurgaon for steel scaffolding and shuttering prices across India.`,
  jsonLd: [
    productSchemaJsonLd({
      name: `Scaffolding & Shuttering Quotations — ${company.name}`,
      description: `Direct manufacturer sales support for bulk Cuplock scaffolding, adjustable prop jacks, and shuttering plates across India.`,
      url: `${company.siteUrl}/contact-us.html`,
      image: 'assets/images/cuplock-vertical.jpg',
    }),
    {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      name: `Contact ${company.name}`,
      url: `${company.siteUrl}/contact-us.html`,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${company.siteUrl}/index.html` },
        { '@type': 'ListItem', position: 2, name: 'Contact Us', item: `${company.siteUrl}/contact-us.html` },
      ],
    },
  ],
  content: contactContent,
}));

// =========================================================================
// 8. PRIVACY POLICY & TERMS AND CONDITIONS PAGES
// =========================================================================
const privacyContent = `
      <section class="page-banner">
        <div class="container">
          <nav class="breadcrumbs breadcrumbs-dark" aria-label="Breadcrumb"><ol><li><a href="./index.html">Home</a></li><li class="crumb-sep">/</li><li class="crumb-current">Privacy Policy</li></ol></nav>
          <h1>Privacy Policy</h1>
          <div style="margin-top:0.875rem;">${ratingBadgeHtml({ dark: true, linkHref: '#customer-reviews' })}</div>
          <p class="page-banner-lead">How ${company.name} handles business contact enquiries made via phone, WhatsApp, and email.</p>
        </div>
      </section>
      <section class="section bg-white border-b">
        <div class="container prose">
          <section>
            <h2>1. Direct Business Enquiries</h2>
            <p>When you contact ${company.name} directly via phone (<a href="${company.phoneHref}" style="text-decoration:underline;">${company.phoneDisplay}</a>), WhatsApp, or email (<a href="${company.emailHref}" style="text-decoration:underline;">${company.email}</a>), we use your shared contact details strictly to respond with product pricing, availability, and dispatch coordination.</p>
          </section>
          <section>
            <h2>2. Confidentiality of Commercial Details</h2>
            <p>Your business phone number, project location, and requirement details are never sold or shared with third-party marketers.</p>
          </section>
          <section>
            <h2>3. Analytics &amp; Measurement</h2>
            <p>This website uses Google Tag Manager to measure visits and direct contact link interactions (such as phone clicks, WhatsApp clicks, email clicks, and catalogue downloads) to improve B2B service.</p>
          </section>
        </div>
      </section>

      ${compactTestimonialsSection('Trusted B2B Client Feedback')}`;

fs.writeFileSync('privacy-policy.html', pageShell({
  prefix: './',
  activeNav: '',
  canonicalPath: 'privacy-policy.html',
  ogImage: 'assets/images/cuplock-vertical.jpg',
  title: `Privacy Policy | ${company.name}`,
  description: `Read the ${company.name} privacy policy explaining how we handle phone, WhatsApp, and email business enquiries safely across India.`,
  jsonLd: [
    productSchemaJsonLd({
      name: `Scaffolding & Shuttering Systems — ${company.name}`,
      description: `Privacy Policy and B2B direct enquiry standards for ${company.name}, Gurgaon, Haryana.`,
      url: `${company.siteUrl}/privacy-policy.html`,
      image: 'assets/images/cuplock-vertical.jpg',
    }),
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: `Privacy Policy | ${company.name}`,
      url: `${company.siteUrl}/privacy-policy.html`,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${company.siteUrl}/index.html` },
        { '@type': 'ListItem', position: 2, name: 'Privacy Policy', item: `${company.siteUrl}/privacy-policy.html` },
      ],
    },
  ],
  content: privacyContent,
}));

const termsContent = `
      <section class="page-banner">
        <div class="container">
          <nav class="breadcrumbs breadcrumbs-dark" aria-label="Breadcrumb"><ol><li><a href="./index.html">Home</a></li><li class="crumb-sep">/</li><li class="crumb-current">Terms &amp; Conditions</li></ol></nav>
          <h1>Terms &amp; Conditions</h1>
          <div style="margin-top:0.875rem;">${ratingBadgeHtml({ dark: true, linkHref: '#customer-reviews' })}</div>
          <p class="page-banner-lead">Standard website usage and commercial quotation terms for ${company.name}.</p>
        </div>
      </section>
      <section class="section bg-white border-b">
        <div class="container prose">
          <section>
            <h2>1. Website Information &amp; Specifications</h2>
            <p>Product descriptions, photographs, and nominal dimensions shown on ${company.siteUrl} are provided for general B2B reference. Final steel gauges, tolerances, finishes, and technical specifications are confirmed in writing on formal proforma invoices or purchase orders.</p>
          </section>
          <section>
            <h2>2. Quotations, Custom Manufacturing &amp; Dispatch</h2>
            <p>All B2B pricing quotations depend on raw steel rates, order volume, custom dimensions, and transport destination at the time of confirmation. Custom fabricated orders proceed strictly upon written specification confirmation.</p>
          </section>
          <section>
            <h2>3. Site Safety &amp; Engineering Compliance</h2>
            <p>Shuttering and scaffolding equipment must be erected, braced, inspected, and loaded strictly under qualified civil/structural engineering supervision on site and in compliance with project safety norms.</p>
          </section>
          <section>
            <h2>4. Commercial Queries</h2>
            <p>For commercial terms or bulk supply queries, contact ${company.name} at <a href="${company.emailHref}" style="text-decoration:underline;">${company.email}</a> or <a href="${company.phoneHref}" style="text-decoration:underline;">${company.phoneDisplay}</a>.</p>
          </section>
        </div>
      </section>

      ${compactTestimonialsSection('Commercial Terms & Client Trust')}`;

fs.writeFileSync('terms-and-conditions.html', pageShell({
  prefix: './',
  activeNav: '',
  canonicalPath: 'terms-and-conditions.html',
  ogImage: 'assets/images/cuplock-vertical.jpg',
  title: `Terms &amp; Conditions | ${company.name}`,
  description: `Review website usage terms, specification guidelines, and B2B quotation policies for ${company.name} in Gurgaon, Haryana, India.`,
  jsonLd: [
    productSchemaJsonLd({
      name: `Scaffolding & Shuttering Supply Terms — ${company.name}`,
      description: `Commercial quotation and manufacturing supply terms for ${company.name}, Gurgaon, Haryana.`,
      url: `${company.siteUrl}/terms-and-conditions.html`,
      image: 'assets/images/cuplock-vertical.jpg',
    }),
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: `Terms & Conditions | ${company.name}`,
      url: `${company.siteUrl}/terms-and-conditions.html`,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${company.siteUrl}/index.html` },
        { '@type': 'ListItem', position: 2, name: 'Terms & Conditions', item: `${company.siteUrl}/terms-and-conditions.html` },
      ],
    },
  ],
  content: termsContent,
}));

// =========================================================================
// 9. SEO EXPANSION PAGES (Locations, Manufacturers, Industries & Supply)
// =========================================================================
generateSeoExpansionPages({
  company,
  buildWhatsAppUrl,
  products,
  allProducts: allProductPages,
  pictureHtml,
  productCardHtml,
  directContactCtaSection,
  ratingBadgeHtml,
  productSchemaJsonLd,
  compactTestimonialsSection,
  pageShell,
});

// =========================================================================
// 10. SITEMAP.XML (Complete Google Search Console URLs)
// =========================================================================
const lastModDate = '2026-12-13';
const sitemapEntries = [
  { loc: `${company.siteUrl}/index.html`, lastmod: lastModDate },
  { loc: `${company.siteUrl}/about-us.html`, lastmod: lastModDate },
  { loc: `${company.siteUrl}/products.html`, lastmod: lastModDate },
  { loc: `${company.siteUrl}/manufacturing.html`, lastmod: lastModDate },
  { loc: `${company.siteUrl}/blog.html`, lastmod: lastModDate },
  { loc: `${company.siteUrl}/contact-us.html`, lastmod: lastModDate },
  { loc: `${company.siteUrl}/privacy-policy.html`, lastmod: lastModDate },
  { loc: `${company.siteUrl}/terms-and-conditions.html`, lastmod: lastModDate },
  ...allProductPages.map((p) => ({
    loc: `${company.siteUrl}/products/${p.slug}.html`,
    lastmod: lastModDate,
  })),
  ...blogArticles.map((b) => ({
    loc: `${company.siteUrl}/blog/${b.slug}.html`,
    lastmod: lastModDate,
  })),
  ...(fs.existsSync('blog/scaffolding-material-factory-gurgaon.html')
    ? [{ loc: `${company.siteUrl}/blog/scaffolding-material-factory-gurgaon.html`, lastmod: lastModDate }]
    : []),
  ...getAllSeoSitemapPaths().map((rel) => ({
    loc: `${company.siteUrl}/${rel}`,
    lastmod: lastModDate,
  })),
  { loc: `${company.siteUrl}/${company.catalogueFile}`, lastmod: lastModDate },
];

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries
  .map(
    (entry) => `  <url>
    <loc>${entry.loc}</loc>
    <lastmod>${entry.lastmod}</lastmod>
  </url>`
  )
  .join('\n')}
</urlset>
`;
fs.writeFileSync('sitemap.xml', sitemapXml);

console.log(`Generated ${sitemapEntries.length - 1} static HTML pages + PDF sitemap entry for ${company.siteUrl}`);
