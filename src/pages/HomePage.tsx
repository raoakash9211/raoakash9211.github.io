import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Factory,
  MessageSquare,
  Phone,
  Ruler,
  Truck,
} from 'lucide-react';
import { companyData, buildWhatsAppUrl } from '../data/company';
import { mediaConfig } from '../data/mediaConfig';
import { products } from '../data/products';
import { blogArticles } from '../data/blog';
import { SeoHead } from '../components/SeoHead';
import { ProductCard } from '../components/ProductCard';
import { FacilityPlaceholder } from '../components/FacilityPlaceholder';
import { CatalogueSection } from '../components/CatalogueSection';

export const HomePage: React.FC = () => {
  const featuredProducts = products.filter((p) => p.featuredOnHome);
  const latestArticles = blogArticles.slice(0, 3);

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: companyData.name,
    foundingDate: String(companyData.establishedYear),
    description: companyData.businessType,
    url: typeof window !== 'undefined' ? window.location.origin : '',
    telephone: companyData.contact.phoneDisplay,
    email: companyData.contact.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: companyData.location.city,
      addressRegion: companyData.location.state,
      addressCountry: 'IN',
    },
    areaServed: 'IN',
  };

  const whatsappHeroUrl = buildWhatsAppUrl(
    'Hello Vista Scaffoldings, I would like to discuss a shuttering / scaffolding requirement.'
  );

  return (
    <>
      <SeoHead
        title="Vista Scaffoldings | Shuttering & Scaffolding Manufacturer in India"
        description="Vista Scaffoldings manufactures and supplies MS shuttering plates, cuplock scaffolding, prop jacks, and formwork components across India from Gurgaon, Haryana."
        canonicalPath="/"
        structuredData={organizationSchema}
      />

      {/* Hero Section */}
      <section className="relative bg-[#061326] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-300 mb-4">
                {companyData.location.shortLabel} · All-India Supply
              </p>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight leading-[1.08] text-white text-balance">
                {companyData.hero.headline}
              </h1>

              <p className="mt-6 text-lg text-slate-300 leading-relaxed max-w-xl">
                {companyData.hero.supportingText}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/products"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white text-[#0B1F3A] text-sm font-bold hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{companyData.hero.primaryCta}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>

                <Link
                  to="/contact-us"
                  className="inline-flex items-center justify-center px-6 py-3.5 border border-slate-400 text-white text-sm font-semibold hover:bg-white/10 transition-colors whitespace-nowrap shrink-0"
                >
                  {companyData.hero.secondaryCta}
                </Link>
              </div>

              {/* Clean unboxed operational facts */}
              <div className="mt-10 pt-8 border-t border-slate-800 grid grid-cols-2 sm:grid-cols-3 gap-6 text-sm">
                <div>
                  <p className="text-xs text-slate-400">Manufacturing</p>
                  <p className="mt-1 font-semibold text-white">Own Facility, Gurgaon</p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Custom Orders</p>
                  <p className="mt-1 font-semibold text-white">Fabricated to Spec</p>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <p className="text-xs text-slate-400">Minimum Order</p>
                  <p className="mt-1 font-semibold text-white">No Fixed MOQ*</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col">
              <div className="relative flex-1 min-h-[280px] sm:min-h-[360px] border border-slate-700 bg-slate-900 overflow-hidden">
                <img
                  src={mediaConfig.heroBanner.src}
                  alt={mediaConfig.heroBanner.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4">
                  <p className="text-xs text-slate-200">{mediaConfig.heroBanner.caption}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 1. Company Introduction */}
      <section className="py-16 md:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-3">
                About Vista Scaffoldings
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A] text-balance">
                {companyData.positioning}
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-4 text-base text-slate-600 leading-relaxed">
              <p>
                Established in {companyData.establishedYear} in {companyData.location.shortLabel},{' '}
                <strong className="text-slate-900 font-semibold">{companyData.name}</strong> is a
                dedicated manufacturer and supplier of steel shuttering and scaffolding products
                serving construction projects across {companyData.market}.
              </p>
              <p>
                Operating from our own manufacturing facility, we focus on dependable steel
                fabrication—supplying MS shuttering plates, Cuplock systems, telescopic prop jacks,
                channels, walkways, and accessories directly to contractors, builders, rental fleets,
                and trade partners.
              </p>
              <div className="pt-3 flex flex-wrap items-center gap-6">
                <Link
                  to="/about-us"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1F3A] hover:underline underline-offset-4"
                >
                  <span>Read Our Company Profile</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <a
                  href={companyData.contact.phoneHref}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-[#0B1F3A] tabular-nums"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Talk to Our Team: {companyData.contact.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured Products */}
      <section className="py-16 md:py-20 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-2">
                Core Product Range
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-[#0B1F3A]">
                Featured Shuttering &amp; Scaffolding Products
              </h2>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1F3A] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              <span>Explore All 11 Products</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Manufacturing Capabilities Overview */}
      <section className="py-16 md:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-3">
                Manufacturing Focus
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-[#0B1F3A] text-balance">
                In-House Steel Fabrication Backed by Direct Supply Accountability
              </h2>
              <p className="mt-4 text-base text-slate-600 leading-relaxed">
                With our own manufacturing facility in Gurgaon, Haryana, we control cutting,
                forming, welding, thread machining, and finishing workflows directly—helping ensure
                consistent product fitment across your site inventory.
              </p>

              <div className="mt-8 space-y-5">
                <div className="flex items-start gap-4">
                  <Factory className="w-5 h-5 text-[#0B1F3A] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <h3 className="text-base font-semibold text-[#0B1F3A]">
                      01. Dedicated Manufacturing Setup
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                      Direct factory fabrication allows consistent geometry across shuttering plates,
                      Cuplock nodes, prop threads, and structural sections.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Ruler className="w-5 h-5 text-[#0B1F3A] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <h3 className="text-base font-semibold text-[#0B1F3A]">
                      02. Standard &amp; Custom Sizing
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                      Custom manufacturing is available for project-specific dimensions, channel
                      profiles, and hardware specifications upon order confirmation.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Truck className="w-5 h-5 text-[#0B1F3A] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <h3 className="text-base font-semibold text-[#0B1F3A]">
                      03. All-India Dispatch Readiness
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                      Coordinated supply from Gurgaon to construction sites, EPC yards, and dealer
                      networks across India, with no rigid minimum order barrier.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <FacilityPlaceholder slot="mainFacility" aspectClass="aspect-[4/3]" />
            </div>
          </div>
        </div>
      </section>

      {/* 4. Industries Served */}
      <section className="py-16 md:py-20 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-2">
              Who We Supply
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-[#0B1F3A]">
              Industries &amp; Trade Partners Served
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Supplying dependable formwork and scaffolding hardware tailored to diverse
              construction, rental, and distribution workflows across India.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {companyData.industriesServed.map((industry, index) => (
              <div
                key={industry.title}
                className="bg-white border border-slate-200 p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="text-xs font-mono text-slate-400 tabular-nums">
                    {String(index + 1).padStart(2, '0')}.
                  </span>
                  <h3 className="mt-2 text-lg font-bold text-[#0B1F3A]">{industry.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {industry.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Why Choose Vista Scaffoldings */}
      <section className="py-16 md:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-2">
                Our Commitment
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-[#0B1F3A] text-balance">
                Why Choose Vista Scaffoldings
              </h2>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                Built around straightforward manufacturer communication, transparent order terms, and
                reliable field performance.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                {
                  title: 'Direct Manufacturer Supply',
                  text: 'Procure directly from our own manufacturing facility in Gurgaon without intermediary markups.',
                },
                {
                  title: 'Flexible Order Quantities',
                  text: companyData.capabilities.minimumOrderPolicy,
                },
                {
                  title: 'Custom Manufacturing Available',
                  text: 'Non-standard plate sizes, bay lengths, or jack heights fabricated against confirmed project requirements.',
                },
                {
                  title: 'Complete 11-Line System Range',
                  text: 'Source shuttering plates, Cuplock standards/ledgers, prop jacks, channels, walkways, and pins together.',
                },
                {
                  title: 'All-India Market Coverage',
                  text: 'Structured dispatch coordination supporting contractors, EPC teams, and regional dealers nationwide.',
                },
                {
                  title: 'Responsive Team Support',
                  text: 'Direct telephone and WhatsApp access to discuss sizing, scheduling, and quotation details quickly.',
                },
              ].map((point) => (
                <div key={point.title} className="border border-slate-200 p-5 bg-[#F8FAFC]">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-5 h-5 text-[#0B1F3A] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-base font-bold text-[#0B1F3A]">{point.title}</h3>
                      <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{point.text}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Product & Manufacturing Gallery */}
      <section className="py-16 md:py-20 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-2">
              Visual Showcase
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-[#0B1F3A]">
              Product &amp; Manufacturing Gallery
            </h2>
            <p className="mt-2 text-sm text-slate-600 max-w-2xl">
              Studio product visuals alongside designated Gurgaon facility photography slots ready
              for on-site factory photos.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <figure className="bg-white border border-slate-200 overflow-hidden">
              <img
                src={mediaConfig.products.shutteringPlates}
                alt="MS Shuttering Plates stacked neatly"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full aspect-[4/3] object-cover"
              />
              <figcaption className="p-4 text-sm font-semibold text-[#0B1F3A] border-t border-slate-100">
                MS Shuttering Plates
              </figcaption>
            </figure>

            <figure className="bg-white border border-slate-200 overflow-hidden">
              <img
                src={mediaConfig.products.cuplockScaffolding}
                alt="Cuplock Scaffolding standard and ledger assembly"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full aspect-[4/3] object-cover"
              />
              <figcaption className="p-4 text-sm font-semibold text-[#0B1F3A] border-t border-slate-100">
                Cuplock Node Assembly
              </figcaption>
            </figure>

            <figure className="bg-white border border-slate-200 overflow-hidden">
              <img
                src={mediaConfig.products.propJacks}
                alt="Adjustable Prop Jacks and U-head jacks"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full aspect-[4/3] object-cover"
              />
              <figcaption className="p-4 text-sm font-semibold text-[#0B1F3A] border-t border-slate-100">
                Adjustable Prop Jacks &amp; U-Jacks
              </figcaption>
            </figure>

            <figure className="bg-white border border-slate-200 overflow-hidden">
              <img
                src={mediaConfig.products.steelChannelsWalkway}
                alt="MS Channels, MS Challi Walkway, and Joint Pins"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full aspect-[4/3] object-cover"
              />
              <figcaption className="p-4 text-sm font-semibold text-[#0B1F3A] border-t border-slate-100">
                MS Channels, Walkways &amp; Joint Pins
              </figcaption>
            </figure>

            <div>
              <FacilityPlaceholder slot="fabricationLine" aspectClass="aspect-[4/3]" />
            </div>

            <div>
              <FacilityPlaceholder slot="dispatchYard" aspectClass="aspect-[4/3]" />
            </div>
          </div>
        </div>
      </section>

      {/* 7. Custom Manufacturing Section */}
      <section className="py-16 md:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#F8FAFC] border border-slate-200 p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-2">
                Bespoke Fabrication
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1F3A] text-balance">
                Custom Manufacturing for Project-Specific Dimensions
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed max-w-2xl">
                Need non-standard shuttering plate sizes, tailored Cuplock bay lengths, specific U-jack
                saddle widths, or cut-to-length MS channels? Share your project drawings or requirements
                with our team. {companyData.capabilities.minimumOrderPolicy}
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
              <Link
                to="/contact-us?type=Custom%20Manufacturing"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#0B1F3A] text-white text-sm font-semibold hover:bg-[#122D52] transition-colors whitespace-nowrap shrink-0"
              >
                <Building2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Discuss Custom Order</span>
              </Link>
              <a
                href={whatsappHeroUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-slate-300 bg-white text-[#0B1F3A] text-sm font-semibold hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
              >
                <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp Specifications</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Catalogue Download + Enquiry CTA */}
      <CatalogueSection />

      {/* 9. Latest Blog Articles */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-2">
                Knowledge Centre
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-[#0B1F3A]">
                Latest Guides &amp; Industry Articles
              </h2>
            </div>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1F3A] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              <span>View All Articles</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {latestArticles.map((article) => (
              <article
                key={article.slug}
                className="group bg-white border border-slate-200 hover:border-[#0B1F3A] transition-colors flex flex-col"
              >
                <Link to={`/blog/${article.slug}`} className="block overflow-hidden border-b border-slate-200">
                  <img
                    src={article.imageUrl}
                    alt={article.imageAlt}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full aspect-[16/10] object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </Link>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span>{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.publishedDate}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="mt-2.5 text-lg font-bold text-[#0B1F3A] leading-snug">
                    <Link to={`/blog/${article.slug}`} className="hover:underline underline-offset-4">
                      {article.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">
                    {article.excerpt}
                  </p>
                  <div className="mt-5 pt-4 border-t border-slate-100">
                    <Link
                      to={`/blog/${article.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1F3A]"
                    >
                      <span>Read Article</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
