import React, { useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MessageSquare, Mail } from 'lucide-react';
import { companyData, buildWhatsAppUrl } from '../data/company';
import { BrandMark } from './BrandLogo';
import { products } from '../data/products';

export const Layout: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  React.useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const whatsappDirect = buildWhatsAppUrl(
    'Hello Vista Scaffoldings, I would like to enquire about your shuttering and scaffolding products.'
  );

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <Link
            to="/"
            className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1F3A]"
          >
            <BrandMark className="w-8 h-8 md:w-9 md:h-9 shrink-0" />
            <span className="font-display text-lg md:text-xl font-bold tracking-tight text-[#0B1F3A] whitespace-nowrap shrink-0">
              {companyData.name}
            </span>
          </Link>

          {/* Zone 2: Exactly 5 single-line navigation links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
          >
            {companyData.navigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `relative py-1 transition-colors whitespace-nowrap shrink-0 hover:text-[#0B1F3A] ${
                    isActive
                      ? 'text-[#0B1F3A] font-semibold after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-0.5 after:bg-[#0B1F3A]'
                      : ''
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: 1 Primary CTA button + Mobile Menu trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/contact-us"
              className="hidden md:inline-flex items-center justify-center px-5 py-2.5 bg-[#0B1F3A] text-white text-sm font-semibold hover:bg-[#122D52] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1F3A]"
            >
              Request a Quote
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 text-slate-700 hover:text-[#0B1F3A] border border-slate-200"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white">
            <nav aria-label="Mobile Navigation" className="px-4 py-4 flex flex-col gap-1">
              {companyData.navigation.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    `px-3 py-3 text-base font-medium border-b border-slate-100 ${
                      isActive ? 'text-[#0B1F3A] font-semibold bg-slate-50' : 'text-slate-700'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="pt-4 flex flex-col gap-2.5">
                <Link
                  to="/contact-us"
                  className="w-full py-3 px-4 bg-[#0B1F3A] text-white text-center font-semibold text-sm"
                >
                  Request a Quote
                </Link>
                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={companyData.contact.phoneHref}
                    className="inline-flex items-center justify-center gap-2 py-2.5 px-3 border border-slate-300 text-slate-800 text-sm font-medium"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    <span>Call Now</span>
                  </a>
                  <a
                    href={whatsappDirect}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 py-2.5 px-3 border border-slate-300 text-slate-800 text-sm font-medium"
                  >
                    <MessageSquare className="w-4 h-4" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Industrial Corporate Footer */}
      <footer className="bg-[#061326] text-slate-300 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
            {/* Brand & Positioning Column */}
            <div className="lg:col-span-4">
              <Link to="/" className="inline-flex items-center gap-3">
                <BrandMark className="w-9 h-9" inverted />
                <span className="font-display text-xl font-bold tracking-tight text-white">
                  {companyData.name}
                </span>
              </Link>
              <p className="mt-4 text-sm font-medium text-white">
                {companyData.positioning}
              </p>
              <p className="mt-2.5 text-sm text-slate-400 leading-relaxed max-w-sm">
                Manufacturer and supplier of shuttering and scaffolding systems in{' '}
                {companyData.location.shortLabel}. Serving builders, EPC teams, rental companies,
                and dealers across {companyData.market}.
              </p>
              <p className="mt-4 text-xs text-slate-400">
                Established {companyData.establishedYear} · Own Manufacturing Facility
              </p>
            </div>

            {/* Company Navigation */}
            <div className="lg:col-span-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
                Navigation
              </h3>
              <ul className="space-y-2.5 text-sm">
                {companyData.navigation.map((item) => (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      className="text-slate-300 hover:text-white transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <a
                    href={companyData.catalogue.filePath}
                    download={companyData.catalogue.fileName}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    Download Catalogue
                  </a>
                </li>
              </ul>
            </div>

            {/* Core Products */}
            <div className="lg:col-span-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
                Key Products
              </h3>
              <ul className="grid grid-cols-1 gap-2 text-sm">
                {products.slice(0, 7).map((product) => (
                  <li key={product.id}>
                    <Link
                      to={`/products/${product.slug}`}
                      className="text-slate-300 hover:text-white transition-colors"
                    >
                      {product.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    to="/products"
                    className="text-white font-medium underline underline-offset-4 hover:text-slate-200"
                  >
                    View All 11 Products
                  </Link>
                </li>
              </ul>
            </div>

            {/* Direct Contact & Enquiries */}
            <div className="lg:col-span-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
                Enquiries &amp; Office
              </h3>
              <div className="space-y-3 text-sm">
                <p className="text-slate-300">{companyData.location.shortLabel}</p>
                <p className="text-xs text-slate-400">
                  {companyData.location.officeAddressPlaceholder}
                </p>
                <div className="pt-1">
                  <a
                    href={companyData.contact.phoneHref}
                    className="inline-flex items-center gap-2 text-white font-semibold hover:text-slate-200 tabular-nums"
                  >
                    <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{companyData.contact.phoneDisplay}</span>
                  </a>
                </div>
                <div>
                  <a
                    href={whatsappDirect}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-slate-200 hover:text-white underline underline-offset-4"
                  >
                    <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>WhatsApp Sales Team</span>
                  </a>
                </div>
                <div className="pt-1">
                  <a
                    href={companyData.contact.emailHref}
                    className="inline-flex items-center gap-2 text-xs text-slate-300 hover:text-white transition-colors break-all"
                  >
                    <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{companyData.contact.email}</span>
                  </a>
                </div>
                <p className="text-xs text-slate-400">
                  {companyData.contact.gstPlaceholder}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
            <p>
              &copy; {companyData.establishedYear} {companyData.name}. All rights reserved.
            </p>
            <p>
              {companyData.capabilities.minimumOrderPolicy}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};
