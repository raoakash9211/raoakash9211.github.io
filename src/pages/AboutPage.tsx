import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Phone, MessageSquare } from 'lucide-react';
import { companyData, buildWhatsAppUrl } from '../data/company';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { FacilityPlaceholder } from '../components/FacilityPlaceholder';
import { CatalogueSection } from '../components/CatalogueSection';

export const AboutPage: React.FC = () => {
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
        name: 'About Us',
        item: typeof window !== 'undefined' ? `${window.location.origin}/about-us` : '/about-us',
      },
    ],
  };

  return (
    <>
      <SeoHead
        title="About Us | Vista Scaffoldings — Gurgaon, Haryana"
        description="Learn about Vista Scaffoldings, established in 2026 in Gurgaon, Haryana, manufacturing reliable shuttering and scaffolding products for India's construction sector."
        canonicalPath="/about-us"
        structuredData={breadcrumbSchema}
      />

      {/* Page Header */}
      <section className="bg-[#0B1F3A] text-white py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'About Us' }]} dark />
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white max-w-3xl text-balance">
            Manufacturing Dependable Shuttering &amp; Scaffolding for Modern India
          </h1>
          <p className="mt-4 text-lg text-slate-300 max-w-2xl leading-relaxed">
            Established in {companyData.establishedYear} in {companyData.location.shortLabel},{' '}
            {companyData.name} combines own-facility fabrication with direct All-India supply.
          </p>
        </div>
      </section>

      {/* Company Introduction & Brand Story */}
      <section className="py-16 md:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
              Company Introduction &amp; Story
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-[#0B1F3A]">
              {companyData.positioning}
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Founded in {companyData.establishedYear} and headquartered in Gurgaon, Haryana,{' '}
              {companyData.name} was established to deliver consistent, jobsite-ready shuttering
              and scaffolding products directly from our manufacturing floor to building and
              infrastructure sites across India.
            </p>
            <p className="text-base text-slate-600 leading-relaxed">
              Construction teams, EPC contractors, rental yards, and hardware distributors require
              equipment that arrives on schedule, fits cleanly on site, and holds up through
              repeated concrete casting cycles. Our operations are structured around clear
              communication, flexible order sizes, and reliable fabrication standards.
            </p>
            <div className="pt-2 grid grid-cols-2 gap-6 border-t border-slate-200">
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-wider">Established</p>
                <p className="mt-1 text-lg font-bold text-[#0B1F3A] tabular-nums">
                  {companyData.establishedYear}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-wider">Headquarters</p>
                <p className="mt-1 text-lg font-bold text-[#0B1F3A]">Gurgaon, Haryana</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-wider">Market Reach</p>
                <p className="mt-1 text-lg font-bold text-[#0B1F3A]">All India</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-wider">Custom Orders</p>
                <p className="mt-1 text-lg font-bold text-[#0B1F3A]">Available</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <FacilityPlaceholder slot="mainFacility" aspectClass="aspect-[4/3]" />
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 md:py-20 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white border border-slate-200 p-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-3">
              Our Vision
            </p>
            <h2 className="text-2xl font-bold text-[#0B1F3A]">
              Trusted Nationwide Partner for Structural Formwork
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              To stand as a benchmark Indian manufacturer of shuttering and scaffolding equipment,
              recognized by builders, EPC contractors, and distributors for dependable fabrication,
              honest business practices, and responsive service across every state.
            </p>
          </div>

          <div className="bg-white border border-slate-200 p-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-3">
              Our Mission
            </p>
            <h2 className="text-2xl font-bold text-[#0B1F3A]">
              Consistent Manufacturing, Practical Order Terms
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              To manufacture accurate, site-ready shuttering plates, Cuplock scaffolding, prop
              jacks, and steel accessories at our Gurgaon facility while accommodating both custom
              engineering requirements and flexible order volumes without arbitrary minimum barriers.
            </p>
          </div>
        </div>
      </section>

      {/* Manufacturing Focus, Quality Commitment & Custom Capability */}
      <section className="py-16 md:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-2">
              Operations &amp; Standards
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-[#0B1F3A]">
              Manufacturing Focus &amp; Quality Commitment
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="border border-slate-200 p-6">
              <h3 className="text-lg font-bold text-[#0B1F3A]">Own Manufacturing Facility</h3>
              <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                Operating our own manufacturing setup in Gurgaon gives us direct oversight over raw
                material preparation, welding alignment, thread forming, and protective finishing.
              </p>
            </div>

            <div className="border border-slate-200 p-6">
              <h3 className="text-lg font-bold text-[#0B1F3A]">Commitment to Product Quality</h3>
              <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                Every batch undergoes visual and dimensional checks before dispatch so standards,
                ledgers, jacks, and shuttering plates assemble cleanly on site without fitment delays.
              </p>
            </div>

            <div className="border border-slate-200 p-6">
              <h3 className="text-lg font-bold text-[#0B1F3A]">Custom Manufacturing Capability</h3>
              <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                When projects call for non-standard shuttering plate dimensions, special ledger bay
                lengths, or tailored jack saddles, we fabricate to confirmed customer specifications.
              </p>
            </div>

            <div className="border border-slate-200 p-6">
              <h3 className="text-lg font-bold text-[#0B1F3A]">Customer-Oriented Approach</h3>
              <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                We maintain no rigid minimum order requirement, subject to product and order
                confirmation—allowing contractors and dealers to order precisely what their project
                schedule demands.
              </p>
            </div>

            <div className="border border-slate-200 p-6">
              <h3 className="text-lg font-bold text-[#0B1F3A]">All-India Market Focus</h3>
              <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                From Haryana and the NCR region to major infrastructure corridors across India, we
                support direct project supply, bulk wholesale orders, and trade partnerships.
              </p>
            </div>

            <div className="border border-slate-200 p-6 bg-[#F8FAFC]">
              <h3 className="text-lg font-bold text-[#0B1F3A]">Direct Team Access</h3>
              <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                Speak directly with our Gurgaon sales desk regarding specifications, pricing, and
                dispatch timelines.
              </p>
              <div className="mt-4 flex flex-col gap-2">
                <a
                  href={companyData.contact.phoneHref}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1F3A] tabular-nums"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>{companyData.contact.phoneDisplay}</span>
                </a>
                <a
                  href={buildWhatsAppUrl(
                    'Hello Vista Scaffoldings, I would like to connect with your team regarding a requirement.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1F3A]"
                >
                  <MessageSquare className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp Our Team</span>
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            <FacilityPlaceholder slot="fabricationLine" aspectClass="aspect-[16/10]" />
            <FacilityPlaceholder slot="dispatchYard" aspectClass="aspect-[16/10]" />
          </div>
        </div>
      </section>

      {/* Catalogue & Enquiry CTA */}
      <CatalogueSection compact />

      <section className="py-14 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-bold text-[#0B1F3A]">
              Ready to Discuss Your Project or Dealership Enquiry?
            </h2>
            <p className="mt-1 text-sm text-slate-600 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#0B1F3A] shrink-0" aria-hidden="true" />
              <span>{companyData.capabilities.minimumOrderPolicy}</span>
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/products"
              className="px-5 py-3 border border-slate-300 bg-white text-[#0B1F3A] text-sm font-semibold hover:bg-slate-50 transition-colors"
            >
              Browse Products
            </Link>
            <Link
              to="/contact-us"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#0B1F3A] text-white text-sm font-semibold hover:bg-[#122D52] transition-colors"
            >
              <span>Request a Quote</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
