import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Check,
  Copy,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  ShieldCheck,
  AlertCircle,
} from 'lucide-react';
import { companyData, buildWhatsAppUrl, buildMailtoUrl } from '../data/company';
import { products } from '../data/products';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';

interface EnquiryFormState {
  name: string;
  companyName: string;
  phone: string;
  email: string;
  cityState: string;
  productInterested: string;
  enquiryType: string;
  quantity: string;
  message: string;
}

type FormErrors = Partial<Record<keyof EnquiryFormState, string>>;

export const ContactPage: React.FC = () => {
  const [searchParams] = useSearchParams();

  const [form, setForm] = useState<EnquiryFormState>({
    name: '',
    companyName: '',
    phone: '',
    email: '',
    cityState: '',
    productInterested: 'General / Multiple Products',
    enquiryType: 'Product Enquiry',
    quantity: '',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedSummary, setPreparedSummary] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const productParam = searchParams.get('product');
    const typeParam = searchParams.get('type');
    if (productParam || typeParam) {
      setForm((prev) => ({
        ...prev,
        productInterested: productParam || prev.productInterested,
        enquiryType: typeParam || prev.enquiryType,
      }));
    }
  }, [searchParams]);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim()) {
      nextErrors.name = 'Please enter your full name.';
    }
    const cleanDigits = form.phone.replace(/\D/g, '');
    if (cleanDigits.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone or WhatsApp number.';
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address or leave blank if not applicable.';
    }
    if (!form.cityState.trim()) {
      nextErrors.cityState = 'Please specify your city and state.';
    }
    if (!form.message.trim()) {
      nextErrors.message = 'Please add brief details about your requirement.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildFormattedMessage = (): string => {
    return [
      `New Enquiry for ${companyData.name}`,
      `--------------------------------`,
      `Name: ${form.name.trim()}`,
      `Company: ${form.companyName.trim() || 'Not specified'}`,
      `Phone: ${form.phone.trim()}`,
      `Email: ${form.email.trim() || 'Not provided'}`,
      `City / State: ${form.cityState.trim()}`,
      `Enquiry Type: ${form.enquiryType}`,
      `Product Interested In: ${form.productInterested}`,
      `Quantity Required: ${form.quantity.trim() || 'To be discussed'}`,
      `Message: ${form.message.trim()}`,
    ].join('\n');
  };

  /**
   * Form submission handler.
   * Note: No backend database is attached to keep the site lightweight and static-hostable.
   * When companyData.contact.formEndpointUrl is empty, this generates a verified WhatsApp
   * handoff and summary rather than faking a server email submission.
   */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const summary = buildFormattedMessage();
    setPreparedSummary(summary);
    setCopied(false);
  };

  const handleCopySummary = async () => {
    if (!preparedSummary) return;
    try {
      await navigator.clipboard.writeText(preparedSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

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
        name: 'Contact Us',
        item:
          typeof window !== 'undefined' ? `${window.location.origin}/contact-us` : '/contact-us',
      },
    ],
  };

  const directWhatsAppUrl = buildWhatsAppUrl(
    'Hello Vista Scaffoldings, I would like to request a quote for shuttering/scaffolding products.'
  );

  return (
    <>
      <SeoHead
        title="Contact Us | Request a Quote — Vista Scaffoldings"
        description="Contact Vista Scaffoldings in Gurgaon, Haryana for product enquiries, bulk orders, wholesale supply, dealer enquiries, or custom manufacturing. Call or WhatsApp +91 7056400331."
        canonicalPath="/contact-us"
        structuredData={breadcrumbSchema}
      />

      {/* Page Header */}
      <section className="bg-[#0B1F3A] text-white py-14 md:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Contact Us' }]} dark />
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Contact Us &amp; Request a Quote
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Reach our Gurgaon team for standard product enquiries, bulk manufacturing, wholesale or
            dealer partnerships, custom fabrication, or project supply across India.
          </p>
        </div>
      </section>

      {/* Contact Details + Enquiry Form */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Column: Direct Details & Editable Placeholders */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#F8FAFC] border border-slate-200 p-6 sm:p-8">
              <h2 className="text-xl font-bold text-[#0B1F3A] mb-6">Direct Business Contact</h2>

              <div className="space-y-5 text-sm">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Company
                  </p>
                  <p className="mt-1 text-base font-bold text-[#0B1F3A]">{companyData.name}</p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Established {companyData.establishedYear} · {companyData.market} Supply
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Location
                  </p>
                  <p className="mt-1 font-medium text-slate-900 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#0B1F3A] shrink-0" aria-hidden="true" />
                    <span>{companyData.location.shortLabel}</span>
                  </p>
                  <p className="mt-1.5 text-xs text-slate-500">
                    {companyData.location.officeAddressPlaceholder}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {companyData.location.factoryAddressPlaceholder}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Phone &amp; WhatsApp
                  </p>
                  <div className="mt-2 flex flex-col gap-2.5">
                    <a
                      href={companyData.contact.phoneHref}
                      className="inline-flex items-center gap-2.5 px-4 py-3 bg-[#0B1F3A] text-white font-semibold justify-center hover:bg-[#122D52] transition-colors tabular-nums"
                    >
                      <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Call {companyData.contact.phoneDisplay}</span>
                    </a>

                    <a
                      href={directWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 px-4 py-3 border border-slate-300 bg-white text-[#0B1F3A] font-semibold justify-center hover:bg-slate-50 transition-colors"
                    >
                      <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>WhatsApp Enquiry</span>
                    </a>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 space-y-2 text-xs text-slate-600">
                  <p className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-[#0B1F3A] shrink-0" aria-hidden="true" />
                    <a
                      href={companyData.contact.emailHref}
                      className="font-medium text-[#0B1F3A] hover:underline underline-offset-4 break-all"
                    >
                      {companyData.contact.email}
                    </a>
                  </p>
                  <p className="text-slate-500">{companyData.contact.gstPlaceholder}</p>
                </div>
              </div>
            </div>

            <div className="border border-slate-200 p-6 bg-white space-y-3 text-sm text-slate-600">
              <h3 className="text-base font-bold text-[#0B1F3A]">Order &amp; Enquiry Notes</h3>
              <p>
                <strong className="text-slate-900">Minimum Order:</strong>{' '}
                {companyData.capabilities.minimumOrderPolicy}
              </p>
              <p>
                <strong className="text-slate-900">Export Enquiries:</strong> Visitors seeking
                international shipments may select <em>Export Enquiry</em> in the form to submit
                their requirement for review and feasibility assessment.
              </p>
            </div>
          </div>

          {/* Right Column: Validated Enquiry Form -> WhatsApp Workflow */}
          <div className="lg:col-span-7">
            <div className="border border-slate-200 p-6 sm:p-8 bg-white">
              <h2 className="text-2xl font-bold text-[#0B1F3A]">Send Your Requirement</h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Complete the fields below to prepare a structured enquiry for direct WhatsApp
                dispatch to our sales team.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      Name *
                    </label>
                    <input
                      id="enquiry-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your full name"
                      className="w-full px-3.5 py-2.5 border border-slate-300 text-sm focus:outline-none focus:border-[#0B1F3A]"
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-red-700 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-company"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      Company Name
                    </label>
                    <input
                      id="enquiry-company"
                      type="text"
                      value={form.companyName}
                      onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                      placeholder="Company or firm name"
                      className="w-full px-3.5 py-2.5 border border-slate-300 text-sm focus:outline-none focus:border-[#0B1F3A]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="enquiry-phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="enquiry-phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full px-3.5 py-2.5 border border-slate-300 text-sm focus:outline-none focus:border-[#0B1F3A]"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-700 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="enquiry-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="name@company.com"
                      className="w-full px-3.5 py-2.5 border border-slate-300 text-sm focus:outline-none focus:border-[#0B1F3A]"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-700 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="enquiry-city"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      City / State *
                    </label>
                    <input
                      id="enquiry-city"
                      type="text"
                      required
                      value={form.cityState}
                      onChange={(e) => setForm({ ...form, cityState: e.target.value })}
                      placeholder="e.g. Gurgaon, Haryana"
                      className="w-full px-3.5 py-2.5 border border-slate-300 text-sm focus:outline-none focus:border-[#0B1F3A]"
                    />
                    {errors.cityState && (
                      <p className="mt-1 text-xs text-red-700 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.cityState}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-quantity"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      Quantity Required
                    </label>
                    <input
                      id="enquiry-quantity"
                      type="text"
                      value={form.quantity}
                      onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                      placeholder="e.g. 500 plates / 200 props"
                      className="w-full px-3.5 py-2.5 border border-slate-300 text-sm focus:outline-none focus:border-[#0B1F3A]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="enquiry-product"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      Product Interested In
                    </label>
                    <select
                      id="enquiry-product"
                      value={form.productInterested}
                      onChange={(e) => setForm({ ...form, productInterested: e.target.value })}
                      className="w-full px-3.5 py-2.5 border border-slate-300 bg-white text-sm focus:outline-none focus:border-[#0B1F3A]"
                    >
                      <option value="General / Multiple Products">
                        General / Multiple Products
                      </option>
                      {products.map((p) => (
                        <option key={p.id} value={p.name}>
                          {p.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-type"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      Type of Enquiry
                    </label>
                    <select
                      id="enquiry-type"
                      value={form.enquiryType}
                      onChange={(e) => setForm({ ...form, enquiryType: e.target.value })}
                      className="w-full px-3.5 py-2.5 border border-slate-300 bg-white text-sm focus:outline-none focus:border-[#0B1F3A]"
                    >
                      {companyData.enquiryTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {form.enquiryType === 'Export Enquiry' && (
                  <div className="p-3.5 bg-[#F8FAFC] border border-slate-200 text-xs text-slate-700">
                    Note: Export enquiries are reviewed individually by our Gurgaon team to assess
                    product suitability and dispatch logistics.
                  </div>
                )}

                <div>
                  <label
                    htmlFor="enquiry-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
                  >
                    Message / Specifications *
                  </label>
                  <textarea
                    id="enquiry-message"
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Share required sizes, delivery location, or custom manufacturing details..."
                    className="w-full px-3.5 py-2.5 border border-slate-300 text-sm focus:outline-none focus:border-[#0B1F3A]"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-red-700 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <div className="flex items-start gap-2.5 text-xs text-slate-500">
                  <ShieldCheck className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" aria-hidden="true" />
                  <p>
                    Privacy Note: Your contact details are used solely to respond to your enquiry.
                    This static site prepares your enquiry directly for WhatsApp transmission and
                    does not store personal data on external third-party servers.
                  </p>
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto px-7 py-3.5 bg-[#0B1F3A] text-white text-sm font-semibold hover:bg-[#122D52] transition-colors"
                >
                  Prepare Enquiry for WhatsApp Dispatch
                </button>
              </form>

              {/* Honest WhatsApp Dispatch Panel (never fakes server submission) */}
              {preparedSummary && (
                <div className="mt-8 border border-[#0B1F3A] bg-[#F8FAFC] p-6">
                  <h3 className="text-base font-bold text-[#0B1F3A]">
                    Your Enquiry Summary Is Ready to Send
                  </h3>
                  <p className="mt-1 text-xs text-slate-600">
                    Click below to open WhatsApp with your formatted enquiry pre-filled for{' '}
                    {companyData.contact.phoneDisplay}, or copy the summary text to share via call
                    or email.
                  </p>

                  <pre className="mt-4 p-4 bg-white border border-slate-200 text-xs font-mono text-slate-800 whitespace-pre-wrap leading-relaxed">
                    {preparedSummary}
                  </pre>

                  <div className="mt-4 flex flex-wrap gap-3">
                    <a
                      href={buildWhatsAppUrl(preparedSummary)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 bg-[#0B1F3A] text-white text-sm font-semibold hover:bg-[#122D52] transition-colors"
                    >
                      <MessageSquare className="w-4 h-4" aria-hidden="true" />
                      <span>Send via WhatsApp</span>
                    </a>

                    <a
                      href={buildMailtoUrl(
                        `Enquiry: ${form.enquiryType} — ${form.productInterested}`,
                        preparedSummary
                      )}
                      className="inline-flex items-center gap-2 px-5 py-3 border border-[#0B1F3A] bg-white text-[#0B1F3A] text-sm font-semibold hover:bg-slate-50 transition-colors"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      <span>Send via Email</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex items-center gap-2 px-5 py-3 border border-slate-300 bg-white text-slate-800 text-sm font-semibold hover:bg-slate-50 transition-colors"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                          <span>Copied to Clipboard</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" aria-hidden="true" />
                          <span>Copy Summary</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
