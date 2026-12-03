export interface NavItem {
  label: string;
  path: string;
}

export const companyData = {
  name: 'Vista Scaffoldings',
  positioning: "India's Largest Shuttering & Scaffolding Manufacturer",
  establishedYear: 2026,
  businessType: 'Manufacturer and supplier of shuttering and scaffolding products',
  location: {
    city: 'Gurgaon',
    state: 'Haryana',
    country: 'India',
    shortLabel: 'Gurgaon, Haryana, India',
    // Editable placeholders — update when final registered & factory addresses are ready
    officeAddressPlaceholder: '[Registered Office Address — Gurgaon, Haryana, India (To be updated)]',
    factoryAddressPlaceholder: '[Manufacturing Facility Address — Gurgaon, Haryana, India (To be updated)]',
  },
  market: 'All India',
  contact: {
    phoneDisplay: '+91 7056400331',
    phoneRaw: '7056400331',
    phoneHref: 'tel:+917056400331',
    whatsappHref: 'https://wa.me/917056400331',
    email: 'vistascaffoldings@gmail.com',
    emailHref: 'mailto:vistascaffoldings@gmail.com',
    // Editable placeholder — do not invent GST numbers
    gstPlaceholder: '[GSTIN: To be updated]',
    // Optional integration point: add a Formspree / Web3Forms / backend endpoint URL here later
    formEndpointUrl: '',
  },
  capabilities: {
    ownManufacturing: true,
    customManufacturing: true,
    minimumOrderPolicy: 'No minimum order requirement, subject to product and order confirmation.',
  },
  catalogue: {
    filePath: `${import.meta.env.BASE_URL}Vista-Scaffoldings-Product-Catalogue.pdf`,
    fileName: 'Vista-Scaffoldings-Product-Catalogue.pdf',
    versionLabel: '2026 Corporate Product Overview',
  },
  hero: {
    headline: 'ENGINEERING STRENGTH. BUILDING INDIA.',
    supportingText:
      "Manufacturing reliable shuttering and scaffolding solutions for India's growing construction and infrastructure industry.",
    primaryCta: 'Explore Products',
    secondaryCta: 'Request a Quote',
  },
  navigation: [
    { label: 'Home', path: '/' },
    { label: 'About Us', path: '/about-us' },
    { label: 'Products', path: '/products' },
    { label: 'Blog', path: '/blog' },
    { label: 'Contact Us', path: '/contact-us' },
  ] as NavItem[],
  industriesServed: [
    {
      title: 'Construction Companies',
      description:
        'Dependable shuttering plates, prop jacks, and modular scaffolding systems built for residential and multi-storey structural works.',
    },
    {
      title: 'Infrastructure & EPC Companies',
      description:
        'Heavy-duty formwork supports, cuplock components, and structural MS channels suited for civil and public infrastructure contractors.',
    },
    {
      title: 'Builders & Developers',
      description:
        'Direct manufacturer supply with consistent component geometry and project-aligned dispatch scheduling across India.',
    },
    {
      title: 'Scaffolding Rental Companies',
      description:
        'Reusable steel scaffolding standards, ledgers, jacks, and walkways engineered for repeated site assembly and long fleet service.',
    },
    {
      title: 'Industrial & Commercial Construction',
      description:
        'Versatile shoring and access platforms tailored for factories, commercial complexes, warehouses, and institutional builds.',
    },
    {
      title: 'Dealers & Distributors',
      description:
        'Direct factory sourcing for regional stockists and hardware trade partners seeking dependable supply without rigid order barriers.',
    },
    {
      title: 'Contractors',
      description:
        'Accessible procurement for civil, slab, and finishing contractors with no minimum order requirement, subject to order confirmation.',
    },
  ],
  enquiryTypes: [
    'Product Enquiry',
    'Bulk Manufacturing Order',
    'Wholesale Supply',
    'Dealer / Distributor Enquiry',
    'Custom Manufacturing',
    'Project-Based Supply',
    'Export Enquiry',
  ] as const,
};

export function buildWhatsAppUrl(message: string): string {
  return `${companyData.contact.whatsappHref}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(subject: string, body: string): string {
  return `${companyData.contact.emailHref}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
