import { mediaConfig } from './mediaConfig';

export interface BlogSection {
  heading: string;
  paragraphs: string[];
}

export interface BlogArticle {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  category: string;
  publishedDate: string;
  publishedIso: string;
  readTime: string;
  excerpt: string;
  imageUrl: string;
  imageAlt: string;
  sections: BlogSection[];
  relatedProductSlugs: string[];
  relatedArticleSlugs: string[];
}

export const blogArticles: BlogArticle[] = [
  {
    slug: 'shuttering-materials-and-their-applications',
    title: 'Shuttering Materials and Their Applications in Modern Construction',
    metaTitle: 'Shuttering Materials & Applications | Vista Scaffoldings Blog',
    metaDescription:
      'Compare common shuttering materials used in Indian construction, including mild steel shuttering plates, timber, and structural framing supports.',
    category: 'Formwork Basics',
    publishedDate: 'March 18, 2026',
    publishedIso: '2026-03-18',
    readTime: '5 min read',
    excerpt:
      'Understanding how mild steel shuttering plates and supporting framing components perform across slab, beam, and column concreting.',
    imageUrl: mediaConfig.products.shutteringPlates,
    imageAlt: 'Mild steel shuttering plates stacked neatly for concrete casting applications',
    sections: [
      {
        heading: 'Role of Shuttering in Concrete Construction',
        paragraphs: [
          'Shuttering—also referred to as formwork—provides the temporary mould that holds freshly poured concrete in shape until it develops enough strength to support itself. Because concrete exerts substantial lateral and vertical pressure during placement and vibration, the choice of shuttering material directly affects surface finish, dimensional accuracy, and site turnaround.',
          'Across residential buildings, commercial developments, and civil infrastructure projects in India, contractors evaluate shuttering options based on repetition cycles, ease of handling, repairability, and compatibility with standard shoring props.',
        ],
      },
      {
        heading: 'Why Mild Steel (MS) Shuttering Plates Remain Widely Used',
        paragraphs: [
          'Mild steel shuttering plates are a preferred choice on Indian construction sites because they combine rigid edge framing with dependable reusability across multiple concrete pours. Unlike temporary timber planks that warp after limited exposure to moisture, steel panels retain flat geometry when cleaned, oiled, and stacked properly after stripping.',
          'They also integrate directly with adjustable telescopic prop jacks and MS channels, allowing site teams to assemble slab decks quickly using familiar field practices.',
        ],
      },
      {
        heading: 'Selecting Supporting Framing & Accessories',
        paragraphs: [
          'A shuttering system is only as reliable as the framework beneath it. Primary and secondary MS channels distribute slab loads evenly onto prop jacks or Cuplock U-jacks, while tie rods, wing nuts, and shuttering clamps keep wall and column boxes aligned under concrete pressure.',
          'When planning procurement, contractors should match plate sizes to typical room or bay dimensions so cutting and infill work on site is kept to a minimum.',
        ],
      },
    ],
    relatedProductSlugs: ['ms-shuttering-plates', 'ms-channels', 'adjustable-prop-jacks'],
    relatedArticleSlugs: ['how-to-choose-shuttering-plates', 'adjustable-prop-jack-applications'],
  },
  {
    slug: 'types-of-scaffolding-used-in-construction',
    title: 'Types of Scaffolding Used in Construction Across India',
    metaTitle: 'Types of Scaffolding Used in Construction | Vista Scaffoldings',
    metaDescription:
      'An overview of common scaffolding systems used across building and infrastructure projects in India, from Cuplock staging to tubular access frames.',
    category: 'Scaffolding Systems',
    publishedDate: 'March 25, 2026',
    publishedIso: '2026-03-25',
    readTime: '5 min read',
    excerpt:
      'A practical guide to how modular Cuplock grids, tube-and-coupler assemblies, and steel walkway systems serve distinct site requirements.',
    imageUrl: mediaConfig.heroBanner.src,
    imageAlt: 'Multi-level steel scaffolding and formwork structure on a commercial construction project',
    sections: [
      {
        heading: 'Matching the Scaffolding System to Site Geometry',
        paragraphs: [
          'Construction projects rarely have uniform height or access requirements. A residential floor slab, an industrial warehouse facade, and an elevated highway pier each impose different loading, clearance, and access demands on scaffolding equipment.',
          'Selecting the right scaffolding configuration early helps site engineers reduce erection time, maintain safe working platforms, and simplify inventory movement between stages.',
        ],
      },
      {
        heading: 'Cuplock Modular Scaffolding',
        paragraphs: [
          'Cuplock scaffolding is one of the most widely adopted systems for both slab falsework and multi-level access staging. Its defining feature is the cup-node joint welded along vertical standards, allowing up to four horizontal ledgers to lock into place simultaneously without loose nuts or bolts.',
          'Because ledgers and standards come in standardized bay lengths, Cuplock grids offer rapid assembly and predictable alignment across large floor plates.',
        ],
      },
      {
        heading: 'Tube-and-Coupler & Access Platforms',
        paragraphs: [
          'For irregular facades, tight shafts, or specialized bracing angles, tube-and-coupler assemblies using fixed and swivel couplers provide geometric flexibility. Paired with anti-skid MS challi walkways, base jacks, and joint pins, these components create adaptable access platforms for masonry, MEP installation, and finishing trades.',
        ],
      },
    ],
    relatedProductSlugs: ['cuplock-scaffolding', 'ms-challi-walkway', 'scaffolding-accessories'],
    relatedArticleSlugs: ['cuplock-scaffolding-guide', 'scaffolding-safety-and-maintenance'],
  },
  {
    slug: 'cuplock-scaffolding-guide',
    title: 'Cuplock Scaffolding Guide: Core Components and Site Assembly',
    metaTitle: 'Cuplock Scaffolding Guide | Components & Assembly Overview',
    metaDescription:
      'Learn how Cuplock standards, ledgers, U jacks, base jacks, and joint pins work together in modular scaffolding staging and shoring.',
    category: 'Technical Guides',
    publishedDate: 'April 02, 2026',
    publishedIso: '2026-04-02',
    readTime: '6 min read',
    excerpt:
      'Breaking down the five essential components of a Cuplock scaffolding bay and practical tips for site layout planning.',
    imageUrl: mediaConfig.products.cuplockScaffolding,
    imageAlt: 'Cuplock scaffolding standard and ledger locked at the cup node joint',
    sections: [
      {
        heading: 'How the Cup-Node Mechanism Works',
        paragraphs: [
          'The Cuplock system replaces multiple loose fasteners with a rugged two-part cup joint on vertical standards. A fixed bottom cup supports the forged blade ends of horizontal ledgers, while a sliding top cup drops over the blades and rotates into a locking recess.',
          'A single firm tap secures the top cup, creating a rigid four-way connection that keeps bays square and speeds up both erection and dismantling.',
        ],
      },
      {
        heading: 'Essential Components in Every Cuplock Grid',
        paragraphs: [
          'A standard Cuplock assembly relies on vertical standards, horizontal ledgers, adjustable base jacks at ground level, adjustable U jacks at the top to cradle primary runners, and joint pins when vertical tiers are stacked.',
          'For working platforms, perforated MS challi walkways rest across the ledgers so workers have a non-slip, durable steel deck rather than loose timber boards.',
        ],
      },
      {
        heading: 'Planning Bay Spacing Before Ordering',
        paragraphs: [
          'Before finalizing your Cuplock bill of materials, confirm slab thickness, clear ceiling height, and beam grid spacing with your site engineer. Where non-standard bays occur, custom ledger or standard lengths can be discussed with our manufacturing team.',
        ],
      },
    ],
    relatedProductSlugs: ['cuplock-scaffolding', 'scaffolding-standards', 'scaffolding-ledgers'],
    relatedArticleSlugs: ['types-of-scaffolding-used-in-construction', 'shuttering-and-scaffolding-procurement-guide'],
  },
  {
    slug: 'adjustable-prop-jack-applications',
    title: 'Adjustable Prop Jack Applications for Slab and Beam Shoring',
    metaTitle: 'Adjustable Prop Jack Applications | Vista Scaffoldings',
    metaDescription:
      'Explore where telescopic adjustable prop jacks are used in concrete slab casting, beam support, and temporary structural propping.',
    category: 'Formwork Basics',
    publishedDate: 'April 10, 2026',
    publishedIso: '2026-04-10',
    readTime: '4 min read',
    excerpt:
      'Why telescopic prop jacks remain indispensable for quick height adjustment beneath slab shuttering and beam soffits.',
    imageUrl: mediaConfig.products.propJacks,
    imageAlt: 'Telescopic steel adjustable prop jacks and U-head jacks on studio floor',
    sections: [
      {
        heading: 'Telescopic Height Flexibility on Site',
        paragraphs: [
          'Adjustable prop jacks bridge varying floor-to-floor heights without requiring custom-cut timber posts. By engaging the locking pin in the inner tube and turning the threaded collar nut, site crews can level shuttering plates and runners smoothly.',
          'This fine-tuning capability is particularly valuable when stripping formwork gradually or leveling across uneven sub-slab floors.',
        ],
      },
      {
        heading: 'Common Site Applications',
        paragraphs: [
          'Prop jacks are extensively used beneath MS shuttering plates for residential and commercial slabs, along beam soffits using U-head attachments, and as raking or temporary re-shoring supports after initial formwork removal.',
          'Pairing prop jacks with properly sized sole plates and stable base footing helps ensure vertical alignment throughout concrete placement.',
        ],
      },
    ],
    relatedProductSlugs: ['adjustable-prop-jacks', 'u-jacks', 'base-jacks'],
    relatedArticleSlugs: ['shuttering-materials-and-their-applications', 'scaffolding-safety-and-maintenance'],
  },
  {
    slug: 'how-to-choose-shuttering-plates',
    title: 'How to Choose Shuttering Plates for Your Construction Project',
    metaTitle: 'How to Choose Shuttering Plates | Procurement Checklist',
    metaDescription:
      'Practical checklist for contractors and builders selecting MS shuttering plates, frame rigidity, sizing, and compatible accessories.',
    category: 'Procurement Guide',
    publishedDate: 'April 19, 2026',
    publishedIso: '2026-04-19',
    readTime: '5 min read',
    excerpt:
      'Key factors builders, contractors, and rental yards check before placing an order for mild steel shuttering plates.',
    imageUrl: mediaConfig.blogEditorial.src,
    imageAlt: 'Infrastructure slab formwork deck supported by steel shoring props and scaffolding',
    sections: [
      {
        heading: 'Evaluate Panel Dimensions Against Structural Layout',
        paragraphs: [
          'Standardized MS shuttering plate sizes speed up repetitive slab layouts, while custom sizes reduce awkward gaps near columns and shear walls. Reviewing your structural drawings prior to ordering allows a balanced mix of standard and filler plates.',
        ],
      },
      {
        heading: 'Inspect Frame Stiffening and Weld Consistency',
        paragraphs: [
          'During concrete pouring and vibration, panel flatness depends on the perimeter angle frame and internal stiffener ribs. Clean, continuous welds and properly punched tie/pin slots make plate alignment faster on site and extend service life across projects.',
        ],
      },
      {
        heading: 'Check Compatibility With Existing Site Inventory',
        paragraphs: [
          'If you are expanding an existing rental fleet or matching plates already on site, verify edge thickness and hole spacing so new batches lock cleanly alongside existing panels. Our team supports custom manufacturing when matching specific site formats.',
        ],
      },
    ],
    relatedProductSlugs: ['ms-shuttering-plates', 'scaffolding-accessories', 'ms-channels'],
    relatedArticleSlugs: ['shuttering-materials-and-their-applications', 'shuttering-and-scaffolding-procurement-guide'],
  },
  {
    slug: 'scaffolding-safety-and-maintenance',
    title: 'Scaffolding Safety and Routine Maintenance Practices on Site',
    metaTitle: 'Scaffolding Safety & Maintenance Practices | Vista Scaffoldings',
    metaDescription:
      'Practical site inspection, storage, cleaning, and hardware check habits that keep steel scaffolding and shuttering equipment dependable.',
    category: 'Site Operations',
    publishedDate: 'April 28, 2026',
    publishedIso: '2026-04-28',
    readTime: '5 min read',
    excerpt:
      'Routine inspection, concrete residue cleaning, and proper stacking habits help extend equipment longevity and support safer work platforms.',
    imageUrl: mediaConfig.products.steelChannelsWalkway,
    imageAlt: 'Perforated steel walkway planks, structural channels, and joint pins inspected for site readiness',
    sections: [
      {
        heading: 'Pre-Erection Visual Inspection',
        paragraphs: [
          'Before assembling any scaffolding bay or shoring prop, site teams should visually inspect tubes, cup joints, welds, threads, and locking pins. Bent standards, seized collar nuts, or cracked welds should be set aside for qualified repair or replacement rather than put into service.',
          'Always follow the project structural engineer’s shoring layout and applicable local site safety protocols during erection and loading.',
        ],
      },
      {
        heading: 'Post-Stripping Cleaning & Thread Care',
        paragraphs: [
          'Hardened concrete mortar on shuttering plate edges, Cuplock cups, and jack threads accelerates wear and slows down the next assembly cycle. Scraping residue promptly after stripping and applying light protective oil to threaded stems keeps prop jacks, base jacks, and U jacks turning smoothly.',
        ],
      },
      {
        heading: 'Organized Stacking and Storage',
        paragraphs: [
          'Store shuttering plates flat on level sleepers off wet soil, bundle ledgers and standards neatly by length, and keep small accessories such as joint pins, couplers, and wing nuts in labeled bins to prevent site loss and corrosion.',
        ],
      },
    ],
    relatedProductSlugs: ['joint-pins', 'base-jacks', 'ms-challi-walkway'],
    relatedArticleSlugs: ['types-of-scaffolding-used-in-construction', 'adjustable-prop-jack-applications'],
  },
  {
    slug: 'manufacturing-of-scaffolding-products',
    title: 'Inside the Manufacturing of Steel Scaffolding and Formwork Products',
    metaTitle: 'Manufacturing of Scaffolding Products | Vista Scaffoldings',
    metaDescription:
      'Overview of key fabrication stages in steel shuttering and scaffolding manufacturing, from raw steel forming to finishing and inspection.',
    category: 'Manufacturing',
    publishedDate: 'May 06, 2026',
    publishedIso: '2026-05-06',
    readTime: '4 min read',
    excerpt:
      'How controlled cutting, forming, welding, and protective finishing contribute to consistent steel scaffolding components.',
    imageUrl: mediaConfig.products.cuplockScaffolding,
    imageAlt: 'Manufactured steel cuplock scaffolding components showing clean welded joints',
    sections: [
      {
        heading: 'Precision Cutting and Dimensional Preparation',
        paragraphs: [
          'Dependable site assembly begins on the shop floor. Steel sheets, angle sections, and structural tubes must be cut square and accurately to length so standards align plumb, ledgers lock cleanly into bays, and shuttering plates butt tightly together without wide mortar gaps.',
        ],
      },
      {
        heading: 'Welding Integrity and Thread Forming',
        paragraphs: [
          'High-stress interfaces—such as cup attachments on vertical standards, blade ends on ledgers, stiffener ribs on shuttering plates, and saddle welds on U jacks—require consistent weld penetration and fixture alignment.',
          'Similarly, threaded stems on prop jacks, base jacks, and U jacks are machined or rolled for smooth collar engagement under field conditions.',
        ],
      },
      {
        heading: 'Surface Finishing and Dispatch Readiness',
        paragraphs: [
          'Before dispatch from our Gurgaon facility, finished components undergo visual and dimensional checks and receive protective paint or surface treatments specified by the customer, helping resist transit and site moisture.',
        ],
      },
    ],
    relatedProductSlugs: ['ms-shuttering-plates', 'cuplock-scaffolding', 'u-jacks'],
    relatedArticleSlugs: ['shuttering-and-scaffolding-procurement-guide', 'how-to-choose-shuttering-plates'],
  },
  {
    slug: 'shuttering-and-scaffolding-procurement-guide',
    title: 'Shuttering and Scaffolding Procurement Guide for Builders and EPC Teams',
    metaTitle: 'Shuttering & Scaffolding Procurement Guide | India B2B Buying',
    metaDescription:
      'How builders, contractors, and dealers in India can plan bill-of-quantities, custom sizing, and direct-from-manufacturer supply.',
    category: 'Procurement Guide',
    publishedDate: 'May 14, 2026',
    publishedIso: '2026-05-14',
    readTime: '5 min read',
    excerpt:
      'A structured approach to preparing requirements, evaluating custom manufacturing options, and coordinating all-India factory dispatch.',
    imageUrl: mediaConfig.blogEditorial.src,
    imageAlt: 'Large civil formwork and scaffolding deployment on an infrastructure deck',
    sections: [
      {
        heading: 'Start With a Clear Bill of Materials',
        paragraphs: [
          'Whether procuring for an active residential tower or replenishing a rental yard, sharing a clear list of required products, bay dimensions, and target delivery dates helps manufacturers quote accurately and schedule production smoothly.',
          'At Vista Scaffoldings, there is no minimum order requirement—subject to product availability and order confirmation—making it practical to place both trial orders and large project schedules.',
        ],
      },
      {
        heading: 'Factor in Custom Requirements Early',
        paragraphs: [
          'Non-standard slab spans, special beam widths, or unique plate dimensions should be flagged early during quotation. Custom manufacturing allows contractors to receive components ready for immediate site installation without expensive on-site modifications.',
        ],
      },
      {
        heading: 'Coordinating Dispatch Across India',
        paragraphs: [
          'From our manufacturing base in Gurgaon, Haryana, we coordinate orders for construction firms, dealers, and contractors across India. Grouping complementary items—such as plates, prop jacks, channels, and accessories—in a single dispatch streamlines site unloading and inventory control.',
        ],
      },
    ],
    relatedProductSlugs: ['ms-shuttering-plates', 'adjustable-prop-jacks', 'cuplock-scaffolding'],
    relatedArticleSlugs: ['how-to-choose-shuttering-plates', 'manufacturing-of-scaffolding-products'],
  },
];

export function getArticleBySlug(slug: string): BlogArticle | undefined {
  return blogArticles.find((a) => a.slug === slug);
}
