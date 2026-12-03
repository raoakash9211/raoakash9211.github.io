import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { blogArticles, getArticleBySlug } from '../data/blog';
import { getProductBySlug } from '../data/products';
import { companyData } from '../data/company';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';

export const BlogPostPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? getArticleBySlug(slug) : undefined;

  if (!article) {
    return (
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-3xl font-bold text-[#0B1F3A]">Article Not Found</h1>
          <p className="mt-3 text-slate-600">
            The requested knowledge centre article could not be found.
          </p>
          <Link
            to="/blog"
            className="mt-6 inline-flex items-center gap-2 px-6 py-3 bg-[#0B1F3A] text-white text-sm font-semibold"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Blog</span>
          </Link>
        </div>
      </section>
    );
  }

  const relatedProducts = article.relatedProductSlugs
    .map((s) => getProductBySlug(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const relatedArticles = article.relatedArticleSlugs
    .map((s) => blogArticles.find((a) => a.slug === s))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  const origin = typeof window !== 'undefined' ? window.location.origin : '';

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.metaDescription,
    datePublished: article.publishedIso,
    author: {
      '@type': 'Organization',
      name: companyData.name,
    },
    publisher: {
      '@type': 'Organization',
      name: companyData.name,
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${origin}/blog` },
      {
        '@type': 'ListItem',
        position: 3,
        name: article.title,
        item: `${origin}/blog/${article.slug}`,
      },
    ],
  };

  return (
    <>
      <SeoHead
        title={article.metaTitle}
        description={article.metaDescription}
        canonicalPath={`/blog/${article.slug}`}
        ogType="article"
        structuredData={[articleSchema, breadcrumbSchema]}
      />

      {/* Article Header */}
      <article className="bg-white">
        <header className="bg-[#F8FAFC] border-b border-slate-200 py-10 md:py-14">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <Breadcrumbs
              items={[
                { label: 'Home', path: '/' },
                { label: 'Blog', path: '/blog' },
                { label: article.category },
              ]}
            />
            <div className="flex items-center gap-2 text-xs text-slate-500 mb-3">
              <span>{article.category}</span>
              <span aria-hidden="true">·</span>
              <time dateTime={article.publishedIso}>{article.publishedDate}</time>
              <span aria-hidden="true">·</span>
              <span>{article.readTime}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A] text-balance">
              {article.title}
            </h1>
            <p className="mt-4 text-lg text-slate-600 leading-relaxed">{article.excerpt}</p>
          </div>
        </header>

        {/* Featured Image */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
          <div className="border border-slate-200 overflow-hidden">
            <img
              src={article.imageUrl}
              alt={article.imageAlt}
              referrerPolicy="no-referrer"
              className="w-full aspect-[16/9] object-cover"
            />
          </div>
        </div>

        {/* Article Body */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-12">
          <div className="space-y-8 max-w-[68ch]">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-xl sm:text-2xl font-bold text-[#0B1F3A] mb-3">
                  {section.heading}
                </h2>
                <div className="space-y-4 text-base text-slate-700 leading-[1.75]">
                  {section.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          {/* Related Products Links */}
          {relatedProducts.length > 0 && (
            <div className="mt-12 pt-8 border-t border-slate-200">
              <h2 className="text-lg font-bold text-[#0B1F3A] mb-4">
                Related Products Mentioned
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {relatedProducts.map((prod) => (
                  <Link
                    key={prod.id}
                    to={`/products/${prod.slug}`}
                    className="p-4 border border-slate-200 bg-[#F8FAFC] hover:border-[#0B1F3A] transition-colors flex flex-col justify-between"
                  >
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-slate-500">
                        {prod.category}
                      </p>
                      <h3 className="mt-1 text-sm font-bold text-[#0B1F3A]">{prod.name}</h3>
                    </div>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#0B1F3A]">
                      <span>View Product</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Enquiry Callout */}
          <div className="mt-10 p-6 sm:p-8 bg-[#0B1F3A] text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h2 className="text-xl font-bold text-white">
                Need Pricing or Custom Sizing for Your Site?
              </h2>
              <p className="mt-1 text-sm text-slate-300">
                Contact our Gurgaon team for direct manufacturer quotations across India.
              </p>
            </div>
            <Link
              to="/contact-us"
              className="px-6 py-3 bg-white text-[#0B1F3A] text-sm font-bold whitespace-nowrap shrink-0 hover:bg-slate-100 transition-colors"
            >
              Request a Quote
            </Link>
          </div>
        </div>
      </article>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section className="py-12 bg-[#F8FAFC] border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-[#0B1F3A] mb-6">Related Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedArticles.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/blog/${rel.slug}`}
                  className="bg-white border border-slate-200 p-6 hover:border-[#0B1F3A] transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="text-xs text-slate-500">
                      {rel.category} · {rel.publishedDate}
                    </div>
                    <h3 className="mt-2 text-lg font-bold text-[#0B1F3A]">{rel.title}</h3>
                    <p className="mt-2 text-sm text-slate-600">{rel.excerpt}</p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1F3A]">
                    <span>Read Article</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
};
