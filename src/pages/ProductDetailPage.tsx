import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  MessageSquare,
  Phone,
} from 'lucide-react';
import { getProductBySlug, getRelatedProducts } from '../data/products';
import { companyData, buildWhatsAppUrl } from '../data/company';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ProductVisual } from '../components/ProductVisual';
import { ProductCard } from '../components/ProductCard';
import { CatalogueSection } from '../components/CatalogueSection';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? getProductBySlug(slug) : undefined;
  const [viewMode, setViewMode] = useState<'primary' | 'schematic'>('primary');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  if (!product) {
    return (
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-3xl font-bold text-[#0B1F3A]">Product Not Found</h1>
          <p className="mt-3 text-slate-600">
            The requested product could not be located in our current catalogue.
          </p>
          <Link
            to="/products"
            className="mt-6 inline-flex items-center gap-2 px-6 py-3 bg-[#0B1F3A] text-white text-sm font-semibold"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Return to Products Catalogue</span>
          </Link>
        </div>
      </section>
    );
  }

  const related = getRelatedProducts(product);
  const whatsappProductUrl = buildWhatsAppUrl(
    `Hello Vista Scaffoldings, I would like specifications and a quotation for ${product.name}.`
  );

  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    category: product.category,
    description: product.overview,
    brand: {
      '@type': 'Brand',
      name: companyData.name,
    },
    manufacturer: {
      '@type': 'Organization',
      name: companyData.name,
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
      { '@type': 'ListItem', position: 2, name: 'Products', item: `${origin}/products` },
      {
        '@type': 'ListItem',
        position: 3,
        name: product.name,
        item: `${origin}/products/${product.slug}`,
      },
    ],
  };

  return (
    <>
      <SeoHead
        title={`${product.name} | Vista Scaffoldings Manufacturer India`}
        description={product.shortDescription}
        canonicalPath={`/products/${product.slug}`}
        ogType="product"
        structuredData={[productSchema, breadcrumbSchema]}
      />

      {/* Top Breadcrumb Bar */}
      <div className="bg-[#F8FAFC] border-b border-slate-200 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: 'Home', path: '/' },
              { label: 'Products', path: '/products' },
              { label: product.name },
            ]}
          />
        </div>
      </div>

      {/* Product Introduction & Visual Module */}
      <section className="py-12 md:py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left: Visual Media & Toggle */}
            <div className="lg:col-span-6 space-y-3">
              <div className="border border-slate-200 bg-white overflow-hidden">
                <ProductVisual
                  product={product}
                  className="w-full aspect-[4/3]"
                  forceSchematic={viewMode === 'schematic'}
                />
              </div>

              {product.imageUrl && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setViewMode('primary')}
                    className={`px-4 py-2 text-xs font-semibold border transition-colors ${
                      viewMode === 'primary'
                        ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                        : 'bg-white text-slate-700 border-slate-300 hover:border-slate-500'
                    }`}
                  >
                    Studio View
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('schematic')}
                    className={`px-4 py-2 text-xs font-semibold border transition-colors ${
                      viewMode === 'schematic'
                        ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                        : 'bg-white text-slate-700 border-slate-300 hover:border-slate-500'
                    }`}
                  >
                    Engineering Elevation
                  </button>
                </div>
              )}
            </div>

            {/* Right: Product Introduction & Conversion Module */}
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                {product.category}
              </p>
              <h1 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
                {product.name}
              </h1>
              <p className="mt-4 text-base text-slate-700 leading-relaxed">{product.overview}</p>
              <p className="mt-4 text-sm text-slate-600 leading-relaxed">
                {product.detailedDescription}
              </p>

              <div className="mt-6 p-4 bg-[#F8FAFC] border border-slate-200 text-xs text-slate-700 space-y-1.5">
                <p>
                  <strong className="text-[#0B1F3A]">Manufacturing:</strong> Own facility in{' '}
                  {companyData.location.shortLabel}
                </p>
                <p>
                  <strong className="text-[#0B1F3A]">Custom Sizing:</strong> Available based on
                  project specifications
                </p>
                <p>
                  <strong className="text-[#0B1F3A]">Order Policy:</strong>{' '}
                  {companyData.capabilities.minimumOrderPolicy}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to={`/contact-us?product=${encodeURIComponent(product.name)}`}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#0B1F3A] text-white text-sm font-semibold hover:bg-[#122D52] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Request a Quote</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>

                <a
                  href={whatsappProductUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 border border-slate-300 bg-white text-[#0B1F3A] text-sm font-semibold hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageSquare className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp Enquiry</span>
                </a>

                <a
                  href={companyData.contact.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 border border-slate-300 bg-white text-slate-700 text-sm font-semibold hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 tabular-nums"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>{companyData.contact.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specifications, Applications & Key Features */}
      <section className="py-12 md:py-16 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Available Specifications Table */}
          <div className="lg:col-span-7 bg-white border border-slate-200 p-6 sm:p-8">
            <h2 className="text-xl font-bold text-[#0B1F3A] mb-2">Available Specifications</h2>
            <p className="text-xs text-slate-500 mb-5">
              Exact dimensions, material grades, and tolerances are shared upon project enquiry or
              custom order review.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500">
                    <th className="py-3 pr-4 font-semibold">Parameter</th>
                    <th className="py-3 font-semibold">Availability / Note</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {product.specifications.map((spec) => (
                    <tr key={spec.parameter}>
                      <td className="py-3.5 pr-4 font-medium text-[#0B1F3A] whitespace-nowrap">
                        {spec.parameter}
                      </td>
                      <td className="py-3.5 text-slate-600">{spec.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Applications & Key Features */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-slate-200 p-6">
              <h2 className="text-xl font-bold text-[#0B1F3A] mb-4">Applications</h2>
              <ul className="space-y-2.5 text-sm text-slate-600">
                {product.applications.map((app) => (
                  <li key={app} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-4 h-4 text-[#0B1F3A] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{app}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white border border-slate-200 p-6">
              <h2 className="text-xl font-bold text-[#0B1F3A] mb-4">Key Features</h2>
              <ul className="space-y-2.5 text-sm text-slate-600">
                {product.keyFeatures.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-4 h-4 text-[#0B1F3A] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="py-12 md:py-16 bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#0B1F3A] mb-6">
            Frequently Asked Questions — {product.name}
          </h2>
          <div className="divide-y divide-slate-200 border border-slate-200">
            {product.faqs.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={faq.question} className="bg-white">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
                  >
                    <span className="text-sm sm:text-base font-semibold text-[#0B1F3A]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="py-12 md:py-16 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 mb-8">
            <h2 className="text-2xl font-bold text-[#0B1F3A]">Related Products</h2>
            <Link
              to="/products"
              className="text-sm font-semibold text-[#0B1F3A] hover:underline underline-offset-4"
            >
              View All Products
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      </section>

      <CatalogueSection compact />
    </>
  );
};
