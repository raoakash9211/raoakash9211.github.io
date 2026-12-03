import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { blogArticles } from '../data/blog';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CatalogueSection } from '../components/CatalogueSection';

export const BlogPage: React.FC = () => {
  const categories = useMemo(
    () => ['All', ...Array.from(new Set(blogArticles.map((a) => a.category)))],
    []
  );
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredArticles = useMemo(() => {
    if (selectedCategory === 'All') return blogArticles;
    return blogArticles.filter((a) => a.category === selectedCategory);
  }, [selectedCategory]);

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
        name: 'Blog',
        item: typeof window !== 'undefined' ? `${window.location.origin}/blog` : '/blog',
      },
    ],
  };

  return (
    <>
      <SeoHead
        title="Blog & Knowledge Centre | Vista Scaffoldings"
        description="Practical construction guides on MS shuttering plates, Cuplock scaffolding, adjustable prop jacks, site maintenance, and procurement across India."
        canonicalPath="/blog"
        structuredData={breadcrumbSchema}
      />

      <section className="bg-[#0B1F3A] text-white py-14 md:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Blog' }]} dark />
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Shuttering &amp; Scaffolding Knowledge Centre
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Practical guides on formwork selection, Cuplock scaffolding assembly, prop jack
            applications, and procurement planning for Indian construction projects.
          </p>
        </div>
      </section>

      {/* Category Filter Bar */}
      <section className="bg-[#F8FAFC] border-b border-slate-200 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center gap-1.5">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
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
      </section>

      {/* Articles Grid */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredArticles.map((article) => (
              <article
                key={article.slug}
                className="group bg-white border border-slate-200 hover:border-[#0B1F3A] transition-colors flex flex-col"
              >
                <Link
                  to={`/blog/${article.slug}`}
                  className="block overflow-hidden border-b border-slate-200"
                >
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

                  <h2 className="mt-2.5 text-lg font-bold text-[#0B1F3A] leading-snug">
                    <Link
                      to={`/blog/${article.slug}`}
                      className="hover:underline underline-offset-4"
                    >
                      {article.title}
                    </Link>
                  </h2>

                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed flex-1">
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

      <CatalogueSection compact />
    </>
  );
};
