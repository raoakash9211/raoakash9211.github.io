import React from 'react';
import { FileDown, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { companyData } from '../data/company';

interface CatalogueSectionProps {
  compact?: boolean;
}

export const CatalogueSection: React.FC<CatalogueSectionProps> = ({ compact = false }) => {
  return (
    <section
      aria-labelledby="catalogue-heading"
      className={compact ? 'bg-[#0B1F3A] text-white py-12' : 'bg-[#0B1F3A] text-white py-16 md:py-20'}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <p className="text-xs font-medium tracking-wider uppercase text-slate-300 mb-2">
              Product Documentation · {companyData.catalogue.versionLabel}
            </p>
            <h2
              id="catalogue-heading"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-white text-balance"
            >
              Download the Vista Scaffoldings Product Catalogue
            </h2>
            <p className="mt-3 text-base text-slate-300 max-w-2xl leading-relaxed">
              Access our complete 11-product overview covering MS Shuttering Plates, Cuplock
              Scaffolding, Adjustable Prop Jacks, structural channels, walkways, and accessories—structured
              for project engineers, rental fleets, and procurement teams.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3">
            <a
              href={companyData.catalogue.filePath}
              download={companyData.catalogue.fileName}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-white text-[#0B1F3A] font-semibold text-sm hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <FileDown className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Download Catalogue (PDF)</span>
            </a>
            <Link
              to="/contact-us"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-slate-500 text-white font-medium text-sm hover:bg-white/10 transition-colors whitespace-nowrap shrink-0"
            >
              <span>Request Custom Spec Sheet</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
