import { mediaConfig } from './mediaConfig';

export type SchematicType =
  | 'shuttering-plate'
  | 'prop-jack'
  | 'cuplock'
  | 'standard'
  | 'ledger'
  | 'u-jack'
  | 'base-jack'
  | 'ms-channel'
  | 'ms-challi'
  | 'joint-pin'
  | 'accessories';

export interface ProductSpecificationRow {
  parameter: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface ProductItem {
  id: string;
  slug: string;
  name: string;
  category: 'Formwork & Shuttering' | 'Scaffolding Systems' | 'Jacks & Supports' | 'Structural & Accessories';
  shortDescription: string;
  overview: string;
  detailedDescription: string;
  imageUrl: string | null;
  imageAlt: string;
  schematicType: SchematicType;
  featuredOnHome?: boolean;
  specifications: ProductSpecificationRow[];
  applications: string[];
  keyFeatures: string[];
  faqs: ProductFaq[];
  relatedSlugs: string[];
}

export const products: ProductItem[] = [
  {
    id: 'prod-01',
    slug: 'ms-shuttering-plates',
    name: 'MS Shuttering Plates',
    category: 'Formwork & Shuttering',
    shortDescription:
      'Mild steel formwork panels fabricated for slab, beam, and column concrete casting across building and civil projects.',
    overview:
      'MS Shuttering Plates form the primary contact surface for poured concrete in slabs, beams, and vertical wall structures. Manufactured at our Gurgaon facility for repeated site cycles.',
    detailedDescription:
      'Vista Scaffoldings manufactures mild steel shuttering plates designed to provide clean concrete surface alignment and structural stability during pouring and curing. Custom sizing and edge-angle reinforcement configurations can be fabricated based on project drawings and order confirmation.',
    imageUrl: mediaConfig.products.shutteringPlates,
    imageAlt: 'Stacked mild steel MS shuttering plates prepared for concrete formwork applications',
    schematicType: 'shuttering-plate',
    featuredOnHome: true,
    specifications: [
      { parameter: 'Plate Dimensions', value: 'Specifications available on enquiry (custom sizes fabricated)' },
      { parameter: 'Sheet Thickness & Frame Angle', value: 'Specifications available on enquiry' },
      { parameter: 'Material Grade', value: 'Specifications available on enquiry' },
      { parameter: 'Surface Finish', value: 'Protective industrial primer / finish as per order' },
      { parameter: 'Custom Manufacturing', value: 'Available based on project specifications' },
    ],
    applications: [
      'Concrete roof slab and floor decking formwork',
      'Beam side and soffit shuttering assemblies',
      'Retaining walls and column formwork boxes',
      'Commercial, residential, and civil infrastructure casting',
    ],
    keyFeatures: [
      'Rigid welded perimeter frame for dimensional consistency',
      'Designed for multi-cycle handling across construction sites',
      'Compatible with standard prop jacks and supporting channels',
      'Available in standard and custom project-specific dimensions',
    ],
    faqs: [
      {
        question: 'Can MS Shuttering Plates be manufactured in custom sizes?',
        answer:
          'Yes. Custom manufacturing is available for plate dimensions, frame configurations, and stiffener layouts subject to order confirmation.',
      },
      {
        question: 'Is there a minimum order quantity for shuttering plates?',
        answer:
          'There is no minimum order requirement, subject to product availability and final order confirmation.',
      },
      {
        question: 'How do I receive exact dimension and weight specifications?',
        answer:
          'Please contact our team on +91 7056400331 or submit an enquiry with your required sizes for current specifications and pricing.',
      },
    ],
    relatedSlugs: ['adjustable-prop-jacks', 'ms-channels', 'u-jacks'],
  },
  {
    id: 'prod-02',
    slug: 'adjustable-prop-jacks',
    name: 'Adjustable Prop Jacks',
    category: 'Jacks & Supports',
    shortDescription:
      'Telescopic steel vertical props engineered for height-adjustable slab shuttering and beam support.',
    overview:
      'Adjustable Prop Jacks provide vertical shoring support beneath shuttering plates, beams, and formwork decking with smooth height adjustment via threaded collars.',
    detailedDescription:
      'Our telescopic steel prop jacks combine an outer tubular sleeve, an adjustable inner tube, a heavy-duty threaded collar nut, and base/top plates. Built for rapid installation and height calibration on site without specialized rigging.',
    imageUrl: mediaConfig.products.propJacks,
    imageAlt: 'Telescopic steel adjustable prop jacks alongside U-head and base jacks',
    schematicType: 'prop-jack',
    featuredOnHome: true,
    specifications: [
      { parameter: 'Closed / Extended Height Range', value: 'Specifications available on enquiry' },
      { parameter: 'Inner & Outer Tube Diameter', value: 'Specifications available on enquiry' },
      { parameter: 'Wall Thickness & Load Rating', value: 'Specifications available on enquiry' },
      { parameter: 'Top & Base Plate Configuration', value: 'Standard flat or U-head options on enquiry' },
      { parameter: 'Surface Finish', value: 'Painted or galvanized options as per order' },
    ],
    applications: [
      'Vertical shoring for concrete slab formwork',
      'Beam soffit and cantilever slab support',
      'Temporary structural propping during maintenance or alteration',
      'Residential, commercial, and industrial floor casting',
    ],
    keyFeatures: [
      'Telescopic inner-outer tube mechanism for wide height coverage',
      'Coarse threaded collar sleeve for fine leveling under formwork',
      'Pin-lock hole indexing for rapid coarse height setting',
      'Custom lengths manufactured against project requirements',
    ],
    faqs: [
      {
        question: 'Do you supply prop jacks with different head plates?',
        answer:
          'Yes, both standard flat head plates and U-head configurations can be discussed depending on your beam or shuttering channel layout.',
      },
      {
        question: 'Can we order mixed quantities of prop jacks and shuttering plates?',
        answer:
          'Yes. We support combined project orders with no rigid minimum order requirement, subject to order confirmation.',
      },
    ],
    relatedSlugs: ['ms-shuttering-plates', 'u-jacks', 'base-jacks'],
  },
  {
    id: 'prod-03',
    slug: 'cuplock-scaffolding',
    name: 'Cuplock Scaffolding',
    category: 'Scaffolding Systems',
    shortDescription:
      'Modular node-locking steel scaffolding system for fast erection of access towers and heavy slab shoring grids.',
    overview:
      'Cuplock Scaffolding is a versatile modular steel system built around a quick-locking cup joint that secures up to four horizontal ledgers to a vertical standard in one action.',
    detailedDescription:
      'Designed for multi-level building facades, circular structures, and high-clearance slab staging, Vista Scaffoldings supplies complete Cuplock scaffolding assemblies including standards, ledgers, jacks, and walkway planks.',
    imageUrl: mediaConfig.products.cuplockScaffolding,
    imageAlt: 'Precision steel cuplock scaffolding standard and ledger showing locking cup node joint',
    schematicType: 'cuplock',
    featuredOnHome: true,
    specifications: [
      { parameter: 'System Configuration', value: 'Modular Standards, Ledgers, Base/U Jacks & Walkways' },
      { parameter: 'Tube Outer Diameter & Wall Thickness', value: 'Specifications available on enquiry' },
      { parameter: 'Cup Node Spacing', value: 'Specifications available on enquiry' },
      { parameter: 'Standard & Ledger Lengths', value: 'Specifications available on enquiry' },
      { parameter: 'Surface Treatment', value: 'Painted / Galvanized options available on enquiry' },
    ],
    applications: [
      'High-clearance concrete slab falsework and staging',
      'External building facade access and plastering platforms',
      'Bridge, flyover, and civil infrastructure shoring grids',
      'Industrial plant maintenance and circular tank access',
    ],
    keyFeatures: [
      'Fast cup-node locking mechanism without loose nuts or bolts',
      'Connects up to four horizontal members at a single vertical point',
      'Modular grid adaptability for varied bay widths and heights',
      'Full component compatibility across standards, ledgers, and jacks',
    ],
    faqs: [
      {
        question: 'Do you supply complete Cuplock systems as well as individual components?',
        answer:
          'Yes, you can procure full Cuplock staging sets or individual standards, ledgers, U-jacks, base jacks, and joint pins.',
      },
      {
        question: 'Can Cuplock components be customized for specific bay spacing?',
        answer:
          'Custom manufacturing is available for specialized project bay sizes subject to engineering review and order confirmation.',
      },
    ],
    relatedSlugs: ['scaffolding-standards', 'scaffolding-ledgers', 'u-jacks'],
  },
  {
    id: 'prod-04',
    slug: 'scaffolding-standards',
    name: 'Scaffolding Standards',
    category: 'Scaffolding Systems',
    shortDescription:
      'Vertical load-bearing steel posts fitted with fixed bottom cups and captive top cups at regular intervals.',
    overview:
      'Scaffolding Standards serve as the primary vertical structural columns of a Cuplock scaffolding grid, transferring deck and shoring loads down to the base jacks.',
    detailedDescription:
      'Each Scaffolding Standard is fabricated from steel tubing fitted with welded bottom cups and sliding top cups, with spigot or pin-joint interfaces for vertical extension across multiple tiers.',
    imageUrl: null,
    imageAlt: 'Technical elevation schematic of vertical Scaffolding Standards with cup nodes',
    schematicType: 'standard',
    featuredOnHome: false,
    specifications: [
      { parameter: 'Available Vertical Lengths', value: 'Specifications available on enquiry' },
      { parameter: 'Tube Outer Diameter & Gauge', value: 'Specifications available on enquiry' },
      { parameter: 'Cup Spacing Pitch', value: 'Specifications available on enquiry' },
      { parameter: 'Spigot / Top Connection', value: 'Compatible with Joint Pins / Integral Spigots' },
      { parameter: 'Surface Finish', value: 'Specifications available on enquiry' },
    ],
    applications: [
      'Vertical load columns in Cuplock falsework structures',
      'Multi-tier facade access scaffolding towers',
      'High-bay commercial and infrastructure shoring grids',
    ],
    keyFeatures: [
      'Consistent cup spacing for level horizontal ledger alignment',
      'Captive top cups designed for secure hammering lock',
      'Compatible with standard base jacks, U-jacks, and joint pins',
    ],
    faqs: [
      {
        question: 'How are Scaffolding Standards joined vertically?',
        answer:
          'Standards are joined vertically using compatible joint pins or spigot connections depending on your chosen assembly specification.',
      },
      {
        question: 'Are multiple standard heights available?',
        answer:
          'Yes, various vertical lengths can be supplied or custom fabricated based on your scaffolding staging height requirements.',
      },
    ],
    relatedSlugs: ['cuplock-scaffolding', 'scaffolding-ledgers', 'joint-pins'],
  },
  {
    id: 'prod-05',
    slug: 'scaffolding-ledgers',
    name: 'Scaffolding Ledgers',
    category: 'Scaffolding Systems',
    shortDescription:
      'Horizontal steel tie members with forged blade ends that lock securely into Cuplock standard cups.',
    overview:
      'Scaffolding Ledgers provide horizontal bracing and bay spacing between vertical standards, locking firmly into the cup assembly to create a rigid grid.',
    detailedDescription:
      'Manufactured with precision-formed blade ends at both extremities, our Scaffolding Ledgers drop cleanly into the bottom cups of vertical standards and lock into position when the top cup is rotated and tapped tight.',
    imageUrl: null,
    imageAlt: 'Technical elevation schematic of horizontal Scaffolding Ledgers with forged end blades',
    schematicType: 'ledger',
    featuredOnHome: false,
    specifications: [
      { parameter: 'Available Bay Lengths', value: 'Specifications available on enquiry' },
      { parameter: 'Tube Diameter & Thickness', value: 'Specifications available on enquiry' },
      { parameter: 'End Fitting Type', value: 'Forged / Pressed Cup-Lock Blades' },
      { parameter: 'Surface Finish', value: 'Specifications available on enquiry' },
    ],
    applications: [
      'Horizontal grid framing in Cuplock shoring towers',
      'Support rails for MS challi walkways and guardrails',
      'Perimeter bracing for facade access platforms',
    ],
    keyFeatures: [
      'Symmetrical blade ends for quick, tool-minimal assembly',
      'Rigid horizontal bay spacing across multi-bay grids',
      'Designed to pair seamlessly with Cuplock standards',
    ],
    faqs: [
      {
        question: 'Can custom bay lengths be ordered for irregular slab layouts?',
        answer:
          'Yes, custom ledger lengths can be fabricated against confirmed project quantities and specifications.',
      },
    ],
    relatedSlugs: ['cuplock-scaffolding', 'scaffolding-standards', 'ms-challi-walkway'],
  },
  {
    id: 'prod-06',
    slug: 'u-jacks',
    name: 'U Jacks',
    category: 'Jacks & Supports',
    shortDescription:
      'Adjustable threaded U-head jacks placed atop scaffolding standards to cradle primary timber or MS channel beams.',
    overview:
      'U Jacks provide fine height leveling and positive lateral cradling for primary beams and MS channels at the top of a scaffolding shoring grid.',
    detailedDescription:
      'Featuring a heavy-duty U-shaped steel saddle welded to a threaded solid or hollow stem with an adjustable wing/collar nut, U Jacks eliminate eccentric beam slip and allow accurate soffit elevation adjustments.',
    imageUrl: null,
    imageAlt: 'Technical elevation schematic of adjustable steel U Jack with threaded collar nut',
    schematicType: 'u-jack',
    featuredOnHome: false,
    specifications: [
      { parameter: 'Thread Diameter & Stem Type', value: 'Specifications available on enquiry (Solid / Hollow)' },
      { parameter: 'Total Stem Length & Adjustment Range', value: 'Specifications available on enquiry' },
      { parameter: 'U-Head Saddle Dimensions', value: 'Specifications available on enquiry' },
      { parameter: 'Surface Finish', value: 'Painted / Electro-galvanized options on enquiry' },
    ],
    applications: [
      'Supporting primary MS channels and timber bearers atop Cuplock grids',
      'Leveling beam and slab soffit heights during formwork alignment',
      'Bridge deck and heavy beam shoring assemblies',
    ],
    keyFeatures: [
      'U-saddle profile prevents lateral rolling of primary bearers',
      'Smooth-running collar nut for millimeter-accurate elevation control',
      'Available in custom saddle widths to match specific beam profiles',
    ],
    faqs: [
      {
        question: 'Can U Jack saddle widths be matched to our MS channels?',
        answer:
          'Yes, custom U-saddle dimensions can be manufactured to suit your specific primary channel or runner dimensions.',
      },
    ],
    relatedSlugs: ['base-jacks', 'adjustable-prop-jacks', 'ms-channels'],
  },
  {
    id: 'prod-07',
    slug: 'base-jacks',
    name: 'Base Jacks',
    category: 'Jacks & Supports',
    shortDescription:
      'Threaded steel foundation jacks with flat load-bearing plates for leveling scaffolding towers on uneven ground.',
    overview:
      'Base Jacks anchor the foot of vertical scaffolding standards, distributing structural loads evenly onto concrete slabs, sole plates, or prepared ground.',
    detailedDescription:
      'Constructed with a heavy flat base plate and an adjustable threaded stem with a collar nut, Base Jacks compensate for ground slope variations and ensure every vertical standard starts plumb and level.',
    imageUrl: null,
    imageAlt: 'Technical elevation schematic of adjustable steel Base Jack with flat base plate',
    schematicType: 'base-jack',
    featuredOnHome: false,
    specifications: [
      { parameter: 'Thread Diameter & Stem Type', value: 'Specifications available on enquiry (Solid / Hollow)' },
      { parameter: 'Stem Length & Adjustment Range', value: 'Specifications available on enquiry' },
      { parameter: 'Base Plate Size & Thickness', value: 'Specifications available on enquiry' },
      { parameter: 'Surface Finish', value: 'Specifications available on enquiry' },
    ],
    applications: [
      'Leveling Cuplock scaffolding towers on sloped or uneven sites',
      'Distributing vertical leg loads across timber or steel sole boards',
      'Starter elevation adjustment for multi-tier access staging',
    ],
    keyFeatures: [
      'Flat base plate with corner anchoring holes where required',
      'Precision-threaded collar nut for fast plumb alignment',
      'Available in fixed base plate and adjustable screw configurations',
    ],
    faqs: [
      {
        question: 'Are both solid and hollow shaft Base Jacks available?',
        answer:
          'Yes, shaft specifications and plate thicknesses are supplied as per customer requirement and discussed at quotation.',
      },
    ],
    relatedSlugs: ['u-jacks', 'scaffolding-standards', 'cuplock-scaffolding'],
  },
  {
    id: 'prod-08',
    slug: 'ms-channels',
    name: 'MS Channels',
    category: 'Structural & Accessories',
    shortDescription:
      'Mild steel structural channels and formwork runner sections engineered for slab framing and beam support.',
    overview:
      'MS Channels provide rigid horizontal framing and primary/secondary beam support beneath shuttering plates and concrete decks.',
    detailedDescription:
      'Vista Scaffoldings supplies mild steel channels tailored for formwork runner networks, soldier framing, and structural bracing, offering straightness and dependable support alongside U Jacks and MS Shuttering Plates.',
    imageUrl: mediaConfig.products.steelChannelsWalkway,
    imageAlt: 'Structural steel MS channels alongside perforated MS challi walkway planks and joint pins',
    schematicType: 'ms-channel',
    featuredOnHome: true,
    specifications: [
      { parameter: 'Channel Section Sizes', value: 'Specifications available on enquiry' },
      { parameter: 'Standard & Custom Lengths', value: 'Specifications available on enquiry' },
      { parameter: 'Web & Flange Thickness', value: 'Specifications available on enquiry' },
      { parameter: 'Material Grade', value: 'Specifications available on enquiry' },
    ],
    applications: [
      'Primary and secondary runners under MS shuttering plates',
      'Wall formwork soldier bracing and tie assemblies',
      'Structural framing and heavy-duty site staging supports',
    ],
    keyFeatures: [
      'Consistent section straightness for flush shuttering alignment',
      'Pairs cleanly with U Jacks and adjustable prop supports',
      'Cut-to-length and custom fabrication available on order',
    ],
    faqs: [
      {
        question: 'Can MS Channels be supplied in project-specific cut lengths?',
        answer:
          'Yes, custom lengths and punched hole configurations can be produced against confirmed project orders.',
      },
    ],
    relatedSlugs: ['ms-shuttering-plates', 'u-jacks', 'ms-challi-walkway'],
  },
  {
    id: 'prod-09',
    slug: 'ms-challi-walkway',
    name: 'MS Challi / Walkway',
    category: 'Scaffolding Systems',
    shortDescription:
      'Anti-skid perforated mild steel scaffolding planks providing stable working platforms across scaffolding bays.',
    overview:
      'MS Challi / Walkway planks create rigid, slip-resistant steel working decks for personnel and light materials on elevated scaffolding towers.',
    detailedDescription:
      'Fabricated from formed mild steel sheet with embossed or perforated anti-skid grip patterns and end hooks or support channels, MS Challi planks bridge across horizontal ledgers to form safe, reusable access walkways.',
    imageUrl: mediaConfig.products.steelChannelsWalkway,
    imageAlt: 'Perforated anti-skid steel MS challi scaffolding walkway planks with MS channels and joint pins',
    schematicType: 'ms-challi',
    featuredOnHome: false,
    specifications: [
      { parameter: 'Plank Width & Length', value: 'Specifications available on enquiry' },
      { parameter: 'Sheet Thickness & Stiffener Ribs', value: 'Specifications available on enquiry' },
      { parameter: 'Surface Pattern', value: 'Perforated / Embossed anti-skid profile' },
      { parameter: 'End Hook / Mounting Style', value: 'Specifications available on enquiry' },
    ],
    applications: [
      'Elevated access platforms on building facades',
      'Working walkways inside industrial plants and warehouses',
      'Bridge and civil structure inspection and finishing stages',
    ],
    keyFeatures: [
      'Perforated anti-slip deck surface aids water drainage and traction',
      'Boxed underside stiffeners reduce deflection across bay spans',
      'Longer service life compared to timber scaffold boards',
    ],
    faqs: [
      {
        question: 'Do MS Challi walkways fit standard Cuplock bay widths?',
        answer:
          'Yes, walkway lengths can be matched to your ledger bay spacing, with custom sizes available on enquiry.',
      },
    ],
    relatedSlugs: ['scaffolding-ledgers', 'cuplock-scaffolding', 'scaffolding-accessories'],
  },
  {
    id: 'prod-10',
    slug: 'joint-pins',
    name: 'Joint Pins',
    category: 'Structural & Accessories',
    shortDescription:
      'Expanding or spigot-style steel coupling pins for vertical alignment of scaffolding standards and tubes.',
    overview:
      'Joint Pins align and connect vertical scaffolding tubes end-to-end when extending scaffolding towers across multiple height tiers.',
    detailedDescription:
      'Precision-manufactured steel joint pins slide neatly inside vertical standard tubes, maintaining axial alignment between upper and lower sections and securing with cross pins or bolt locks as specified.',
    imageUrl: null,
    imageAlt: 'Technical elevation schematic of steel scaffolding Joint Pin with locking pin aperture',
    schematicType: 'joint-pin',
    featuredOnHome: false,
    specifications: [
      { parameter: 'Compatible Tube Bore', value: 'Specifications available on enquiry' },
      { parameter: 'Pin Length & Collar Profile', value: 'Specifications available on enquiry' },
      { parameter: 'Locking Mechanism', value: 'Spring clip / bolt / spigot options on enquiry' },
      { parameter: 'Surface Finish', value: 'Specifications available on enquiry' },
    ],
    applications: [
      'Vertical extension of Cuplock scaffolding standards',
      'End-to-end alignment of tubular scaffolding columns',
      'Multi-storey staging and facade access towers',
    ],
    keyFeatures: [
      'Ensures coaxial alignment across stacked vertical standards',
      'Simple drop-in installation for rapid tower assembly',
      'Available in bulk quantities or paired with standard orders',
    ],
    faqs: [
      {
        question: 'Are Joint Pins sold separately for existing scaffolding fleets?',
        answer:
          'Yes, Joint Pins and replacement locking accessories can be ordered independently with no minimum order requirement, subject to confirmation.',
      },
    ],
    relatedSlugs: ['scaffolding-standards', 'scaffolding-accessories', 'cuplock-scaffolding'],
  },
  {
    id: 'prod-11',
    slug: 'scaffolding-accessories',
    name: 'Scaffolding Accessories',
    category: 'Structural & Accessories',
    shortDescription:
      'Couplers, clamps, tie rods, wing nuts, anchor nuts, and fastening hardware for complete formwork and scaffolding erection.',
    overview:
      'A complete range of steel scaffolding couplers, formwork tie systems, and site hardware to keep shuttering panels and tubular grids tightly secured.',
    detailedDescription:
      'Vista Scaffoldings supplies essential scaffolding and shuttering accessories—including swivel and fixed couplers, tie rods, wing nuts, water stoppers, and shuttering clamps—sourced and fabricated to pair reliably with our core product lines.',
    imageUrl: null,
    imageAlt: 'Technical schematic showing scaffolding couplers, tie rod, wing nut, and shuttering clamps',
    schematicType: 'accessories',
    featuredOnHome: false,
    specifications: [
      { parameter: 'Accessory Categories', value: 'Couplers, Tie Rods, Wing Nuts, Clamps, Pins & Fasteners' },
      { parameter: 'Compatible Pipe / Rod Sizes', value: 'Specifications available on enquiry' },
      { parameter: 'Material & Finish', value: 'Specifications available on enquiry' },
      { parameter: 'Custom Hardware Fabrication', value: 'Available based on sample or drawing' },
    ],
    applications: [
      'Tube-to-tube bracing connections using fixed and swivel couplers',
      'Wall and column shuttering tie-rod clamping assemblies',
      'Site fleet replenishment for rental yards and contractors',
    ],
    keyFeatures: [
      'Single-source procurement alongside plates, props, and Cuplock',
      'Consistent threading and clamp compatibility',
      'Flexible order quantities for replacement spares or full kits',
    ],
    faqs: [
      {
        question: 'Which scaffolding accessories can be bundled with a main order?',
        answer:
          'You can bundle couplers, tie rods, wing nuts, joint pins, and clamps directly with shuttering plates, prop jacks, or Cuplock systems.',
      },
      {
        question: 'Can you fabricate custom clamping hardware from our drawing or sample?',
        answer:
          'Yes, custom manufacturing enquiries are welcomed. Share your drawing or sample details through our Contact Us page.',
      },
    ],
    relatedSlugs: ['joint-pins', 'ms-shuttering-plates', 'cuplock-scaffolding'],
  },
];

export function getProductBySlug(slug: string): ProductItem | undefined {
  return products.find((p) => p.slug === slug);
}

export function getRelatedProducts(product: ProductItem): ProductItem[] {
  return product.relatedSlugs
    .map((slug) => products.find((p) => p.slug === slug))
    .filter((p): p is ProductItem => Boolean(p));
}
