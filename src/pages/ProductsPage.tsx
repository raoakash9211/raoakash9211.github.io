import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight } from 'lucide-react';
import { products, ProductItem } from '../data/products';
import { companyData } from '../data/company';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ProductCard } from '../components/ProductCard';
import { CatalogueSection } from '../components/CatalogueSection';

const categories: Array<'All' | ProductItem['category']> = [
  'All',
  'Formwork & Shuttering',
  'Scaffolding Systems',
  'Jacks & Supports',
  'Structural & Accessories',
];

export const ProductsPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProductItem['category']>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === 'All' || product.category === selectedCategory;
      const matchesSearch =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.shortDescription.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: typeof window !== 'undefined' ? `${window.location.origin}/` : '/',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Products',
        item: typeof window !== 'undefined' ? `${window.location.origin}/products` : '/products',
      },
    ],
  };

  return (
    <>
      <SeoHead
        title="Products | Shuttering & Scaffolding Catalogue — Vista Scaffoldings"
        description="Explore MS Shuttering Plates, Adjustable Prop Jacks, Cuplock Scaffolding, Standards, Ledgers, U Jacks, Base Jacks, MS Channels, MS Challi, Joint Pins, and Accessories."
        canonicalPath="/products"
        structuredData={breadcrumbSchema}
      />

      {/* Page Header */}
      <section className="bg-[#0B1F3A] text-white py-14 md:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Products' }]} dark />
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
                Shuttering &amp; Scaffolding Product Catalogue
              </h1>
              <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
                Manufactured and supplied across India from our Gurgaon facility. Custom dimensions
                available upon order confirmation.
              </p>
            </div>
            <Link
              to="/contact-us"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-[#0B1F3A] text-sm font-bold hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
            >
              <span>Request Bulk / Custom Quote</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Filter & Search Toolbar */}
      <section className="bg-[#F8FAFC] border-b border-slate-200 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Filter products by category">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#0B1F3A] text-white'
                      : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-400 hover:text-[#0B1F3A]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search 11 products..."
              aria-label="Search products"
              className="w-full pl-9 pr-4 py-2 bg-white border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#0B1F3A]"
            />
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex items-center justify-between text-xs text-slate-500">
            <span className="tabular-nums">
              Showing {filteredProducts.length} of {products.length} products
            </span>
            <span>{companyData.capabilities.minimumOrderPolicy}</span>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="border border-slate-200 bg-[#F8FAFC] p-12 text-center">
              <p className="text-base font-semibold text-[#0B1F3A]">
                No products matched your current filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="mt-4 px-5 py-2.5 bg-[#0B1F3A] text-white text-sm font-semibold"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      <CatalogueSection />
    </>
  );
};
