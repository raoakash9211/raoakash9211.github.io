import fs from 'fs';
import { locationPages } from './seo-locations.mjs';
import { manufacturerPages } from './seo-manufacturers.mjs';
import { industryPages } from './seo-industries.mjs';
import { buyerIntentPages } from './seo-buyer-intent.mjs';

export function getAllSeoSitemapPaths() {
  return [
    'locations.html',
    'industries.html',
    ...locationPages.map((p) => `locations/${p.slug}.html`),
    ...manufacturerPages.map((p) => `manufacturers/${p.slug}.html`),
    ...industryPages.map((p) => `industries/${p.slug}.html`),
    ...buyerIntentPages.map((p) => `supply/${p.slug}.html`),
  ];
}

export function generateSeoExpansionPages({
  company,
  buildWhatsAppUrl,
  products,
  allProducts = null,
  pictureHtml,
  productCardHtml,
  directContactCtaSection,
  ratingBadgeHtml,
  productSchemaJsonLd,
  compactTestimonialsSection,
  pageShell,
}) {
  fs.mkdirSync('locations', { recursive: true });
  fs.mkdirSync('manufacturers', { recursive: true });
  fs.mkdirSync('industries', { recursive: true });
  fs.mkdirSync('supply', { recursive: true });

  const productBySlug = Object.fromEntries((allProducts || products).map((p) => [p.slug, p]));
  const locBySlug = Object.fromEntries(locationPages.map((l) => [l.slug, l]));
  const mfgBySlug = Object.fromEntries(manufacturerPages.map((m) => [m.slug, m]));
  const indBySlug = Object.fromEntries(industryPages.map((i) => [i.slug, i]));
  const buyBySlug = Object.fromEntries(buyerIntentPages.map((b) => [b.slug, b]));

  function faqHtmlBlock(faqs, heading) {
    return `<section class="section bg-white border-b">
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

  function heroActionRow(waUrl, waProductLabel = '') {
    const productAttr = waProductLabel ? ` data-product="${waProductLabel}"` : '';
    return `<div style="margin-top:1.75rem;display:flex;flex-wrap:wrap;gap:0.75rem;">
            <a href="#contact-section" class="btn btn-white btn-lg">Get Best Price</a>
            <a href="${waUrl}" target="_blank" rel="noopener noreferrer"${productAttr} class="btn btn-accent btn-lg">WhatsApp Now</a>
            <a href="${company.phoneHref}" class="btn btn-outline-dark btn-lg tabular-nums">Call Now: ${company.phoneDisplay}</a>
            <a href="${company.emailHref}" class="btn btn-outline-dark btn-lg">Email Us</a>
          </div>`;
  }

  // =========================================================================
  // HUB 1: ALL-INDIA SUPPLY LOCATIONS DIRECTORY (/locations.html)
  // =========================================================================
  const locationsHubContent = `
      <section class="page-banner">
        <div class="container">
          <nav class="breadcrumbs breadcrumbs-dark" aria-label="Breadcrumb"><ol><li><a href="./index.html">Home</a></li><li class="crumb-sep">/</li><li class="crumb-current">Supply Locations</li></ol></nav>
          <h1>Pan-India Scaffolding &amp; Shuttering Supply Network</h1>
          <div style="margin-top:0.875rem;">${ratingBadgeHtml({ dark: true, linkHref: '#customer-reviews' })}</div>
          <p class="page-banner-lead">Every order is manufactured, inspected, and dispatched directly from our Gurgaon, Haryana facility to construction contractors, EPC teams, builders, and dealers across India.</p>
          ${heroActionRow(buildWhatsAppUrl(), 'Pan-India Supply Enquiry')}
        </div>
      </section>

      <section class="section bg-white border-b">
        <div class="container">
          <div style="max-width:46rem;margin-bottom:2rem;">
            <p class="kicker">Major Cities &amp; NCR Hubs</p>
            <h2 class="section-title">Select Your City</h2>
            <p class="section-lead">Explore city-specific construction applications, featured shuttering and Cuplock products, and direct Gurgaon dispatch routes including Noida and Greater Noida.</p>
          </div>
          <div class="grid-4" style="margin-bottom:3rem;">
            ${locationPages.filter((loc) => loc.locationType === 'city').map((loc) => `<a href="./locations/${loc.slug}.html" class="card card-interactive" style="padding:1.375rem;">
              <p class="card-meta" style="color:#c84409;">City · ${loc.regionTag}</p>
              <h3 style="margin-top:0.375rem;font-size:1.125rem;font-weight:700;">${loc.locationName}</h3>
              <p style="margin-top:0.5rem;font-size:0.8125rem;color:#475569;flex:1;">${loc.primaryKeyword} &mdash; direct Gurgaon manufacturing supply.</p>
              <span class="text-link" style="margin-top:1rem;font-size:0.8125rem;">View Supply Details &rarr;</span>
            </a>`).join('\n            ')}
          </div>

          <div style="max-width:46rem;margin-bottom:2rem;padding-top:2.5rem;border-top:1px solid #e2e8f0;">
            <p class="kicker">Pan-India State Corridors</p>
            <h2 class="section-title">Select Your State</h2>
            <p class="section-lead">Statewide bulk truckload and part-load scaffolding supply dispatched straight from our Gurgaon facility.</p>
          </div>
          <div class="grid-4">
            ${locationPages.filter((loc) => loc.locationType === 'state').map((loc) => `<a href="./locations/${loc.slug}.html" class="card card-interactive" style="padding:1.375rem;">
              <p class="card-meta" style="color:#c84409;">State · ${loc.regionTag}</p>
              <h3 style="margin-top:0.375rem;font-size:1.125rem;font-weight:700;">${loc.locationName}</h3>
              <p style="margin-top:0.5rem;font-size:0.8125rem;color:#475569;flex:1;">${loc.primaryKeyword} &mdash; direct Gurgaon manufacturing supply.</p>
              <span class="text-link" style="margin-top:1rem;font-size:0.8125rem;">View Supply Details &rarr;</span>
            </a>`).join('\n            ')}
          </div>
        </div>
      </section>

      <section class="section bg-light border-b">
        <div class="container grid-2">
          <div class="card" style="padding:1.75rem;">
            <h2 style="font-size:1.25rem;font-weight:700;">Single Manufacturing Base in Gurgaon, Haryana</h2>
            <p style="margin-top:0.75rem;font-size:0.9375rem;color:#475569;">All fabrication, jig-aligned welding, thread inspection, and batch bundling take place at our Gurgaon facility. We coordinate full-truckload and consolidated part-load dispatches transparently across India rather than running unverified third-party sub-depots.</p>
          </div>
          <div class="card" style="padding:1.75rem;">
            <h2 style="font-size:1.25rem;font-weight:700;">Browse Products &amp; Industry Solutions</h2>
            <p style="margin-top:0.75rem;font-size:0.9375rem;color:#475569;">Review technical equipment options across our <a href="./products.html" class="text-link">${products.length} scaffolding &amp; shuttering products</a> or explore buyer guides on our <a href="./industries.html" class="text-link">Industries &amp; Bulk Supply Directory</a>.</p>
          </div>
        </div>
      </section>

      ${compactTestimonialsSection('Pan-India Scaffolding Supply')}
      ${directContactCtaSection('./')}`;

  fs.writeFileSync('locations.html', pageShell({
    prefix: './',
    activeNav: '',
    canonicalPath: 'locations.html',
    ogImage: 'assets/images/cuplock-vertical.jpg',
    title: `Pan-India Supply Locations | Scaffolding Manufacturer — ${company.name}`,
    description: 'Check pan-India scaffolding and shuttering dispatch from Gurgaon to Delhi NCR, Haryana, Punjab, Rajasthan, UP, Gujarat, and Maharashtra.',
    ogType: 'product',
    jsonLd: [
      productSchemaJsonLd({
        name: `Pan-India Scaffolding & Shuttering Supply — ${company.name}`,
        description: 'Explore pan-India scaffolding & shuttering supply from Gurgaon across Delhi NCR, Haryana, Punjab, Chandigarh, Rajasthan, UP, Maharashtra, Gujarat, HP & Uttarakhand.',
        url: `${company.siteUrl}/locations.html`,
        image: 'assets/images/cuplock-vertical.jpg',
      }),
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Pan-India Scaffolding & Shuttering Supply Network',
        description: 'Direct Gurgaon manufacturing and pan-India scaffolding & shuttering supply locations across cities and states.',
        url: `${company.siteUrl}/locations.html`,
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${company.siteUrl}/index.html` },
          { '@type': 'ListItem', position: 2, name: 'Supply Locations', item: `${company.siteUrl}/locations.html` },
        ],
      },
    ],
    content: locationsHubContent,
  }));

  // =========================================================================
  // HUB 2: INDUSTRIES, MANUFACTURERS & BUYER-INTENT DIRECTORY (/industries.html)
  // =========================================================================
  const industriesHubContent = `
      <section class="page-banner">
        <div class="container">
          <nav class="breadcrumbs breadcrumbs-dark" aria-label="Breadcrumb"><ol><li><a href="./index.html">Home</a></li><li class="crumb-sep">/</li><li class="crumb-current">Industries &amp; Bulk Supply</li></ol></nav>
          <h1>Industries Served, Product Manufacturing &amp; Pricing Guides</h1>
          <div style="margin-top:0.875rem;">${ratingBadgeHtml({ dark: true, linkHref: '#customer-reviews' })}</div>
          <p class="page-banner-lead">Sector-specific equipment guidance, specialized manufacturer pages, and transparent B2B price breakdowns from our Gurgaon, Haryana manufacturing unit.</p>
          ${heroActionRow(buildWhatsAppUrl(), 'Bulk Industry Supply Enquiry')}
        </div>
      </section>

      <section class="section bg-white border-b">
        <div class="container">
          <p class="kicker">Construction &amp; Infrastructure Sectors</p>
          <h2 class="section-title">Industries We Serve</h2>
          <p class="section-lead" style="margin-bottom:2rem;">Dedicated equipment guides for civil contractors, rental fleets, developers, and material dealers across India.</p>
          <div class="grid-4">
            ${industryPages.map((ind) => `<a href="./industries/${ind.slug}.html" class="card card-interactive" style="padding:1.375rem;">
              <p class="card-meta" style="color:#c84409;">Industry Sector</p>
              <h3 style="margin-top:0.375rem;font-size:1.0625rem;font-weight:700;">${ind.industryName}</h3>
              <p style="margin-top:0.5rem;font-size:0.8125rem;color:#475569;flex:1;">${ind.seoDescription}</p>
              <span class="text-link" style="margin-top:1rem;font-size:0.8125rem;">View Industry Guide &rarr;</span>
            </a>`).join('\n            ')}
          </div>
        </div>
      </section>

      <section class="section bg-light border-b">
        <div class="container">
          <p class="kicker">Specialized Production Lines</p>
          <h2 class="section-title">Product-Specific Manufacturer Pages</h2>
          <p class="section-lead" style="margin-bottom:2rem;">Learn how each scaffolding and formwork line is welded, inspected, finished, and bundled at our Gurgaon plant.</p>
          <div class="grid-3">
            ${manufacturerPages.map((m) => `<a href="./manufacturers/${m.slug}.html" class="card card-interactive" style="padding:1.375rem;">
              <p class="card-meta" style="color:#c84409;">Direct Manufacturing</p>
              <h3 style="margin-top:0.375rem;font-size:1.0625rem;font-weight:700;">${m.pageTitleShort}</h3>
              <p style="margin-top:0.5rem;font-size:0.8125rem;color:#475569;flex:1;">${m.heroLead}</p>
              <span class="text-link" style="margin-top:1rem;font-size:0.8125rem;">Explore Manufacturing &rarr;</span>
            </a>`).join('\n            ')}
          </div>
        </div>
      </section>

      <section class="section bg-white border-b">
        <div class="container">
          <p class="kicker">Procurement &amp; Rate Guides</p>
          <h2 class="section-title">Wholesale Supply &amp; Price Guides in India</h2>
          <p class="section-lead" style="margin-bottom:2rem;">Transparent guidance on wholesale bundling, bulk Cuplock grids, and unit cost factors.</p>
          <div class="grid-3">
            ${buyerIntentPages.map((b) => `<a href="./supply/${b.slug}.html" class="card card-interactive" style="padding:1.375rem;background:#f8fafc;">
              <p class="card-meta" style="color:#c84409;">Buyer &amp; Pricing Guide</p>
              <h3 style="margin-top:0.375rem;font-size:1.0625rem;font-weight:700;">${b.shortLabel}</h3>
              <p style="margin-top:0.5rem;font-size:0.8125rem;color:#475569;flex:1;">${b.heroLead}</p>
              <span class="text-link" style="margin-top:1rem;font-size:0.8125rem;">Read Supply Guide &rarr;</span>
            </a>`).join('\n            ')}
          </div>
        </div>
      </section>

      ${compactTestimonialsSection('Industries & Bulk Supply Solutions')}
      ${directContactCtaSection('./')}`;

  fs.writeFileSync('industries.html', pageShell({
    prefix: './',
    activeNav: '',
    canonicalPath: 'industries.html',
    ogImage: 'assets/images/shuttering-plates.jpg',
    title: `Industries Served & Bulk Supply Guides | ${company.name}`,
    description: 'Explore steel scaffolding and formwork guides by construction sector, manufacturing capability, and wholesale pricing across India.',
    ogType: 'product',
    jsonLd: [
      productSchemaJsonLd({
        name: `Industrial Scaffolding & Formwork Solutions — ${company.name}`,
        description: 'Explore scaffolding solutions by construction industry, specialized manufacturing lines, and wholesale material pricing guides from Gurgaon, India.',
        url: `${company.siteUrl}/industries.html`,
        image: 'assets/images/shuttering-plates.jpg',
      }),
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: `Industries Served & Bulk Supply Guides | ${company.name}`,
        description: 'Sector-specific scaffolding and formwork solutions, production guides, and wholesale pricing information across India.',
        url: `${company.siteUrl}/industries.html`,
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${company.siteUrl}/index.html` },
          { '@type': 'ListItem', position: 2, name: 'Industries & Bulk Supply', item: `${company.siteUrl}/industries.html` },
        ],
      },
    ],
    content: industriesHubContent,
  }));

  // =========================================================================
  // BATCH 1: 16 LOCATION LANDING PAGES (/locations/*.html)
  // =========================================================================
  locationPages.forEach((loc) => {
    const prodList = loc.featuredProductSlugs.map((s) => productBySlug[s]).filter(Boolean);
    const relLocList = loc.relatedLocations.map((s) => locBySlug[s]).filter(Boolean);
    const waUrl = buildWhatsAppUrl(`Scaffolding & Shuttering Materials for ${loc.locationName}`);

    const content = `
      <section class="page-banner">
        <div class="container">
          <nav class="breadcrumbs breadcrumbs-dark" aria-label="Breadcrumb"><ol><li><a href="../index.html">Home</a></li><li class="crumb-sep">/</li><li><a href="../locations.html">Supply Locations</a></li><li class="crumb-sep">/</li><li class="crumb-current">${loc.locationName}</li></ol></nav>
          <p class="kicker kicker-light">${loc.primaryKeyword} &middot; ${loc.regionTag}</p>
          <h1>${loc.heroHeadline}</h1>
          <div style="margin-top:0.875rem;">${ratingBadgeHtml({ dark: true, linkHref: '#customer-reviews' })}</div>
          <p class="page-banner-lead">${loc.heroLead}</p>
          ${heroActionRow(waUrl, `Scaffolding Supply for ${loc.locationName}`)}
        </div>
      </section>

      <section class="section bg-white border-b">
        <div class="container grid-split-12" style="align-items:start;">
          <div class="col-span-7" style="display:flex;flex-direction:column;gap:1.25rem;">
            <p class="kicker">Local Project Applications</p>
            <h2 class="section-title text-balance">${loc.localContextHeading}</h2>
            ${loc.localContextParagraphs.map((p) => `<p style="color:#475569;">${p}</p>`).join('\n            ')}
            <h3 style="font-size:1.125rem;font-weight:700;margin-top:0.5rem;">Key Construction Applications in ${loc.locationName}</h3>
            <ul class="check-list">
              ${loc.applications.map((app) => `<li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg><span>${app}</span></li>`).join('\n              ')}
            </ul>
          </div>
          <div class="col-span-5" style="display:flex;flex-direction:column;gap:1.5rem;">
            <div class="card" style="padding:1.75rem;background:#f8fafc;">
              <p class="kicker">Direct Gurgaon Dispatch</p>
              <h2 style="font-size:1.25rem;font-weight:700;">${loc.logisticsHeading}</h2>
              ${loc.logisticsParagraphs.map((p) => `<p style="margin-top:0.75rem;font-size:0.875rem;color:#475569;">${p}</p>`).join('\n              ')}
            </div>
            <div class="card" style="padding:1.5rem;">
              <h3 style="font-size:1rem;font-weight:700;">Specifications &amp; Bulk Purchasing</h3>
              <p style="margin-top:0.5rem;font-size:0.875rem;color:#475569;">Every item can be ordered in standard specs or custom project dimensions. Check unit cost drivers in our <a href="../supply/scaffolding-material-price-india.html" class="text-link">Scaffolding Price Guide</a> or explore <a href="../supply/wholesale-scaffolding-material-supplier.html" class="text-link">Wholesale Supply</a>.</p>
              <div style="margin-top:1rem;display:flex;flex-wrap:wrap;gap:0.5rem;">
                <a href="${waUrl}" target="_blank" rel="noopener noreferrer" data-product="Quote for ${loc.locationName}" class="btn btn-accent btn-sm">Get Best Price</a>
                <a href="${company.phoneHref}" class="btn btn-primary btn-sm tabular-nums">Call Now</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="section bg-light border-b">
        <div class="container">
          <div class="section-header-row">
            <div>
              <p class="kicker">Available Equipment</p>
              <h2 class="section-title">Products Supplied to ${loc.locationName} From Gurgaon</h2>
              <p class="section-lead">Complete range of mild steel shuttering plates, Cuplock scaffolding grids, adjustable prop jacks, C channels, and accessories available for bulk dispatch.</p>
            </div>
            <a href="../products.html" class="btn btn-outline">Browse All ${products.length} Products &rarr;</a>
          </div>
          <div class="grid-3">
            ${prodList.map((p) => productCardHtml(p, '../')).join('\n            ')}
          </div>
        </div>
      </section>

      <section class="section bg-white border-b">
        <div class="container grid-split-12" style="align-items:start;">
          <div class="col-span-6">
            <div class="card" style="padding:1.75rem;">
              <h2 style="font-size:1.25rem;font-weight:700;">How Buyers in ${loc.locationName} Request Quotations</h2>
              <p style="margin-top:0.75rem;font-size:0.9375rem;color:#475569;">Share your required product list (e.g. MS Cuplock Standards, Ledgers, Adjustable Props, Shuttering Plates, or C Channels), approximate quantities, desired dimensions, and unloading point in ${loc.locationName}.</p>
              <p style="margin-top:0.75rem;font-size:0.9375rem;color:#475569;">Our Gurgaon sales desk confirms factory pricing, fabrication availability, and transport options directly via WhatsApp (<a href="${company.phoneHref}" class="text-link">${company.phoneDisplay}</a>) or email (<a href="${company.emailHref}" class="text-link">${company.email}</a>).</p>
              <div style="margin-top:1.25rem;display:flex;flex-wrap:wrap;gap:0.625rem;">
                <a href="../industries/building-contractors.html" class="text-link" style="font-size:0.8125rem;">Building Contractors &rarr;</a>
                <a href="../industries/scaffolding-rental-companies.html" class="text-link" style="font-size:0.8125rem;">Rental Fleets &rarr;</a>
                <a href="../manufacturers/cuplock-scaffolding-manufacturer-india.html" class="text-link" style="font-size:0.8125rem;">Cuplock Manufacturing &rarr;</a>
              </div>
            </div>
          </div>
          <div class="col-span-6">
            <div class="card" style="padding:1.75rem;background:#f8fafc;">
              <h2 style="font-size:1.25rem;font-weight:700;">Nearby &amp; Pan-India Supply Corridors</h2>
              <p style="margin-top:0.5rem;font-size:0.875rem;color:#475569;">Also dispatching from Gurgaon across nearby regions and industrial hubs:</p>
              <div class="grid-2" style="margin-top:1rem;gap:0.75rem;">
                ${relLocList.map((rl) => `<a href="../locations/${rl.slug}.html" class="card" style="padding:0.875rem 1rem;">
                  <span style="font-size:0.75rem;color:#c84409;font-weight:600;">${rl.regionTag}</span>
                  <span style="font-size:0.9375rem;font-weight:700;color:#0b1f3a;margin-top:0.125rem;">${rl.locationName} &rarr;</span>
                </a>`).join('\n                ')}
              </div>
              <a href="../locations.html" class="text-link" style="margin-top:1rem;">View All ${locationPages.length} Pan-India Supply Locations &rarr;</a>
            </div>
          </div>
        </div>
      </section>

      ${compactTestimonialsSection(loc.locationName)}
      ${faqHtmlBlock(loc.faqs, `Frequently Asked Questions &mdash; Supply to ${loc.locationName}`)}
      ${directContactCtaSection('../', `Scaffolding Supply for ${loc.locationName}`)}`;

    const locThumb = prodList[0] ? prodList[0].image : 'assets/images/cuplock-vertical.jpg';

    fs.writeFileSync(`locations/${loc.slug}.html`, pageShell({
      prefix: '../',
      activeNav: '',
      canonicalPath: `locations/${loc.slug}.html`,
      ogImage: locThumb,
      title: loc.seoTitle,
      description: loc.seoDescription,
      ogType: 'product',
      jsonLd: [
        productSchemaJsonLd({
          name: `${loc.primaryKeyword} — Scaffolding & Shuttering Supply`,
          description: loc.seoDescription,
          url: `${company.siteUrl}/locations/${loc.slug}.html`,
          image: locThumb,
        }),
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: loc.primaryKeyword,
          description: loc.seoDescription,
          provider: {
            '@type': 'Organization',
            name: company.name,
            url: `${company.siteUrl}/index.html`,
            telephone: company.phoneE164,
            email: company.email,
            address: {
              '@type': 'PostalAddress',
              addressLocality: 'Gurgaon',
              addressRegion: 'Haryana',
              addressCountry: 'IN',
            },
          },
          areaServed: { '@type': 'Place', name: `${loc.locationName}, India` },
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${company.siteUrl}/index.html` },
            { '@type': 'ListItem', position: 2, name: 'Supply Locations', item: `${company.siteUrl}/locations.html` },
            { '@type': 'ListItem', position: 3, name: loc.locationName, item: `${company.siteUrl}/locations/${loc.slug}.html` },
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: loc.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
        },
      ],
      productContextName: `Scaffolding Supply for ${loc.locationName}`,
      content,
    }));
  });

  // =========================================================================
  // BATCH 2: 9 PRODUCT MANUFACTURER-INTENT PAGES (/manufacturers/*.html)
  // =========================================================================
  manufacturerPages.forEach((mfg) => {
    const linkedProds = mfg.linkedProductSlugs.map((s) => productBySlug[s]).filter(Boolean);
    const relMfgs = mfg.relatedManufacturerSlugs.map((s) => mfgBySlug[s]).filter(Boolean);
    const waUrl = buildWhatsAppUrl(mfg.pageTitleShort);

    const content = `
      <section class="page-banner">
        <div class="container">
          <nav class="breadcrumbs breadcrumbs-dark" aria-label="Breadcrumb"><ol><li><a href="../index.html">Home</a></li><li class="crumb-sep">/</li><li><a href="../products.html">Products</a></li><li class="crumb-sep">/</li><li class="crumb-current">${mfg.pageTitleShort}</li></ol></nav>
          <p class="kicker kicker-light">${mfg.primaryKeyword} &middot; Gurgaon Facility</p>
          <h1>${mfg.heroHeadline}</h1>
          <div style="margin-top:0.875rem;">${ratingBadgeHtml({ dark: true, linkHref: '#customer-reviews' })}</div>
          <p class="page-banner-lead">${mfg.heroLead}</p>
          ${heroActionRow(waUrl, mfg.pageTitleShort)}
        </div>
      </section>

      <section class="section bg-white border-b">
        <div class="container grid-split-12" style="align-items:start;">
          <div class="col-span-5">
            <div style="border:1px solid #e2e8f0;background:#ffffff;padding:1.25rem;aspect-ratio:4/3;overflow:hidden;">
              ${pictureHtml('../', mfg.image, mfg.imageAlt, { style: 'width:100%;height:100%;object-fit:contain;', eager: true })}
            </div>
            <div class="card" style="padding:1.25rem;margin-top:1.25rem;background:#f8fafc;">
              <h2 style="font-size:1rem;font-weight:700;">Production Standards Checklist</h2>
              <ul class="check-list" style="margin-top:0.875rem;">
                ${mfg.specsChecklist.map((item) => `<li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg><span>${item}</span></li>`).join('\n                ')}
              </ul>
            </div>
          </div>
          <div class="col-span-7" style="display:flex;flex-direction:column;gap:1.5rem;">
            ${mfg.sections.map((sec) => `<div>
              <h2 style="font-size:1.5rem;font-weight:700;">${sec.heading}</h2>
              ${sec.paragraphs.map((p) => `<p style="margin-top:0.75rem;color:#475569;">${p}</p>`).join('\n              ')}
            </div>`).join('\n            ')}

            <div class="card" style="padding:1.5rem;background:#f8fafc;">
              <h2 style="font-size:1.125rem;font-weight:700;">Pan-India Supply &amp; Procurement Resources</h2>
              <p style="margin-top:0.5rem;font-size:0.875rem;color:#475569;">Review rate drivers or request direct truckload supply from Gurgaon across major construction hubs:</p>
              <div style="margin-top:1rem;display:flex;flex-wrap:wrap;gap:0.75rem;font-size:0.8125rem;">
                <a href="../supply/scaffolding-material-price-india.html" class="text-link">Scaffolding Price Guide &rarr;</a>
                <a href="../supply/wholesale-scaffolding-material-supplier.html" class="text-link">Wholesale Supply &rarr;</a>
                <a href="../locations/scaffolding-manufacturer-delhi-ncr.html" class="text-link">Delhi NCR &rarr;</a>
                <a href="../locations/scaffolding-manufacturer-mumbai.html" class="text-link">Mumbai &rarr;</a>
                <a href="../locations/scaffolding-manufacturer-jaipur.html" class="text-link">Jaipur &rarr;</a>
                <a href="../locations.html" class="text-link">All Supply Locations &rarr;</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="section bg-light border-b">
        <div class="container">
          <div class="section-header-row">
            <div>
              <p class="kicker">Technical Product Pages</p>
              <h2 class="section-title">Matching Manufactured Products &amp; Specifications</h2>
            </div>
            <a href="../products.html" class="btn btn-outline">View All ${products.length} Products &rarr;</a>
          </div>
          <div class="grid-4">
            ${linkedProds.map((p) => productCardHtml(p, '../')).join('\n            ')}
          </div>
        </div>
      </section>

      <section class="section bg-white border-b">
        <div class="container">
          <h2 style="font-size:1.375rem;font-weight:700;margin-bottom:1.25rem;">Related Manufacturing Capabilities</h2>
          <div class="grid-4">
            ${relMfgs.map((rm) => `<a href="../manufacturers/${rm.slug}.html" class="card card-interactive" style="padding:1.25rem;">
              <p class="card-meta" style="color:#c84409;">Manufacturing</p>
              <h3 style="margin-top:0.25rem;font-size:1rem;font-weight:700;">${rm.pageTitleShort}</h3>
              <span class="text-link" style="margin-top:0.75rem;font-size:0.8125rem;">Read Details &rarr;</span>
            </a>`).join('\n            ')}
          </div>
        </div>
      </section>

      ${compactTestimonialsSection(mfg.pageTitleShort)}
      ${faqHtmlBlock(mfg.faqs, `Frequently Asked Questions &mdash; ${mfg.pageTitleShort}`)}
      ${directContactCtaSection('../', mfg.pageTitleShort)}`;

    fs.writeFileSync(`manufacturers/${mfg.slug}.html`, pageShell({
      prefix: '../',
      activeNav: 'products',
      canonicalPath: `manufacturers/${mfg.slug}.html`,
      ogImage: mfg.image,
      title: mfg.seoTitle,
      description: mfg.seoDescription,
      ogType: 'product',
      jsonLd: [
        productSchemaJsonLd({
          name: mfg.pageTitleShort,
          description: mfg.seoDescription,
          image: mfg.image,
          url: `${company.siteUrl}/manufacturers/${mfg.slug}.html`,
        }),
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${company.siteUrl}/index.html` },
            { '@type': 'ListItem', position: 2, name: 'Products', item: `${company.siteUrl}/products.html` },
            { '@type': 'ListItem', position: 3, name: mfg.pageTitleShort, item: `${company.siteUrl}/manufacturers/${mfg.slug}.html` },
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: mfg.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
        },
      ],
      productContextName: mfg.pageTitleShort,
      content,
    }));
  });

  // =========================================================================
  // BATCH 3: 8 INDUSTRY-BASED LANDING PAGES (/industries/*.html)
  // =========================================================================
  industryPages.forEach((ind) => {
    const indProds = ind.productSlugs.map((s) => productBySlug[s]).filter(Boolean);
    const relInds = ind.relatedIndustrySlugs.map((s) => indBySlug[s]).filter(Boolean);
    const waUrl = buildWhatsAppUrl(`${ind.industryName} Bulk Scaffolding Supply`);

    const content = `
      <section class="page-banner">
        <div class="container">
          <nav class="breadcrumbs breadcrumbs-dark" aria-label="Breadcrumb"><ol><li><a href="../index.html">Home</a></li><li class="crumb-sep">/</li><li><a href="../industries.html">Industries</a></li><li class="crumb-sep">/</li><li class="crumb-current">${ind.industryName}</li></ol></nav>
          <p class="kicker kicker-light">${ind.primaryKeyword} &middot; Pan-India</p>
          <h1>${ind.heroHeadline}</h1>
          <div style="margin-top:0.875rem;">${ratingBadgeHtml({ dark: true, linkHref: '#customer-reviews' })}</div>
          <p class="page-banner-lead">${ind.heroLead}</p>
          ${heroActionRow(waUrl, `${ind.industryName} Scaffolding Supply`)}
        </div>
      </section>

      <section class="section bg-white border-b">
        <div class="container grid-split-12" style="align-items:start;">
          <div class="col-span-7" style="display:flex;flex-direction:column;gap:1.5rem;">
            ${ind.sections.map((sec) => `<div>
              <h2 style="font-size:1.5rem;font-weight:700;">${sec.heading}</h2>
              ${sec.paragraphs.map((p) => `<p style="margin-top:0.75rem;color:#475569;">${p}</p>`).join('\n              ')}
            </div>`).join('\n            ')}
          </div>
          <div class="col-span-5" style="display:flex;flex-direction:column;gap:1.5rem;">
            <div class="card" style="padding:1.75rem;background:#f8fafc;">
              <h2 style="font-size:1.125rem;font-weight:700;">Site Applications for ${ind.industryName}</h2>
              <ul class="check-list" style="margin-top:1rem;">
                ${ind.applications.map((app) => `<li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg><span>${app}</span></li>`).join('\n                ')}
              </ul>
            </div>
            <div class="card" style="padding:1.5rem;">
              <h3 style="font-size:1rem;font-weight:700;">Pricing &amp; Direct Factory Supply</h3>
              <p style="margin-top:0.5rem;font-size:0.875rem;color:#475569;">Review <a href="../supply/wholesale-scaffolding-material-supplier.html" class="text-link">Wholesale Supply Terms</a>, <a href="../supply/scaffolding-material-price-india.html" class="text-link">India Price Guide</a>, or check dispatch across <a href="../locations.html" class="text-link">All-India Locations</a>.</p>
            </div>
          </div>
        </div>
      </section>

      <section class="section bg-light border-b">
        <div class="container">
          <div class="section-header-row">
            <div>
              <p class="kicker">Recommended Equipment</p>
              <h2 class="section-title">Key Products for ${ind.industryName}</h2>
            </div>
            <a href="../products.html" class="btn btn-outline">Browse All Products &rarr;</a>
          </div>
          <div class="grid-3">
            ${indProds.map((p) => productCardHtml(p, '../')).join('\n            ')}
          </div>
        </div>
      </section>

      <section class="section bg-white border-b">
        <div class="container">
          <h2 style="font-size:1.375rem;font-weight:700;margin-bottom:1.25rem;">Other Sectors &amp; Supply Partners</h2>
          <div class="grid-4">
            ${relInds.map((ri) => `<a href="../industries/${ri.slug}.html" class="card card-interactive" style="padding:1.25rem;">
              <p class="card-meta" style="color:#c84409;">Industry Sector</p>
              <h3 style="margin-top:0.25rem;font-size:1rem;font-weight:700;">${ri.industryName}</h3>
              <span class="text-link" style="margin-top:0.75rem;font-size:0.8125rem;">View Solutions &rarr;</span>
            </a>`).join('\n            ')}
          </div>
        </div>
      </section>

      ${compactTestimonialsSection(ind.industryName)}
      ${faqHtmlBlock(ind.faqs, `Frequently Asked Questions &mdash; ${ind.industryName}`)}
      ${directContactCtaSection('../', `${ind.industryName} Scaffolding Supply`)}`;

    const indThumb = indProds[0] ? indProds[0].image : 'assets/images/cuplock-vertical.jpg';

    fs.writeFileSync(`industries/${ind.slug}.html`, pageShell({
      prefix: '../',
      activeNav: '',
      canonicalPath: `industries/${ind.slug}.html`,
      ogImage: indThumb,
      title: ind.seoTitle,
      description: ind.seoDescription,
      ogType: 'product',
      jsonLd: [
        productSchemaJsonLd({
          name: `${ind.primaryKeyword} — Scaffolding & Shuttering Equipment`,
          description: ind.seoDescription,
          url: `${company.siteUrl}/industries/${ind.slug}.html`,
          image: indThumb,
        }),
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: ind.primaryKeyword,
          description: ind.seoDescription,
          provider: {
            '@type': 'Organization',
            name: company.name,
            url: `${company.siteUrl}/index.html`,
            telephone: company.phoneE164,
            email: company.email,
            address: {
              '@type': 'PostalAddress',
              addressLocality: 'Gurgaon',
              addressRegion: 'Haryana',
              addressCountry: 'IN',
            },
          },
          areaServed: 'India',
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${company.siteUrl}/index.html` },
            { '@type': 'ListItem', position: 2, name: 'Industries', item: `${company.siteUrl}/industries.html` },
            { '@type': 'ListItem', position: 3, name: ind.industryName, item: `${company.siteUrl}/industries/${ind.slug}.html` },
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: ind.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
        },
      ],
      productContextName: `${ind.industryName} Scaffolding Supply`,
      content,
    }));
  });

  // =========================================================================
  // BATCH 4: 6 BUYER-INTENT & PRICING PAGES (/supply/*.html)
  // =========================================================================
  buyerIntentPages.forEach((buy) => {
    const buyProds = buy.linkedProductSlugs.map((s) => productBySlug[s]).filter(Boolean);
    const relBuys = buy.relatedIntentSlugs.map((s) => buyBySlug[s]).filter(Boolean);
    const waUrl = buildWhatsAppUrl(buy.primaryKeyword);

    const content = `
      <section class="page-banner">
        <div class="container">
          <nav class="breadcrumbs breadcrumbs-dark" aria-label="Breadcrumb"><ol><li><a href="../index.html">Home</a></li><li class="crumb-sep">/</li><li><a href="../industries.html">Supply &amp; Pricing</a></li><li class="crumb-sep">/</li><li class="crumb-current">${buy.shortLabel}</li></ol></nav>
          <p class="kicker kicker-light">${buy.primaryKeyword} &middot; Direct Factory</p>
          <h1>${buy.heroHeadline}</h1>
          <div style="margin-top:0.875rem;">${ratingBadgeHtml({ dark: true, linkHref: '#customer-reviews' })}</div>
          <p class="page-banner-lead">${buy.heroLead}</p>
          ${heroActionRow(waUrl, buy.primaryKeyword)}
        </div>
      </section>

      <section class="section bg-white border-b">
        <div class="container grid-split-12" style="align-items:start;">
          <div class="col-span-6" style="display:flex;flex-direction:column;gap:1.5rem;">
            ${buy.sections.map((sec) => `<div>
              <h2 style="font-size:1.5rem;font-weight:700;">${sec.heading}</h2>
              ${sec.paragraphs.map((p) => `<p style="margin-top:0.75rem;color:#475569;">${p}</p>`).join('\n              ')}
            </div>`).join('\n            ')}
          </div>
          <div class="col-span-6" style="display:flex;flex-direction:column;gap:1.5rem;">
            <div class="card" style="padding:1.75rem;">
              <h2 style="font-size:1.25rem;font-weight:700;margin-bottom:1rem;">${buy.factorsTableHeading}</h2>
              <div style="overflow-x:auto;">
                <table class="spec-table">
                  <thead><tr><th>Parameter</th><th>Procurement Consideration</th></tr></thead>
                  <tbody>
                    ${buy.factorsRows.map(([k, v]) => `<tr><td>${k}</td><td>${v}</td></tr>`).join('\n                    ')}
                  </tbody>
                </table>
              </div>
            </div>
            <div class="card" style="padding:1.5rem;background:#f8fafc;">
              <h3 style="font-size:1rem;font-weight:700;">Pan-India Supply &amp; Industry Hubs</h3>
              <p style="margin-top:0.5rem;font-size:0.875rem;color:#475569;">Direct factory dispatches from Gurgaon serve <a href="../locations/scaffolding-manufacturer-delhi-ncr.html" class="text-link">Delhi NCR</a>, <a href="../locations/scaffolding-manufacturer-punjab.html" class="text-link">Punjab</a>, <a href="../locations/scaffolding-manufacturer-rajasthan.html" class="text-link">Rajasthan</a>, <a href="../locations/scaffolding-manufacturer-uttar-pradesh.html" class="text-link">UP</a>, <a href="../locations/scaffolding-manufacturer-maharashtra.html" class="text-link">Maharashtra</a>, and <a href="../locations.html" class="text-link">All Locations</a>.</p>
            </div>
          </div>
        </div>
      </section>

      <section class="section bg-light border-b">
        <div class="container">
          <div class="section-header-row">
            <div>
              <p class="kicker">Direct Factory Range</p>
              <h2 class="section-title">Products Covered Under ${buy.shortLabel}</h2>
            </div>
            <a href="../products.html" class="btn btn-outline">View All ${products.length} Products &rarr;</a>
          </div>
          <div class="grid-3">
            ${buyProds.map((p) => productCardHtml(p, '../')).join('\n            ')}
          </div>
        </div>
      </section>

      <section class="section bg-white border-b">
        <div class="container">
          <h2 style="font-size:1.375rem;font-weight:700;margin-bottom:1.25rem;">Related Wholesale &amp; Pricing Guides</h2>
          <div class="grid-3">
            ${relBuys.map((rb) => `<a href="../supply/${rb.slug}.html" class="card card-interactive" style="padding:1.25rem;">
              <p class="card-meta" style="color:#c84409;">Procurement Guide</p>
              <h3 style="margin-top:0.25rem;font-size:1rem;font-weight:700;">${rb.shortLabel}</h3>
              <p style="margin-top:0.5rem;font-size:0.8125rem;color:#475569;">${rb.seoDescription}</p>
              <span class="text-link" style="margin-top:0.75rem;font-size:0.8125rem;">Read Guide &rarr;</span>
            </a>`).join('\n            ')}
          </div>
        </div>
      </section>

      ${compactTestimonialsSection(buy.shortLabel)}
      ${faqHtmlBlock(buy.faqs, `Frequently Asked Questions &mdash; ${buy.shortLabel}`)}
      ${directContactCtaSection('../', buy.primaryKeyword)}`;

    const buyThumb = buyProds[0] ? buyProds[0].image : 'assets/images/shuttering-plates.jpg';

    fs.writeFileSync(`supply/${buy.slug}.html`, pageShell({
      prefix: '../',
      activeNav: '',
      canonicalPath: `supply/${buy.slug}.html`,
      ogImage: buyThumb,
      title: buy.seoTitle,
      description: buy.seoDescription,
      ogType: 'product',
      jsonLd: [
        productSchemaJsonLd({
          name: buy.primaryKeyword,
          description: buy.seoDescription,
          url: `${company.siteUrl}/supply/${buy.slug}.html`,
          image: buyThumb,
        }),
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: buy.primaryKeyword,
          description: buy.seoDescription,
          provider: {
            '@type': 'Organization',
            name: company.name,
            url: `${company.siteUrl}/index.html`,
            telephone: company.phoneE164,
            email: company.email,
            address: {
              '@type': 'PostalAddress',
              addressLocality: 'Gurgaon',
              addressRegion: 'Haryana',
              addressCountry: 'IN',
            },
          },
          areaServed: 'India',
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${company.siteUrl}/index.html` },
            { '@type': 'ListItem', position: 2, name: 'Supply & Pricing', item: `${company.siteUrl}/industries.html` },
            { '@type': 'ListItem', position: 3, name: buy.shortLabel, item: `${company.siteUrl}/supply/${buy.slug}.html` },
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: buy.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
        },
      ],
      productContextName: buy.primaryKeyword,
      content,
    }));
  });
}
