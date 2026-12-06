import fs from 'fs';
import path from 'path';

const siteDomain = fs.existsSync('CNAME')
  ? fs.readFileSync('CNAME', 'utf8').trim() || 'elegantscaffoldings.com'
  : 'elegantscaffoldings.com';

const company = {
  name: 'Elegant Scaffoldings',
  siteUrl: `https://${siteDomain}`,
  positioning: "India's Largest Shuttering & Scaffolding Manufacturer",
  establishedYear: 2026,
  businessType: 'Manufacturer and supplier of shuttering and scaffolding products',
  locationShort: 'Gurgaon, Haryana, India',
  market: 'All India',
  phoneDisplay: '+91 7056400331',
  phoneHref: 'tel:+917056400331',
  whatsappHref: 'https://wa.me/917056400331',
  email: 'elegantscaffoldings@gmail.com',
  emailHref: 'mailto:elegantscaffoldings@gmail.com',
  minOrderPolicy: 'No minimum order requirement, subject to product and order confirmation.',
  catalogueFile: 'Elegant-Scaffoldings-Product-Catalogue.pdf',
};

const industries = [
  {
    title: 'Construction Companies',
    desc: 'Dependable shuttering plates, prop jacks, and modular scaffolding systems built for residential and multi-storey structural works.',
  },
  {
    title: 'Infrastructure & EPC Companies',
    desc: 'Heavy-duty formwork supports, cuplock components, and structural MS channels suited for civil and public infrastructure contractors.',
  },
  {
    title: 'Builders & Developers',
    desc: 'Direct manufacturer supply with consistent component geometry and project-aligned dispatch scheduling across India.',
  },
  {
    title: 'Scaffolding Rental Companies',
    desc: 'Reusable steel scaffolding standards, ledgers, jacks, and walkways engineered for repeated site assembly and long fleet service.',
  },
  {
    title: 'Industrial & Commercial Construction',
    desc: 'Versatile shoring and access platforms tailored for factories, commercial complexes, warehouses, and institutional builds.',
  },
  {
    title: 'Dealers & Distributors',
    desc: 'Direct factory sourcing for regional stockists and hardware trade partners seeking dependable supply without rigid order barriers.',
  },
  {
    title: 'Contractors',
    desc: 'Accessible procurement for civil, slab, and finishing contractors with no minimum order requirement, subject to order confirmation.',
  },
];

const products = [
  {
    slug: 'shuttering-plates',
    name: 'Shuttering Plates',
    category: 'Shuttering',
    featured: true,
    image: 'assets/images/shuttering-plates.jpg',
    imageAlt: 'Mild steel Shuttering Plates stacked for concrete slab, wall, and column formwork',
    schematic: 'shuttering-plate',
    short: 'Heavy-duty steel plates fabricated for slab, wall, beam, and column concrete formwork across building and civil projects.',
    overview: 'Shuttering Plates form the primary contact surface for poured concrete in slabs, walls, beams, and column boxes. Manufactured at our Gurgaon facility for repeated site casting cycles.',
    details: 'Elegant Scaffoldings manufactures mild steel shuttering plates engineered to provide clean concrete alignment and structural rigidity during pouring and vibration. Standard and custom dimensions can be fabricated based on project drawings and order confirmation.',
    specs: [
      ['Plate Dimensions', 'Specifications available on enquiry (custom sizes fabricated)'],
      ['Sheet Thickness & Frame Angle', 'Specifications available on enquiry'],
      ['Material Grade', 'Specifications available on enquiry'],
      ['Surface Finish', 'Protective industrial finish as per order'],
      ['Custom Manufacturing', 'Available based on project specifications'],
    ],
    apps: [
      'Concrete roof slab and floor decking formwork',
      'Beam side and soffit shuttering assemblies',
      'Retaining walls and structural column casting',
      'Commercial, residential, and civil infrastructure works',
    ],
    features: [
      'Rigid welded perimeter angle frame for dimensional accuracy',
      'Designed for multi-cycle handling across construction sites',
      'Compatible with Shuttering Channels and Adjustable Steel Props',
      'Available in standard and custom project-specific dimensions',
    ],
    faqs: [
      ['Can Shuttering Plates be manufactured in custom sizes?', 'Yes. Custom manufacturing is available for plate dimensions, frame configurations, and stiffener layouts subject to order confirmation.'],
      ['Is there a minimum order quantity for Shuttering Plates?', 'There is no minimum order requirement, subject to product availability and final order confirmation.'],
      ['How do I receive exact dimension and weight specifications?', 'Please contact our team on +91 7056400331 or email elegantscaffoldings@gmail.com with your required sizes for current specifications and pricing.'],
    ],
    related: ['shuttering-channel', 'column-shuttering-farma', 'adjustable-steel-prop'],
  },
  {
    slug: 'shuttering-channel',
    name: 'Shuttering Channel',
    category: 'Shuttering',
    featured: true,
    image: 'assets/images/shuttering-channel.jpg',
    imageAlt: 'Structural steel Shuttering Channel section for concrete slab and beam formwork',
    schematic: 'ms-channel',
    short: 'Steel channels that run beneath shuttering plates to support slab formwork and distribute loads onto props or Cuplock grids.',
    overview: 'Shuttering Channels provide rigid horizontal framing and primary or secondary bearer support beneath Shuttering Plates during concrete slab and beam casting.',
    details: 'Elegant Scaffoldings supplies mild steel shuttering channels tailored for slab runner networks, wall soldier framing, and structural bracing, offering dependable straightness alongside Scaffolding U Jacks and Shuttering Plates.',
    specs: [
      ['Channel Section Sizes', 'Specifications available on enquiry'],
      ['Standard & Custom Lengths', 'Specifications available on enquiry'],
      ['Web & Flange Thickness', 'Specifications available on enquiry'],
      ['Material Grade', 'Specifications available on enquiry'],
    ],
    apps: [
      'Primary and secondary runners under Shuttering Plates',
      'Wall formwork soldier bracing and tie assemblies',
      'Structural framing and heavy-duty site staging supports',
    ],
    features: [
      'Consistent section straightness for flush shuttering alignment',
      'Pairs cleanly with Scaffolding U Jacks and Adjustable Steel Props',
      'Cut-to-length and custom fabrication available on order',
    ],
    faqs: [
      ['Can Shuttering Channels be supplied in project-specific cut lengths?', 'Yes, custom lengths and hole configurations can be produced against confirmed project orders.'],
    ],
    related: ['shuttering-plates', 'scaffolding-u-jack', 'adjustable-steel-prop'],
  },
  {
    slug: 'column-shuttering-farma',
    name: 'Column Shuttering (Column Farma)',
    category: 'Shuttering',
    featured: false,
    image: 'assets/images/column-shuttering-farma.jpg',
    imageAlt: 'Modular steel Column Shuttering (Column Farma) formwork box for concrete column casting',
    schematic: 'column-farma',
    short: 'Modular steel formwork boxes engineered for clean, rigid casting of rectangular and square vertical concrete columns.',
    overview: 'Column Shuttering (Column Farma) is a fabricated steel panel assembly that locks securely around vertical reinforcement cages to cast plumb, uniform concrete columns.',
    details: 'Built with reinforced steel faces, corner angle stiffeners, and fast pin-and-wedge or bolt clamping points, our Column Farma boxes minimize grout leakage and speed up repetitive column casting cycles across residential, commercial, and industrial structures.',
    specs: [
      ['Column Cross-Section Sizes', 'Specifications available on enquiry (custom sizes fabricated)'],
      ['Box Height Options', 'Specifications available on enquiry'],
      ['Steel Frame & Locking Clamps', 'Pin/bolt interlocking configurations on enquiry'],
      ['Surface Finish', 'Protective industrial coating as per order'],
    ],
    apps: [
      'Vertical RCC column casting in residential and commercial towers',
      'Industrial warehouse and factory shed columns',
      'Boundary wall pillars and civil substructure pedestals',
    ],
    features: [
      'Rigid angle-framed corners keep column edges sharp and plumb',
      'Rapid assembly and stripping with reusable steel locking hardware',
      'Custom column cross-sections fabricated to structural drawings',
    ],
    faqs: [
      ['Can Column Farma be customized to our structural column dimensions?', 'Yes. We fabricate Column Shuttering boxes in project-specific widths and heights based on your structural schedule and order confirmation.'],
      ['Do you supply clamping pins and wedges with Column Farma?', 'Yes, matching pins, clamps, and Scaffolding Accessories can be bundled directly with your order.'],
    ],
    related: ['shuttering-plates', 'shuttering-channel', 'scaffolding-accessories'],
  },
  {
    slug: 'cuplock-vertical',
    name: 'MS Cuplock Standard Vertical',
    category: 'Cuplock',
    featured: true,
    image: 'assets/images/cuplock-vertical.jpg',
    imageAlt: 'Mild steel MS Cuplock Standard Vertical post with fixed bottom cups and movable top cups',
    schematic: 'standard',
    short: 'Mild steel vertical load-bearing standards fitted with fixed bottom cups and captive top cups at regular intervals.',
    overview: 'MS Cuplock Standard Verticals serve as the primary vertical load-bearing columns of a modular Cuplock scaffolding grid, transferring slab shoring and access loads down to Base Jacks.',
    details: 'Each MS Cuplock Standard Vertical is fabricated from structural steel tubing fitted with welded bottom cups and sliding forged top cups, allowing up to four Cuplock Horizontal Ledgers to lock tightly at each node.',
    specs: [
      ['Available Vertical Lengths', 'Specifications available on enquiry'],
      ['Tube Outer Diameter & Gauge', 'Specifications available on enquiry'],
      ['Cup Spacing Pitch', 'Specifications available on enquiry'],
      ['Top Connection / Spigot', 'Compatible with Joint Pins / Integral Spigots'],
      ['Surface Finish', 'Painted or galvanized options on enquiry'],
    ],
    apps: [
      'Vertical load columns in Cuplock slab falsework grids',
      'Multi-tier facade access scaffolding towers',
      'High-bay commercial, bridge, and infrastructure shoring staging',
    ],
    features: [
      'Consistent cup node spacing for level horizontal ledger alignment',
      'Captive top cups engineered for quick, secure locking',
      'Compatible with Scaffolding Base Jacks, U Jacks, and Horizontal Ledgers',
    ],
    faqs: [
      ['How are MS Cuplock Standard Verticals extended in height?', 'Verticals stack cleanly end-to-end using spigot connections or compatible joint pins depending on your selected system specification.'],
      ['Are multiple standard lengths available?', 'Yes, varied vertical heights can be supplied or custom fabricated based on your staging requirements.'],
    ],
    related: ['cuplock-horizontal-ledger', 'scaffolding-base-jack', 'scaffolding-u-jack'],
  },
  {
    slug: 'cuplock-horizontal-ledger',
    name: 'Cuplock Horizontal Ledger',
    category: 'Cuplock',
    featured: false,
    image: 'assets/images/cuplock-horizontal-ledger.jpg',
    imageAlt: 'Steel Cuplock Horizontal Ledger tube with forged blade ends on both sides',
    schematic: 'ledger',
    short: 'Horizontal steel tie members with forged blade ends that lock securely into MS Cuplock Standard Vertical cups.',
    overview: 'Cuplock Horizontal Ledgers provide rigid horizontal bracing and uniform bay spacing between vertical standards, locking firmly into the cup node assembly.',
    details: 'Manufactured with precision-formed forged blade ends at both extremities, our Cuplock Horizontal Ledgers drop cleanly into the bottom cups of vertical standards and lock into position when the top cup is rotated and tapped tight.',
    specs: [
      ['Available Bay Lengths', 'Specifications available on enquiry'],
      ['Tube Diameter & Thickness', 'Specifications available on enquiry'],
      ['End Fitting Type', 'Forged Cup-Lock Blades'],
      ['Surface Finish', 'Specifications available on enquiry'],
    ],
    apps: [
      'Horizontal grid framing in Cuplock shoring towers',
      'Support rails for Walkway Planks (Chali) and guardrails',
      'Perimeter bracing for multi-level access scaffolding',
    ],
    features: [
      'Symmetrical forged blade ends for fast assembly without loose bolts',
      'Rigid horizontal bay spacing across multi-bay grids',
      'Pairs seamlessly with MS Cuplock Standard Verticals',
    ],
    faqs: [
      ['Can custom ledger lengths be ordered for non-standard bays?', 'Yes, custom horizontal ledger lengths can be manufactured against confirmed project quantities and specifications.'],
    ],
    related: ['cuplock-vertical', 'walkway-plank-chali', 'scaffolding-accessories'],
  },
  {
    slug: 'adjustable-steel-prop',
    name: 'Adjustable Steel Prop',
    category: 'Props & Jacks',
    featured: true,
    image: 'assets/images/adjustable-steel-prop.jpg',
    imageAlt: 'Stack of painted telescopic Adjustable Steel Props with square head and base plates',
    schematic: 'prop-jack',
    short: 'Telescopic steel vertical props engineered for height-adjustable slab shuttering, beam soffit, and shoring support.',
    overview: 'Adjustable Steel Props provide dependable vertical shoring support beneath Shuttering Plates, Shuttering Channels, and concrete beams with smooth collar-nut height calibration.',
    details: 'Our telescopic Adjustable Steel Props combine a heavy outer sleeve tube, a punched inner adjustment tube, a threaded collar nut with turning handle, and drilled square top and bottom plates for rapid erection on site.',
    specs: [
      ['Closed / Extended Height Range', 'Specifications available on enquiry'],
      ['Inner & Outer Tube Diameter', 'Specifications available on enquiry'],
      ['Wall Thickness & Load Rating', 'Specifications available on enquiry'],
      ['Top & Base Plate Configuration', 'Drilled flat square plates or U-head options on enquiry'],
      ['Surface Finish', 'Industrial painted or galvanized options as per order'],
    ],
    apps: [
      'Vertical shoring for concrete slab formwork',
      'Beam soffit and cantilever slab propping',
      'Temporary structural support during maintenance or slab stripping',
      'Residential, commercial, and industrial floor casting',
    ],
    features: [
      'Telescopic inner-outer tube assembly covers varied floor heights',
      'Heavy threaded collar sleeve for fine leveling under formwork',
      'Indexed pin-lock holes for fast coarse height setting',
      'Custom heights manufactured against project requirements',
    ],
    faqs: [
      ['Do you supply Adjustable Steel Props in multiple height ranges?', 'Yes, props are supplied across standard and custom height ranges depending on your floor-to-slab clearance requirements.'],
      ['Can we combine Adjustable Steel Props with Shuttering Plates in one order?', 'Yes. We support mixed project orders with no rigid minimum order requirement, subject to order confirmation.'],
    ],
    related: ['shuttering-plates', 'shuttering-channel', 'scaffolding-u-jack'],
  },
  {
    slug: 'scaffolding-base-jack',
    name: 'Scaffolding Base Jack',
    category: 'Props & Jacks',
    featured: false,
    image: 'assets/images/scaffolding-base-jack.jpg',
    imageAlt: 'Galvanized threaded Scaffolding Base Jack with square flat floor plate and wing nut',
    schematic: 'base-jack',
    short: 'Threaded steel foundation jacks with flat load-bearing plates for leveling scaffolding towers at the foot of verticals.',
    overview: 'Scaffolding Base Jacks anchor the base of MS Cuplock Standard Verticals, distributing tower loads evenly onto concrete slabs, sole boards, or prepared ground.',
    details: 'Constructed with a heavy flat base plate and an adjustable threaded stem fitted with a forged wing nut collar, Scaffolding Base Jacks compensate for floor slope variations and ensure every vertical starts plumb.',
    specs: [
      ['Thread Diameter & Stem Type', 'Specifications available on enquiry (Solid / Hollow)'],
      ['Stem Length & Adjustment Range', 'Specifications available on enquiry'],
      ['Base Plate Size & Thickness', 'Specifications available on enquiry'],
      ['Surface Finish', 'Electro-galvanized or painted options on enquiry'],
    ],
    apps: [
      'Leveling Cuplock scaffolding towers on sloped or uneven surfaces',
      'Distributing leg loads onto timber or steel sole plates',
      'Starter elevation adjustment for multi-tier access staging',
    ],
    features: [
      'Square flat base plate with corner anchoring holes',
      'Smooth-running wing nut collar for fast plumb calibration',
      'Available in solid and hollow stem configurations',
    ],
    faqs: [
      ['Are both solid and hollow shaft Scaffolding Base Jacks available?', 'Yes, shaft types, thread lengths, and plate thicknesses are supplied as per project requirement and confirmed upon enquiry.'],
    ],
    related: ['scaffolding-u-jack', 'cuplock-vertical', 'adjustable-steel-prop'],
  },
  {
    slug: 'scaffolding-u-jack',
    name: 'Scaffolding U Jack',
    category: 'Props & Jacks',
    featured: false,
    image: 'assets/images/scaffolding-u-jack.jpg',
    imageAlt: 'Galvanized threaded Scaffolding U Jack with U-head beam saddle and wing collar nut',
    schematic: 'u-jack',
    short: 'Top-mounted adjustable threaded U-head jacks placed atop verticals to cradle Shuttering Channels and timber beams.',
    overview: 'Scaffolding U Jacks provide fine soffit height leveling and lateral cradling for primary Shuttering Channels and timber bearers atop a scaffolding grid.',
    details: 'Featuring a heavy steel U-shaped saddle welded to a threaded stem with a wing collar nut, Scaffolding U Jacks keep primary beams centered over the vertical axis and allow precise formwork deck leveling.',
    specs: [
      ['Thread Diameter & Stem Type', 'Specifications available on enquiry (Solid / Hollow)'],
      ['Total Stem Length & Adjustment Range', 'Specifications available on enquiry'],
      ['U-Head Saddle Dimensions', 'Specifications available on enquiry'],
      ['Surface Finish', 'Galvanized / Painted options on enquiry'],
    ],
    apps: [
      'Cradling primary Shuttering Channels and timber bearers atop Cuplock grids',
      'Leveling slab and beam soffit elevations during formwork setup',
      'Bridge deck and heavy beam shoring assemblies',
    ],
    features: [
      'Deep U-saddle profile prevents lateral rolling of primary bearers',
      'Threaded collar nut enables accurate soffit elevation adjustment',
      'Custom saddle widths available to match specific runner profiles',
    ],
    faqs: [
      ['Can Scaffolding U Jack saddle widths be matched to our Shuttering Channels?', 'Yes, custom U-saddle dimensions can be manufactured to suit your exact channel or timber runner profile.'],
    ],
    related: ['scaffolding-base-jack', 'shuttering-channel', 'cuplock-vertical'],
  },
  {
    slug: 'walkway-plank-chali',
    name: 'Walkway Plank (Chali)',
    category: 'Access',
    featured: false,
    image: 'assets/images/walkway-plank-chali.png',
    imageAlt: 'Heavy-duty welded steel Walkway Plank (Chali) with end mounting hooks',
    schematic: 'ms-challi',
    short: 'Reusable welded steel scaffolding walkway planks providing secure, slip-resistant working platforms across bays.',
    overview: 'Walkway Planks (Chali) create rigid, durable steel working decks for site personnel and tools across elevated scaffolding levels.',
    details: 'Fabricated from heavy-duty steel sections with cross-brace bars and end hooks that drop cleanly over Cuplock Horizontal Ledgers, Walkway Planks offer long service life and safer footing than loose timber boards.',
    specs: [
      ['Plank Width & Span Length', 'Specifications available on enquiry'],
      ['Frame Profile & Cross Bars', 'Specifications available on enquiry'],
      ['Surface & Anti-Skid Design', 'Welded grid / perforated steel options'],
      ['End Hook Mounting Style', 'Ledger-drop end hooks on enquiry'],
    ],
    apps: [
      'Elevated access platforms on building facades',
      'Working walkways inside industrial plants and warehouses',
      'Bridge, shaft, and civil finishing access stages',
    ],
    features: [
      'Open or perforated surface prevents water and mortar buildup',
      'Stiffened longitudinal rails reduce deflection across bay spans',
      'Long reusable service life compared to wooden scaffold boards',
    ],
    faqs: [
      ['Do Walkway Planks (Chali) fit standard Cuplock bay widths?', 'Yes, plank lengths can be matched directly to your horizontal ledger bay spacing, with custom sizes available on enquiry.'],
    ],
    related: ['cuplock-horizontal-ledger', 'cuplock-vertical', 'scaffolding-accessories'],
  },
  {
    slug: 'scaffolding-accessories',
    name: 'Scaffolding Accessories',
    category: 'Accessories',
    featured: false,
    image: 'assets/images/scaffolding-accessories.jpg',
    imageAlt: 'Swivel couplers, double couplers, sleeve couplers, putlog clamps, tie rods, and joint pins',
    schematic: 'accessories',
    short: 'Couplers, clamps, tie rods, wing nuts, joint pins, and structural fittings for complete formwork and scaffolding erection.',
    overview: 'A comprehensive range of steel scaffolding couplers, formwork tie systems, joint pins, and site hardware to keep shuttering and scaffolding assemblies tightly secured.',
    details: 'Elegant Scaffoldings supplies essential scaffolding and shuttering accessories—including double couplers, swivel couplers, sleeve couplers, putlog clamps, beam clamps, tie rods, joint pins, and shuttering clamps—for contractors and rental fleets across India.',
    specs: [
      ['Accessory Categories', 'Double/Swivel/Sleeve Couplers, Clamps, Tie Rods, Pins & Nuts'],
      ['Compatible Pipe / Rod Sizes', 'Specifications available on enquiry'],
      ['Material & Finish', 'Specifications available on enquiry'],
      ['Custom Hardware Fabrication', 'Available based on sample or drawing'],
    ],
    apps: [
      'Tube-to-tube bracing connections using fixed and swivel couplers',
      'Wall and column shuttering tie-rod clamping assemblies',
      'Vertical standard coupling and fleet spare replenishment',
    ],
    features: [
      'Single-source procurement alongside plates, props, and Cuplock',
      'Consistent threading and clamp fitment across batches',
      'Flexible order quantities for replacement spares or full kits',
    ],
    faqs: [
      ['Which Scaffolding Accessories can be bundled with a main order?', 'You can bundle couplers, clamps, tie rods, wing nuts, joint pins, and fasteners directly with Shuttering Plates, Adjustable Steel Props, or Cuplock orders.'],
      ['Can you fabricate custom clamping hardware from our drawing or sample?', 'Yes, custom manufacturing enquiries are welcomed. Share your drawing or sample details via Call or WhatsApp.'],
    ],
    related: ['column-shuttering-farma', 'shuttering-plates', 'cuplock-vertical'],
  },
];

const blogArticles = [
  {
    slug: 'shuttering-materials-and-their-applications',
    title: 'Shuttering Materials and Their Applications in Modern Construction',
    metaTitle: 'Shuttering Materials & Applications | Elegant Scaffoldings Blog',
    metaDescription: 'Compare common shuttering materials used in Indian construction, including mild steel shuttering plates, timber, and structural framing supports.',
    category: 'Formwork Basics',
    publishedDate: 'March 18, 2026',
    publishedIso: '2026-03-18',
    readTime: '5 min read',
    excerpt: 'Understanding how mild steel shuttering plates and supporting framing components perform across slab, beam, and column concreting.',
    image: 'assets/images/product_shuttering_plates_1796264698249.jpg',
    imageAlt: 'Mild steel shuttering plates stacked neatly for concrete casting applications',
    sections: [
      ['Role of Shuttering in Concrete Construction', [
        'Shuttering—also referred to as formwork—provides the temporary mould that holds freshly poured concrete in shape until it develops enough strength to support itself. Because concrete exerts substantial lateral and vertical pressure during placement and vibration, the choice of shuttering material directly affects surface finish, dimensional accuracy, and site turnaround.',
        'Across residential buildings, commercial developments, and civil infrastructure projects in India, contractors evaluate shuttering options based on repetition cycles, ease of handling, repairability, and compatibility with standard shoring props.',
      ]],
      ['Why Mild Steel (MS) Shuttering Plates Remain Widely Used', [
        'Mild steel shuttering plates are a preferred choice on Indian construction sites because they combine rigid edge framing with dependable reusability across multiple concrete pours. Unlike temporary timber planks that warp after limited exposure to moisture, steel panels retain flat geometry when cleaned, oiled, and stacked properly after stripping.',
        'They also integrate directly with adjustable telescopic prop jacks and MS channels, allowing site teams to assemble slab decks quickly using familiar field practices.',
      ]],
      ['Selecting Supporting Framing & Accessories', [
        'A shuttering system is only as reliable as the framework beneath it. Primary and secondary MS channels distribute slab loads evenly onto prop jacks or Cuplock U-jacks, while tie rods, wing nuts, and shuttering clamps keep wall and column boxes aligned under concrete pressure.',
        'When planning procurement, contractors should match plate sizes to typical room or bay dimensions so cutting and infill work on site is kept to a minimum.',
      ]],
    ],
    relatedProducts: ['shuttering-plates', 'shuttering-channel', 'adjustable-steel-prop'],
    relatedArticles: ['how-to-choose-shuttering-plates', 'adjustable-prop-jack-applications'],
  },
  {
    slug: 'types-of-scaffolding-used-in-construction',
    title: 'Types of Scaffolding Used in Construction Across India',
    metaTitle: 'Types of Scaffolding Used in Construction | Elegant Scaffoldings',
    metaDescription: 'An overview of common scaffolding systems used across building and infrastructure projects in India, from Cuplock staging to tubular access frames.',
    category: 'Scaffolding Systems',
    publishedDate: 'March 25, 2026',
    publishedIso: '2026-03-25',
    readTime: '5 min read',
    excerpt: 'A practical guide to how modular Cuplock grids, tube-and-coupler assemblies, and steel walkway systems serve distinct site requirements.',
    image: 'assets/images/hero_scaffolding_structure_1796264699377.jpg',
    imageAlt: 'Multi-level steel scaffolding and formwork structure on a commercial construction project',
    sections: [
      ['Matching the Scaffolding System to Site Geometry', [
        'Construction projects rarely have uniform height or access requirements. A residential floor slab, an industrial warehouse facade, and an elevated highway pier each impose different loading, clearance, and access demands on scaffolding equipment.',
        'Selecting the right scaffolding configuration early helps site engineers reduce erection time, maintain safe working platforms, and simplify inventory movement between stages.',
      ]],
      ['Cuplock Modular Scaffolding', [
        'Cuplock scaffolding is one of the most widely adopted systems for both slab falsework and multi-level access staging. Its defining feature is the cup-node joint welded along vertical standards, allowing up to four horizontal ledgers to lock into place simultaneously without loose nuts or bolts.',
        'Because ledgers and standards come in standardized bay lengths, Cuplock grids offer rapid assembly and predictable alignment across large floor plates.',
      ]],
      ['Tube-and-Coupler & Access Platforms', [
        'For irregular facades, tight shafts, or specialized bracing angles, tube-and-coupler assemblies using fixed and swivel couplers provide geometric flexibility. Paired with Walkway Planks (Chali), base jacks, and joint pins, these components create adaptable access platforms for masonry, MEP installation, and finishing trades.',
      ]],
    ],
    relatedProducts: ['cuplock-vertical', 'walkway-plank-chali', 'scaffolding-accessories'],
    relatedArticles: ['cuplock-scaffolding-guide', 'scaffolding-safety-and-maintenance'],
  },
  {
    slug: 'cuplock-scaffolding-guide',
    title: 'Cuplock Scaffolding Guide: Core Components and Site Assembly',
    metaTitle: 'Cuplock Scaffolding Guide | Components & Assembly Overview',
    metaDescription: 'Learn how Cuplock standards, ledgers, U jacks, base jacks, and joint pins work together in modular scaffolding staging and shoring.',
    category: 'Technical Guides',
    publishedDate: 'April 02, 2026',
    publishedIso: '2026-04-02',
    readTime: '6 min read',
    excerpt: 'Breaking down the five essential components of a Cuplock scaffolding bay and practical tips for site layout planning.',
    image: 'assets/images/product_cuplock_scaffolding_1796264699898.jpg',
    imageAlt: 'Cuplock scaffolding standard and ledger locked at the cup node joint',
    sections: [
      ['How the Cup-Node Mechanism Works', [
        'The Cuplock system replaces multiple loose fasteners with a rugged two-part cup joint on vertical standards. A fixed bottom cup supports the forged blade ends of horizontal ledgers, while a sliding top cup drops over the blades and rotates into a locking recess.',
        'A single firm tap secures the top cup, creating a rigid four-way connection that keeps bays square and speeds up both erection and dismantling.',
      ]],
      ['Essential Components in Every Cuplock Grid', [
        'A standard Cuplock assembly relies on MS Cuplock Standard Verticals, Cuplock Horizontal Ledgers, Scaffolding Base Jacks at ground level, Scaffolding U Jacks at the top to cradle primary runners, and joint pins when vertical tiers are stacked.',
        'For working platforms, steel Walkway Planks (Chali) rest across the ledgers so workers have a non-slip, durable steel deck rather than loose timber boards.',
      ]],
      ['Planning Bay Spacing Before Ordering', [
        'Before finalizing your Cuplock bill of materials, confirm slab thickness, clear ceiling height, and beam grid spacing with your site engineer. Where non-standard bays occur, custom ledger or standard lengths can be discussed with our manufacturing team.',
      ]],
    ],
    relatedProducts: ['cuplock-vertical', 'cuplock-horizontal-ledger', 'scaffolding-base-jack'],
    relatedArticles: ['types-of-scaffolding-used-in-construction', 'shuttering-and-scaffolding-procurement-guide'],
  },
  {
    slug: 'adjustable-prop-jack-applications',
    title: 'Adjustable Prop Jack Applications for Slab and Beam Shoring',
    metaTitle: 'Adjustable Prop Jack Applications | Elegant Scaffoldings',
    metaDescription: 'Explore where telescopic adjustable steel props are used in concrete slab casting, beam support, and temporary structural propping.',
    category: 'Formwork Basics',
    publishedDate: 'April 10, 2026',
    publishedIso: '2026-04-10',
    readTime: '4 min read',
    excerpt: 'Why telescopic steel props remain indispensable for quick height adjustment beneath slab shuttering and beam soffits.',
    image: 'assets/images/product_prop_jacks_1796264699681.jpg',
    imageAlt: 'Telescopic steel adjustable prop jacks and U-head jacks on studio floor',
    sections: [
      ['Telescopic Height Flexibility on Site', [
        'Adjustable Steel Props bridge varying floor-to-floor heights without requiring custom-cut timber posts. By engaging the locking pin in the inner tube and turning the threaded collar nut, site crews can level shuttering plates and runners smoothly.',
        'This fine-tuning capability is particularly valuable when stripping formwork gradually or leveling across uneven sub-slab floors.',
      ]],
      ['Common Site Applications', [
        'Props are extensively used beneath Shuttering Plates for residential and commercial slabs, along beam soffits using Shuttering Channels, and as raking or temporary re-shoring supports after initial formwork removal.',
        'Pairing props with properly sized sole plates and stable base footing helps ensure vertical alignment throughout concrete placement.',
      ]],
    ],
    relatedProducts: ['adjustable-steel-prop', 'scaffolding-u-jack', 'scaffolding-base-jack'],
    relatedArticles: ['shuttering-materials-and-their-applications', 'scaffolding-safety-and-maintenance'],
  },
  {
    slug: 'how-to-choose-shuttering-plates',
    title: 'How to Choose Shuttering Plates for Your Construction Project',
    metaTitle: 'How to Choose Shuttering Plates | Procurement Checklist',
    metaDescription: 'Practical checklist for contractors and builders selecting shuttering plates, column farma, frame rigidity, sizing, and compatible accessories.',
    category: 'Procurement Guide',
    publishedDate: 'April 19, 2026',
    publishedIso: '2026-04-19',
    readTime: '5 min read',
    excerpt: 'Key factors builders, contractors, and rental yards check before placing an order for mild steel shuttering plates.',
    image: 'assets/images/blog_construction_formwork_1796264701941.jpg',
    imageAlt: 'Infrastructure slab formwork deck supported by steel shoring props and scaffolding',
    sections: [
      ['Evaluate Panel Dimensions Against Structural Layout', [
        'Standardized Shuttering Plate sizes speed up repetitive slab layouts, while custom sizes reduce awkward gaps near columns and shear walls. Reviewing your structural drawings prior to ordering allows a balanced mix of standard plates, Shuttering Channels, and Column Shuttering (Column Farma).',
      ]],
      ['Inspect Frame Stiffening and Weld Consistency', [
        'During concrete pouring and vibration, panel flatness depends on the perimeter angle frame and internal stiffener ribs. Clean, continuous welds and properly punched tie/pin slots make plate alignment faster on site and extend service life across projects.',
      ]],
      ['Check Compatibility With Existing Site Inventory', [
        'If you are expanding an existing rental fleet or matching plates already on site, verify edge thickness and hole spacing so new batches lock cleanly alongside existing panels. Our team supports custom manufacturing when matching specific site formats.',
      ]],
    ],
    relatedProducts: ['shuttering-plates', 'column-shuttering-farma', 'shuttering-channel'],
    relatedArticles: ['shuttering-materials-and-their-applications', 'shuttering-and-scaffolding-procurement-guide'],
  },
  {
    slug: 'scaffolding-safety-and-maintenance',
    title: 'Scaffolding Safety and Routine Maintenance Practices on Site',
    metaTitle: 'Scaffolding Safety & Maintenance Practices | Elegant Scaffoldings',
    metaDescription: 'Practical site inspection, storage, cleaning, and hardware check habits that keep steel scaffolding and shuttering equipment dependable.',
    category: 'Site Operations',
    publishedDate: 'April 28, 2026',
    publishedIso: '2026-04-28',
    readTime: '5 min read',
    excerpt: 'Routine inspection, concrete residue cleaning, and proper stacking habits help extend equipment longevity and support safer work platforms.',
    image: 'assets/images/facility_dispatch_yard_1796295272317.jpg',
    imageAlt: 'Stacked steel shuttering plates, props, and scaffolding components inspected for site readiness',
    sections: [
      ['Pre-Erection Visual Inspection', [
        'Before assembling any scaffolding bay or shoring prop, site teams should visually inspect tubes, cup joints, welds, threads, and locking pins. Bent standards, seized collar nuts, or cracked welds should be set aside for qualified repair or replacement rather than put into service.',
        'Always follow the project structural engineer’s shoring layout and applicable local site safety protocols during erection and loading.',
      ]],
      ['Post-Stripping Cleaning & Thread Care', [
        'Hardened concrete mortar on shuttering plate edges, Cuplock cups, and jack threads accelerates wear and slows down the next assembly cycle. Scraping residue promptly after stripping and applying light protective oil to threaded stems keeps prop collars, base jacks, and U jacks turning smoothly.',
      ]],
      ['Organized Stacking and Storage', [
        'Store shuttering plates flat on level sleepers off wet soil, bundle ledgers and standards neatly by length, and keep small accessories such as joint pins, couplers, and wing nuts in labeled bins to prevent site loss and corrosion.',
      ]],
    ],
    relatedProducts: ['scaffolding-accessories', 'scaffolding-base-jack', 'walkway-plank-chali'],
    relatedArticles: ['types-of-scaffolding-used-in-construction', 'adjustable-prop-jack-applications'],
  },
  {
    slug: 'manufacturing-of-scaffolding-products',
    title: 'Inside the Manufacturing of Steel Scaffolding and Formwork Products',
    metaTitle: 'Manufacturing of Scaffolding Products | Elegant Scaffoldings',
    metaDescription: 'Overview of key fabrication stages in steel shuttering and scaffolding manufacturing, from raw steel forming to finishing and inspection.',
    category: 'Manufacturing',
    publishedDate: 'May 06, 2026',
    publishedIso: '2026-05-06',
    readTime: '4 min read',
    excerpt: 'How controlled cutting, forming, welding, and protective finishing contribute to consistent steel scaffolding components.',
    image: 'assets/images/facility_welding_line_1796295271615.jpg',
    imageAlt: 'Welding and fabrication line for steel scaffolding components',
    sections: [
      ['Precision Cutting and Dimensional Preparation', [
        'Dependable site assembly begins on the shop floor. Steel sheets, angle sections, and structural tubes must be cut square and accurately to length so standards align plumb, ledgers lock cleanly into bays, and shuttering plates butt tightly together without wide mortar gaps.',
      ]],
      ['Welding Integrity and Thread Forming', [
        'High-stress interfaces—such as cup attachments on vertical standards, blade ends on ledgers, stiffener ribs on shuttering plates, and saddle welds on U jacks—require consistent weld penetration and fixture alignment.',
        'Similarly, threaded stems on prop jacks, base jacks, and U jacks are machined or rolled for smooth collar engagement under field conditions.',
      ]],
      ['Surface Finishing and Dispatch Readiness', [
        'Before dispatch from our Gurgaon facility, finished components undergo visual and dimensional checks and receive protective paint or surface treatments specified by the customer, helping resist transit and site moisture.',
      ]],
    ],
    relatedProducts: ['shuttering-plates', 'cuplock-vertical', 'scaffolding-u-jack'],
    relatedArticles: ['shuttering-and-scaffolding-procurement-guide', 'how-to-choose-shuttering-plates'],
  },
  {
    slug: 'shuttering-and-scaffolding-procurement-guide',
    title: 'Shuttering and Scaffolding Procurement Guide for Builders and EPC Teams',
    metaTitle: 'Shuttering & Scaffolding Procurement Guide | India B2B Buying',
    metaDescription: 'How builders, contractors, and dealers in India can plan bill-of-quantities, custom sizing, and direct-from-manufacturer supply.',
    category: 'Procurement Guide',
    publishedDate: 'May 14, 2026',
    publishedIso: '2026-05-14',
    readTime: '5 min read',
    excerpt: 'A structured approach to preparing requirements, evaluating custom manufacturing options, and coordinating all-India factory dispatch.',
    image: 'assets/images/facility_manufacturing_bay_1796295271909.jpg',
    imageAlt: 'Manufacturing bay with stacked shuttering plates and tubular scaffolding bundles',
    sections: [
      ['Start With a Clear Bill of Materials', [
        'Whether procuring for an active residential tower or replenishing a rental yard, sharing a clear list of required products, bay dimensions, and target delivery dates helps manufacturers quote accurately and schedule production smoothly.',
        'At Elegant Scaffoldings, there is no minimum order requirement—subject to product availability and order confirmation—making it practical to place both trial orders and large project schedules.',
      ]],
      ['Factor in Custom Requirements Early', [
        'Non-standard slab spans, special beam widths, or unique plate dimensions should be flagged early during quotation. Custom manufacturing allows contractors to receive components ready for immediate site installation without expensive on-site modifications.',
      ]],
      ['Coordinating Dispatch Across India', [
        'From our manufacturing base in Gurgaon, Haryana, we coordinate orders for construction firms, dealers, and contractors across India. Grouping complementary items—such as plates, prop jacks, channels, and accessories—in a single dispatch streamlines site unloading and inventory control.',
      ]],
    ],
    relatedProducts: ['shuttering-plates', 'adjustable-steel-prop', 'cuplock-vertical'],
    relatedArticles: ['how-to-choose-shuttering-plates', 'manufacturing-of-scaffolding-products'],
  },
];

function brandSvg(inverted = false) {
  const bg = inverted ? '#FFFFFF' : '#0B1F3A';
  const fg = inverted ? '#0B1F3A' : '#FFFFFF';
  return `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" class="brand-mark" aria-hidden="true">
    <rect width="40" height="40" rx="4" fill="${bg}"/>
    <path d="M13.5 12H26.5M13.5 20H24M13.5 28H26.5M13.5 12V28" stroke="${fg}" stroke-width="2.4" stroke-linecap="square"/>
  </svg>`;
}

function schematicSvg(type, label) {
  let inner = '';
  if (type === 'shuttering-plate') {
    inner = `<g stroke="#0B1F3A" stroke-width="2"><rect x="48" y="34" width="224" height="148" fill="#FFFFFF"/><rect x="56" y="42" width="208" height="132" stroke="#475569" stroke-width="1.5"/><line x1="160" y1="42" x2="160" y2="174" stroke="#64748B" stroke-width="1.5"/><line x1="56" y1="108" x2="264" y2="108" stroke="#64748B" stroke-width="1.5"/><circle cx="64" cy="50" r="2.5" fill="#0B1F3A"/><circle cx="256" cy="50" r="2.5" fill="#0B1F3A"/><circle cx="64" cy="166" r="2.5" fill="#0B1F3A"/><circle cx="256" cy="166" r="2.5" fill="#0B1F3A"/></g>`;
  } else if (type === 'prop-jack') {
    inner = `<g stroke="#0B1F3A" stroke-width="2"><rect x="122" y="24" width="76" height="7" fill="#FFFFFF"/><rect x="150" y="31" width="20" height="78" fill="#E2E8F0"/><circle cx="160" cy="48" r="2" fill="#0B1F3A"/><circle cx="160" cy="64" r="2" fill="#0B1F3A"/><circle cx="160" cy="80" r="2" fill="#0B1F3A"/><rect x="138" y="102" width="44" height="16" fill="#0B1F3A"/><path d="M182 110 H202 V126" stroke="#0B1F3A" stroke-width="2.5" stroke-linecap="round"/><line x1="136" y1="96" x2="184" y2="96" stroke="#334155" stroke-width="2"/><rect x="145" y="118" width="30" height="72" fill="#FFFFFF"/><rect x="122" y="190" width="76" height="8" fill="#FFFFFF"/></g>`;
  } else if (type === 'cuplock') {
    inner = `<g stroke="#0B1F3A" stroke-width="2"><rect x="92" y="24" width="18" height="172" fill="#FFFFFF"/><path d="M84 72 H118 L113 84 H89 Z" fill="#0B1F3A"/><path d="M84 96 H118 L113 86 H89 Z" fill="#CBD5E1"/><path d="M84 146 H118 L113 158 H89 Z" fill="#0B1F3A"/><path d="M84 170 H118 L113 160 H89 Z" fill="#CBD5E1"/><rect x="115" y="79" width="150" height="14" fill="#FFFFFF"/><rect x="115" y="153" width="150" height="14" fill="#FFFFFF"/><rect x="115" y="76" width="14" height="20" fill="#334155"/><rect x="115" y="150" width="14" height="20" fill="#334155"/></g>`;
  } else if (type === 'standard') {
    inner = `<g stroke="#0B1F3A" stroke-width="2"><rect x="150" y="20" width="20" height="178" fill="#FFFFFF"/><rect x="153" y="10" width="14" height="10" fill="#CBD5E1"/>${[50, 95, 140, 180].map((y) => `<path d="M140 ${y} H180 L175 ${y + 10} H145 Z" fill="#0B1F3A"/><path d="M140 ${y + 20} H180 L175 ${y + 11} H145 Z" fill="#CBD5E1"/>`).join('')}</g>`;
  } else if (type === 'ledger') {
    inner = `<g stroke="#0B1F3A" stroke-width="2"><rect x="52" y="100" width="216" height="18" fill="#FFFFFF"/><path d="M32 95 H52 V123 H32 L26 116 V102 Z" fill="#0B1F3A"/><path d="M268 95 H288 L294 102 V116 L288 123 H268 Z" fill="#0B1F3A"/><line x1="32" y1="148" x2="288" y2="148" stroke="#64748B" stroke-width="1.25" stroke-dasharray="4 3"/></g>`;
  } else if (type === 'u-jack') {
    inner = `<g stroke="#0B1F3A" stroke-width="2"><path d="M114 34 V82 H206 V34 H194 V70 H126 V34 Z" fill="#FFFFFF"/><rect x="148" y="82" width="24" height="114" fill="#E2E8F0"/><rect x="132" y="128" width="56" height="16" fill="#0B1F3A"/><circle cx="126" cy="136" r="6" fill="#FFFFFF"/><circle cx="194" cy="136" r="6" fill="#FFFFFF"/></g>`;
  } else if (type === 'base-jack') {
    inner = `<g stroke="#0B1F3A" stroke-width="2"><rect x="148" y="34" width="24" height="148" fill="#E2E8F0"/><rect x="132" y="116" width="56" height="16" fill="#0B1F3A"/><circle cx="126" cy="124" r="6" fill="#FFFFFF"/><circle cx="194" cy="124" r="6" fill="#FFFFFF"/><rect x="98" y="182" width="124" height="12" fill="#FFFFFF"/><circle cx="112" cy="188" r="2.5" fill="#0B1F3A"/><circle cx="208" cy="188" r="2.5" fill="#0B1F3A"/></g>`;
  } else if (type === 'ms-channel') {
    inner = `<g stroke="#0B1F3A" stroke-width="2"><path d="M46 140 L108 60 H264 L202 140 Z" fill="#FFFFFF"/><path d="M46 140 V168 H74 V152 H184 V168 H202 V140" fill="#CBD5E1"/><path d="M202 140 L264 60 V88 L202 168 Z" fill="#94A3B8"/></g>`;
  } else if (type === 'column-farma') {
    inner = `<g stroke="#0B1F3A" stroke-width="2"><rect x="108" y="24" width="60" height="172" fill="#FFFFFF"/><path d="M168 24 L212 40 V212 L168 196 Z" fill="#E2E8F0"/><line x1="108" y1="80" x2="168" y2="80" stroke="#475569" stroke-width="1.5"/><line x1="108" y1="140" x2="168" y2="140" stroke="#475569" stroke-width="1.5"/><line x1="168" y1="80" x2="212" y2="96" stroke="#475569" stroke-width="1.5"/><line x1="168" y1="140" x2="212" y2="156" stroke="#475569" stroke-width="1.5"/></g>`;
  } else if (type === 'ms-challi') {
    inner = `<g stroke="#0B1F3A" stroke-width="2"><rect x="42" y="72" width="236" height="72" fill="#FFFFFF"/><rect x="42" y="144" width="236" height="14" fill="#CBD5E1"/>${[64, 92, 120, 148, 176, 204, 232, 256].map((x) => `<circle cx="${x}" cy="92" r="3" fill="#334155" stroke="none"/><circle cx="${x}" cy="108" r="3" fill="#334155" stroke="none"/><circle cx="${x}" cy="124" r="3" fill="#334155" stroke="none"/>`).join('')}</g>`;
  } else if (type === 'joint-pin') {
    inner = `<g stroke="#0B1F3A" stroke-width="2"><rect x="148" y="64" width="24" height="92" fill="#0B1F3A"/><rect x="86" y="78" width="62" height="64" fill="#FFFFFF"/><rect x="172" y="78" width="62" height="64" fill="#FFFFFF"/><circle cx="114" cy="110" r="6" fill="#CBD5E1"/><circle cx="206" cy="110" r="6" fill="#CBD5E1"/></g>`;
  } else {
    inner = `<g stroke="#0B1F3A" stroke-width="2"><circle cx="102" cy="94" r="28" fill="#FFFFFF"/><circle cx="102" cy="94" r="14" fill="#E2E8F0"/><circle cx="102" cy="142" r="24" fill="#FFFFFF"/><circle cx="102" cy="142" r="11" fill="#E2E8F0"/><rect x="172" y="106" width="106" height="10" fill="#CBD5E1"/><path d="M210 86 L222 98 V124 L210 136 L198 124 V98 Z" fill="#0B1F3A"/><rect x="242" y="96" width="12" height="30" fill="#FFFFFF"/></g>`;
  }

  return `<div class="blueprint-box" role="img" aria-label="${label} engineering elevation schematic">
    <svg viewBox="0 0 320 220" fill="none" xmlns="http://www.w3.org/2000/svg">${inner}</svg>
    <div class="blueprint-caption">Engineering Elevation · Specs on Enquiry</div>
  </div>`;
}

function facilityCard(imagePath, title, desc, showDesc = true) {
  return `<figure class="card" style="margin:0;">
    <div class="card-media">
      <img src="${imagePath}" alt="${title}" loading="lazy" />
    </div>
    <figcaption style="padding:1rem;">
      <div style="font-size:${showDesc ? '0.9375rem' : '0.875rem'};font-weight:${showDesc ? '700' : '600'};color:#0b1f3a;">${title}</div>
      ${showDesc ? `<p style="margin-top:0.25rem;font-size:0.8125rem;color:#475569;">${desc}</p>` : ''}
    </figcaption>
  </figure>`;
}

function productCardHtml(p, prefix, filterAttrs = false) {
  const visual = p.image
    ? `<img src="${prefix}${p.image}" alt="${p.imageAlt}" loading="lazy" />`
    : schematicSvg(p.schematic, p.name);
  const attrs = filterAttrs
    ? ` data-product-card data-category="${p.category}" data-search="${p.name} ${p.category} ${p.short}"`
    : '';
  const waCardUrl = `${company.whatsappHref}?text=${encodeURIComponent(`Hello Elegant Scaffoldings, I would like details for ${p.name}.`)}`;
  return `<article class="card card-interactive"${attrs}>
    <a href="${prefix}products/${p.slug}.html" class="card-media card-media-product" aria-label="View details for ${p.name}">${visual}</a>
    <div class="card-body">
      <p class="card-meta">${p.category}</p>
      <h3 class="card-title"><a href="${prefix}products/${p.slug}.html">${p.name}</a></h3>
      <p class="card-text">${p.short}</p>
      <div class="card-footer">
        <a href="${prefix}products/${p.slug}.html" class="text-link">View Details &rarr;</a>
        <a href="${waCardUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">WhatsApp</a>
      </div>
    </div>
  </article>`;
}

function catalogueSectionHtml(prefix, compact = false) {
  const waCatalogueUrl = `${company.whatsappHref}?text=${encodeURIComponent('Hello Elegant Scaffoldings, please share product details and pricing.')}`;
  return `<section class="bg-navy ${compact ? 'section-sm' : 'section'}" aria-labelledby="catalogue-heading">
    <div class="container">
      <div class="grid-split-12" style="align-items:center;">
        <div class="col-span-8">
          <p class="kicker kicker-light">Product Documentation · 2026 Corporate Product Overview</p>
          <h2 id="catalogue-heading" class="section-title section-title-white text-balance">Download the ${company.name} Product Catalogue</h2>
          <p style="margin-top:0.75rem;color:#cbd5e1;max-width:42rem;">Access our complete ${products.length}-product overview covering Shuttering Plates, Shuttering Channel, Column Shuttering (Column Farma), Cuplock verticals &amp; ledgers, Adjustable Steel Props, jacks, walkway planks, and accessories.</p>
        </div>
        <div class="col-span-4" style="display:flex;flex-direction:column;gap:0.75rem;">
          <a href="${prefix}${company.catalogueFile}" download="${company.catalogueFile}" class="btn btn-white btn-lg">Download Catalogue (PDF)</a>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.75rem;">
            <a href="${company.phoneHref}" class="btn btn-outline-dark">Call Now</a>
            <a href="${waCatalogueUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-dark">WhatsApp</a>
          </div>
        </div>
      </div>
    </div>
  </section>`;
}

function pageShell({
  prefix,
  activeNav,
  canonicalPath = '',
  ogImage = 'assets/images/hero_scaffolding_structure_1796264699377.jpg',
  title,
  description,
  ogType = 'website',
  jsonLd = null,
  content,
}) {
  const canonicalUrl = canonicalPath ? `${company.siteUrl}/${canonicalPath}` : `${company.siteUrl}/`;
  const ogImageUrl = `${company.siteUrl}/${ogImage}`;
  const navItems = [
    { key: 'home', label: 'Home', href: `${prefix}index.html` },
    { key: 'about', label: 'About Us', href: `${prefix}about-us.html` },
    { key: 'products', label: 'Products', href: `${prefix}products.html` },
    { key: 'blog', label: 'Blog', href: `${prefix}blog.html` },
    { key: 'contact', label: 'Contact Us', href: `${prefix}contact-us.html` },
  ];

  const navLinksHtml = navItems
    .map((n) => `<a href="${n.href}" class="${n.key === activeNav ? 'active' : ''}">${n.label}</a>`)
    .join('\n          ');

  const ldScript = jsonLd
    ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd])
        .map((obj) => `<script type="application/ld+json">${JSON.stringify(obj)}</script>`)
        .join('\n    ')
    : '';

  const waDefault = `${company.whatsappHref}?text=${encodeURIComponent('Hello Elegant Scaffoldings, I would like to enquire about your shuttering and scaffolding products.')}`;

  return `<!doctype html>
<html lang="en">
  <head>
    <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-NZ7FXFB9"></script>
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
    </script>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${title}</title>
    <meta name="description" content="${description}" />
    <link rel="canonical" href="${canonicalUrl}" />
    <meta property="og:type" content="${ogType}" />
    <meta property="og:site_name" content="${company.name}" />
    <meta property="og:url" content="${canonicalUrl}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:image" content="${ogImageUrl}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />
    <meta name="twitter:image" content="${ogImageUrl}" />
    <link rel="icon" type="image/svg+xml" href="${prefix}assets/favicon.svg" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@500;600;700;800&family=Public+Sans:wght@400;500;600&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="${prefix}css/styles.css" />
    ${ldScript}
  </head>
  <body>
    <header class="site-header">
      <div class="container header-inner">
        <a href="${prefix}index.html" class="brand-link">
          ${brandSvg(false)}
          <span class="brand-name">${company.name}</span>
        </a>
        <nav class="desktop-nav" aria-label="Primary Navigation">
          ${navLinksHtml}
        </nav>
        <div class="header-actions">
          <a href="${company.phoneHref}" class="header-call-btn" aria-label="Call ${company.name} on ${company.phoneDisplay}" title="Call ${company.phoneDisplay}">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
          </a>
          <button type="button" id="mobile-menu-toggle" class="menu-toggle" aria-expanded="false" aria-label="Toggle navigation menu">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
          </button>
        </div>
      </div>
      <div id="mobile-drawer" class="mobile-drawer">
        <nav class="mobile-nav-links" aria-label="Mobile Navigation">
          ${navLinksHtml}
        </nav>
        <div class="mobile-drawer-actions">
          <div class="mobile-drawer-row">
            <a href="${company.phoneHref}" class="btn btn-primary">Call Now</a>
            <a href="${waDefault}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">WhatsApp</a>
          </div>
        </div>
      </div>
    </header>

    <main>
${content}
    </main>

    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div>
            <a href="${prefix}index.html" class="brand-link">
              ${brandSvg(true)}
              <span class="brand-name" style="color:#ffffff;">${company.name}</span>
            </a>
            <p style="margin-top:1rem;font-size:0.875rem;font-weight:600;color:#ffffff;">${company.positioning}</p>
            <p style="margin-top:0.625rem;font-size:0.875rem;color:#94a3b8;max-width:22rem;">
              Manufacturer and supplier of shuttering and scaffolding systems in ${company.locationShort}. Serving builders, EPC teams, rental companies, and dealers across ${company.market}.
            </p>
            <p style="margin-top:1rem;font-size:0.75rem;color:#94a3b8;">Established ${company.establishedYear} · Own Manufacturing Facility</p>
          </div>
          <div>
            <h3 class="footer-heading">Navigation</h3>
            <ul class="footer-links">
              <li><a href="${prefix}index.html">Home</a></li>
              <li><a href="${prefix}about-us.html">About Us</a></li>
              <li><a href="${prefix}products.html">Products</a></li>
              <li><a href="${prefix}blog.html">Blog</a></li>
              <li><a href="${prefix}contact-us.html">Contact Us</a></li>
              <li><a href="${prefix}${company.catalogueFile}" download="${company.catalogueFile}">Download Catalogue</a></li>
            </ul>
          </div>
          <div>
            <h3 class="footer-heading">Key Products</h3>
            <ul class="footer-links">
              ${products.slice(0, 7).map((p) => `<li><a href="${prefix}products/${p.slug}.html">${p.name}</a></li>`).join('\n              ')}
              <li><a href="${prefix}products.html" style="color:#ffffff;font-weight:600;text-decoration:underline;text-underline-offset:4px;">View All ${products.length} Products</a></li>
            </ul>
          </div>
          <div>
            <h3 class="footer-heading">Enquiries &amp; Office</h3>
            <div style="display:flex;flex-direction:column;gap:0.625rem;font-size:0.875rem;">
              <p>${company.locationShort}</p>
              <a href="${company.phoneHref}" class="tabular-nums" style="color:#ffffff;font-weight:600;">${company.phoneDisplay}</a>
              <a href="${waDefault}" target="_blank" rel="noopener noreferrer" style="color:#e2e8f0;text-decoration:underline;text-underline-offset:4px;">WhatsApp Sales Team</a>
              <a href="${company.emailHref}" style="font-size:0.75rem;color:#cbd5e1;word-break:break-all;">${company.email}</a>
            </div>
          </div>
        </div>
        <div class="footer-bottom">
          <p>&copy; ${company.establishedYear} ${company.name}. All rights reserved.</p>
          <p>${company.minOrderPolicy}</p>
        </div>
      </div>
    </footer>

    <script src="${prefix}js/main.js"></script>
  </body>
</html>
`;
}

// 1. HOME PAGE (index.html)
const featuredProducts = products.filter((p) => p.featured);
const latestArticles = blogArticles.slice(0, 3);
const homeContent = `
      <section class="hero">
        <div class="container hero-grid">
          <div style="display:flex;flex-direction:column;justify-content:center;">
            <p class="kicker kicker-light">${company.locationShort} · All-India Supply</p>
            <h1 class="hero-headline text-balance">ENGINEERING STRENGTH. BUILDING INDIA.</h1>
            <p class="hero-subtitle">Manufacturing reliable shuttering and scaffolding solutions for India's growing construction and infrastructure industry.</p>
            <div class="hero-cta-row">
              <a href="./products.html" class="btn btn-white btn-lg">Explore Products &rarr;</a>
              <a href="${company.whatsappHref}?text=${encodeURIComponent('Hello Elegant Scaffoldings, I would like to connect regarding your shuttering and scaffolding products.')}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-dark btn-lg">WhatsApp Us</a>
              <a href="${company.phoneHref}" class="btn btn-outline-dark btn-lg tabular-nums">Call ${company.phoneDisplay}</a>
            </div>
            <div class="hero-facts">
              <div><p class="hero-fact-label">Manufacturing</p><p class="hero-fact-value">Own Facility, Gurgaon</p></div>
              <div><p class="hero-fact-label">Custom Orders</p><p class="hero-fact-value">Fabricated to Spec</p></div>
              <div><p class="hero-fact-label">Minimum Order</p><p class="hero-fact-value">No Fixed MOQ*</p></div>
            </div>
          </div>
          <div class="hero-media">
            <img src="./assets/images/hero_scaffolding_structure_1796264699377.jpg" alt="Representative commercial concrete building construction site utilizing steel scaffolding and formwork systems" />
            <div class="hero-media-caption">Representative construction application — structural formwork &amp; modular scaffolding.</div>
          </div>
        </div>
      </section>

      <section class="section bg-white border-b">
        <div class="container grid-split-12">
          <div class="col-span-5">
            <p class="kicker">About ${company.name}</p>
            <h2 class="section-title text-balance">${company.positioning}</h2>
          </div>
          <div class="col-span-7" style="display:flex;flex-direction:column;gap:1rem;color:#475569;">
            <p>Established in ${company.establishedYear} in ${company.locationShort}, <strong style="color:#0f172a;">${company.name}</strong> is a dedicated manufacturer and supplier of steel shuttering and scaffolding products serving construction projects across ${company.market}.</p>
            <p>Operating from our own manufacturing facility, we focus on dependable steel fabrication—supplying shuttering plates, shuttering channels, column farma, Cuplock verticals &amp; ledgers, adjustable steel props, jacks, walkway planks, and accessories directly to contractors, builders, rental fleets, and trade partners.</p>
            <div style="padding-top:0.75rem;display:flex;flex-wrap:wrap;gap:1.5rem;">
              <a href="./about-us.html" class="text-link">Read Our Company Profile &rarr;</a>
              <a href="${company.phoneHref}" class="text-link tabular-nums">Talk to Our Team: ${company.phoneDisplay}</a>
            </div>
          </div>
        </div>
      </section>

      <section class="section bg-light border-b">
        <div class="container">
          <div class="section-header-row">
            <div>
              <p class="kicker">Core Product Range</p>
              <h2 class="section-title">Featured Shuttering &amp; Scaffolding Products</h2>
            </div>
            <a href="./products.html" class="text-link">Explore All ${products.length} Products &rarr;</a>
          </div>
          <div class="grid-4">
            ${featuredProducts.map((p) => productCardHtml(p, './')).join('\n            ')}
          </div>
        </div>
      </section>

      <section class="section bg-white border-b">
        <div class="container grid-split-12" style="align-items:center;">
          <div class="col-span-6">
            <p class="kicker">Manufacturing Focus</p>
            <h2 class="section-title text-balance">In-House Steel Fabrication Backed by Direct Supply Accountability</h2>
            <p class="section-lead">With our own manufacturing facility in Gurgaon, Haryana, we control cutting, forming, welding, thread machining, and finishing workflows directly—helping ensure consistent product fitment across your site inventory.</p>
            <div style="margin-top:2rem;display:flex;flex-direction:column;gap:1.25rem;">
              <div><h3 style="font-size:1rem;font-weight:700;">01. Dedicated Manufacturing Setup</h3><p style="margin-top:0.25rem;font-size:0.875rem;color:#475569;">Direct factory fabrication allows consistent geometry across shuttering plates, Cuplock nodes, prop threads, and structural sections.</p></div>
              <div><h3 style="font-size:1rem;font-weight:700;">02. Standard &amp; Custom Sizing</h3><p style="margin-top:0.25rem;font-size:0.875rem;color:#475569;">Custom manufacturing is available for project-specific dimensions, channel profiles, and hardware specifications upon order confirmation.</p></div>
              <div><h3 style="font-size:1rem;font-weight:700;">03. All-India Dispatch Readiness</h3><p style="margin-top:0.25rem;font-size:0.875rem;color:#475569;">Coordinated supply from Gurgaon to construction sites, EPC yards, and dealer networks across India, with no rigid minimum order barrier.</p></div>
            </div>
          </div>
          <div class="col-span-6">
            ${facilityCard('./assets/images/facility_manufacturing_bay_1796295271909.jpg', 'Gurgaon Manufacturing Facility', 'In-house fabrication bay for MS shuttering plates, Cuplock grids, and prop jacks')}
          </div>
        </div>
      </section>

      <section class="section bg-light border-b">
        <div class="container">
          <div style="max-width:42rem;margin-bottom:2.5rem;">
            <p class="kicker">Who We Supply</p>
            <h2 class="section-title">Industries &amp; Trade Partners Served</h2>
            <p class="section-lead">Supplying dependable formwork and scaffolding hardware tailored to diverse construction, rental, and distribution workflows across India.</p>
          </div>
          <div class="grid-3">
            ${industries.map((ind, idx) => `<div class="card" style="padding:1.5rem;">
              <span class="tabular-nums" style="font-family:var(--font-mono);font-size:0.75rem;color:#94a3b8;">${String(idx + 1).padStart(2, '0')}.</span>
              <h3 style="margin-top:0.5rem;font-size:1.125rem;font-weight:700;">${ind.title}</h3>
              <p style="margin-top:0.5rem;font-size:0.875rem;color:#475569;">${ind.desc}</p>
            </div>`).join('\n            ')}
          </div>
        </div>
      </section>

      <section class="section bg-white border-b">
        <div class="container grid-split-12">
          <div class="col-span-4">
            <p class="kicker">Our Commitment</p>
            <h2 class="section-title text-balance">Why Choose ${company.name}</h2>
            <p style="margin-top:0.75rem;font-size:0.875rem;color:#475569;">Built around straightforward manufacturer communication, transparent order terms, and reliable field performance.</p>
          </div>
          <div class="col-span-8 grid-2">
            ${[
              ['Direct Manufacturer Supply', 'Procure directly from our own manufacturing facility in Gurgaon without intermediary markups.'],
              ['Flexible Order Quantities', company.minOrderPolicy],
              ['Custom Manufacturing Available', 'Non-standard plate sizes, bay lengths, or jack heights fabricated against confirmed project requirements.'],
              ['Complete 10-Line System Range', 'Source shuttering plates, channels, column farma, Cuplock verticals/ledgers, steel props, jacks, walkway planks, and accessories together.'],
              ['All-India Market Coverage', 'Structured dispatch coordination supporting contractors, EPC teams, and regional dealers nationwide.'],
              ['Responsive Team Support', 'Direct telephone and WhatsApp access to discuss sizing, scheduling, and quotation details quickly.'],
            ].map(([t, d]) => `<div style="border:1px solid #e2e8f0;background:#f8fafc;padding:1.25rem;">
              <h3 style="font-size:1rem;font-weight:700;">${t}</h3>
              <p style="margin-top:0.375rem;font-size:0.875rem;color:#475569;">${d}</p>
            </div>`).join('\n            ')}
          </div>
        </div>
      </section>

      <section class="section bg-light border-b">
        <div class="container">
          <div style="margin-bottom:2.5rem;">
            <p class="kicker">Visual Showcase</p>
            <h2 class="section-title">Product &amp; Manufacturing Gallery</h2>
            <p class="section-lead" style="font-size:0.875rem;">Studio product visuals alongside views from our Gurgaon manufacturing facility, welding line, and dispatch bay.</p>
          </div>
          <div class="grid-3">
            <figure class="card" style="margin:0;"><div class="card-media card-media-product"><img src="./assets/images/shuttering-plates.jpg" alt="Shuttering Plates" loading="lazy" /></div><figcaption style="padding:1rem;font-size:0.875rem;font-weight:600;color:#0b1f3a;">Shuttering Plates</figcaption></figure>
            <figure class="card" style="margin:0;"><div class="card-media card-media-product"><img src="./assets/images/column-shuttering-farma.jpg" alt="Column Shuttering (Column Farma)" loading="lazy" /></div><figcaption style="padding:1rem;font-size:0.875rem;font-weight:600;color:#0b1f3a;">Column Shuttering (Column Farma)</figcaption></figure>
            <figure class="card" style="margin:0;"><div class="card-media card-media-product"><img src="./assets/images/adjustable-steel-prop.jpg" alt="Adjustable Steel Prop" loading="lazy" /></div><figcaption style="padding:1rem;font-size:0.875rem;font-weight:600;color:#0b1f3a;">Adjustable Steel Prop</figcaption></figure>
            <figure class="card" style="margin:0;"><div class="card-media card-media-product"><img src="./assets/images/scaffolding-accessories.jpg" alt="Scaffolding Accessories" loading="lazy" /></div><figcaption style="padding:1rem;font-size:0.875rem;font-weight:600;color:#0b1f3a;">Scaffolding Accessories</figcaption></figure>
            ${facilityCard('./assets/images/facility_welding_line_1796295271615.jpg', 'Fabrication & Welding Line', '', false)}
            ${facilityCard('./assets/images/facility_dispatch_yard_1796295272317.jpg', 'Quality Check & Dispatch Bay', '', false)}
          </div>
        </div>
      </section>

      <section class="section bg-white border-b">
        <div class="container">
          <div style="background:#f8fafc;border:1px solid #e2e8f0;padding:2.5rem;" class="grid-split-12">
            <div class="col-span-8">
              <p class="kicker">Bespoke Fabrication</p>
              <h2 class="section-title text-balance">Custom Manufacturing for Project-Specific Dimensions</h2>
              <p class="section-lead">Need non-standard shuttering plate sizes, tailored Cuplock bay lengths, specific U-jack saddle widths, or cut-to-length MS channels? Share your project drawings or requirements with our team. ${company.minOrderPolicy}</p>
            </div>
            <div class="col-span-4" style="display:flex;flex-direction:column;gap:0.75rem;justify-content:center;">
              <a href="${company.phoneHref}" class="btn btn-primary btn-lg tabular-nums">Call ${company.phoneDisplay}</a>
              <a href="${company.whatsappHref}?text=${encodeURIComponent('Hello Elegant Scaffoldings, I would like to discuss a custom manufacturing requirement.')}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-lg">WhatsApp Us</a>
            </div>
          </div>
        </div>
      </section>

      ${catalogueSectionHtml('./', false)}

      <section class="section bg-white">
        <div class="container">
          <div class="section-header-row">
            <div>
              <p class="kicker">Knowledge Centre</p>
              <h2 class="section-title">Latest Guides &amp; Industry Articles</h2>
            </div>
            <a href="./blog.html" class="text-link">View All Articles &rarr;</a>
          </div>
          <div class="grid-3">
            ${latestArticles.map((a) => `<article class="card card-interactive">
              <a href="./blog/${a.slug}.html" class="card-media card-media-16x10"><img src="./${a.image}" alt="${a.imageAlt}" loading="lazy" /></a>
              <div class="card-body">
                <div class="card-meta-inline"><span>${a.category}</span><span>&middot;</span><span>${a.publishedDate}</span><span>&middot;</span><span>${a.readTime}</span></div>
                <h3 class="card-title"><a href="./blog/${a.slug}.html">${a.title}</a></h3>
                <p class="card-text">${a.excerpt}</p>
                <div class="card-footer"><a href="./blog/${a.slug}.html" class="text-link">Read Article &rarr;</a></div>
              </div>
            </article>`).join('\n            ')}
          </div>
        </div>
      </section>`;

fs.writeFileSync('index.html', pageShell({
  prefix: './',
  activeNav: 'home',
  canonicalPath: 'index.html',
  title: `${company.name} | Shuttering &amp; Scaffolding Manufacturer in India`,
  description: `${company.name} manufactures and supplies MS shuttering plates, cuplock scaffolding, prop jacks, and formwork components across India from Gurgaon, Haryana.`,
  jsonLd: {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: company.name,
    url: `${company.siteUrl}/index.html`,
    foundingDate: '2026',
    description: company.businessType,
    telephone: company.phoneDisplay,
    email: company.email,
    address: { '@type': 'PostalAddress', addressLocality: 'Gurgaon', addressRegion: 'Haryana', addressCountry: 'IN' },
    areaServed: 'IN',
  },
  content: homeContent,
}));

// 2. ABOUT US PAGE (about-us.html)
const aboutContent = `
      <section class="page-banner">
        <div class="container">
          <nav class="breadcrumbs breadcrumbs-dark" aria-label="Breadcrumb"><ol><li><a href="./index.html">Home</a></li><li class="crumb-sep">/</li><li class="crumb-current">About Us</li></ol></nav>
          <h1>Manufacturing Dependable Shuttering &amp; Scaffolding for Modern India</h1>
          <p class="page-banner-lead">Established in ${company.establishedYear} in ${company.locationShort}, ${company.name} combines own-facility fabrication with direct All-India supply.</p>
        </div>
      </section>

      <section class="section bg-white border-b">
        <div class="container grid-split-12" style="align-items:start;">
          <div class="col-span-6" style="display:flex;flex-direction:column;gap:1.25rem;">
            <p class="kicker">Company Introduction &amp; Story</p>
            <h2 class="section-title">${company.positioning}</h2>
            <p style="color:#475569;">Founded in ${company.establishedYear} and headquartered in Gurgaon, Haryana, ${company.name} was established to deliver consistent, jobsite-ready shuttering and scaffolding products directly from our manufacturing floor to building and infrastructure sites across India.</p>
            <p style="color:#475569;">Construction teams, EPC contractors, rental yards, and hardware distributors require equipment that arrives on schedule, fits cleanly on site, and holds up through repeated concrete casting cycles. Our operations are structured around clear communication, flexible order sizes, and reliable fabrication standards.</p>
            <div class="grid-2" style="padding-top:1rem;border-top:1px solid #e2e8f0;">
              <div><p class="kicker" style="margin-bottom:0.25rem;">Established</p><p class="tabular-nums" style="font-size:1.125rem;font-weight:700;color:#0b1f3a;">2026</p></div>
              <div><p class="kicker" style="margin-bottom:0.25rem;">Headquarters</p><p style="font-size:1.125rem;font-weight:700;color:#0b1f3a;">Gurgaon, Haryana</p></div>
              <div><p class="kicker" style="margin-bottom:0.25rem;">Market Reach</p><p style="font-size:1.125rem;font-weight:700;color:#0b1f3a;">All India</p></div>
              <div><p class="kicker" style="margin-bottom:0.25rem;">Custom Orders</p><p style="font-size:1.125rem;font-weight:700;color:#0b1f3a;">Available</p></div>
            </div>
          </div>
          <div class="col-span-6">
            ${facilityCard('./assets/images/facility_manufacturing_bay_1796295271909.jpg', 'Gurgaon Manufacturing Facility', 'In-house steel fabrication floor for shuttering plates and scaffolding systems')}
          </div>
        </div>
      </section>

      <section class="section bg-light border-b">
        <div class="container grid-2">
          <div class="card" style="padding:2rem;">
            <p class="kicker">Our Vision</p>
            <h2 style="font-size:1.5rem;font-weight:700;">Trusted Nationwide Partner for Structural Formwork</h2>
            <p style="margin-top:0.75rem;color:#475569;">To stand as a benchmark Indian manufacturer of shuttering and scaffolding equipment, recognized by builders, EPC contractors, and distributors for dependable fabrication, honest business practices, and responsive service across every state.</p>
          </div>
          <div class="card" style="padding:2rem;">
            <p class="kicker">Our Mission</p>
            <h2 style="font-size:1.5rem;font-weight:700;">Consistent Manufacturing, Practical Order Terms</h2>
            <p style="margin-top:0.75rem;color:#475569;">To manufacture accurate, site-ready shuttering plates, Cuplock scaffolding, prop jacks, and steel accessories at our Gurgaon facility while accommodating both custom engineering requirements and flexible order volumes without arbitrary minimum barriers.</p>
          </div>
        </div>
      </section>

      <section class="section bg-white border-b">
        <div class="container">
          <div style="margin-bottom:2.5rem;">
            <p class="kicker">Operations &amp; Standards</p>
            <h2 class="section-title">Manufacturing Focus &amp; Quality Commitment</h2>
          </div>
          <div class="grid-3">
            <div class="card" style="padding:1.5rem;"><h3 style="font-size:1.125rem;font-weight:700;">Own Manufacturing Facility</h3><p style="margin-top:0.625rem;font-size:0.875rem;color:#475569;">Operating our own manufacturing setup in Gurgaon gives us direct oversight over raw material preparation, welding alignment, thread forming, and protective finishing.</p></div>
            <div class="card" style="padding:1.5rem;"><h3 style="font-size:1.125rem;font-weight:700;">Commitment to Product Quality</h3><p style="margin-top:0.625rem;font-size:0.875rem;color:#475569;">Every batch undergoes visual and dimensional checks before dispatch so standards, ledgers, jacks, and shuttering plates assemble cleanly on site without fitment delays.</p></div>
            <div class="card" style="padding:1.5rem;"><h3 style="font-size:1.125rem;font-weight:700;">Custom Manufacturing Capability</h3><p style="margin-top:0.625rem;font-size:0.875rem;color:#475569;">When projects call for non-standard shuttering plate dimensions, special ledger bay lengths, or tailored jack saddles, we fabricate to confirmed customer specifications.</p></div>
            <div class="card" style="padding:1.5rem;"><h3 style="font-size:1.125rem;font-weight:700;">Customer-Oriented Approach</h3><p style="margin-top:0.625rem;font-size:0.875rem;color:#475569;">We maintain no rigid minimum order requirement, subject to product and order confirmation—allowing contractors and dealers to order precisely what their project schedule demands.</p></div>
            <div class="card" style="padding:1.5rem;"><h3 style="font-size:1.125rem;font-weight:700;">All-India Market Focus</h3><p style="margin-top:0.625rem;font-size:0.875rem;color:#475569;">From Haryana and the NCR region to major infrastructure corridors across India, we support direct project supply, bulk wholesale orders, and trade partnerships.</p></div>
            <div class="card" style="padding:1.5rem;background:#f8fafc;"><h3 style="font-size:1.125rem;font-weight:700;">Direct Team Access</h3><p style="margin-top:0.625rem;font-size:0.875rem;color:#475569;">Speak directly with our Gurgaon sales desk regarding specifications, pricing, and dispatch timelines.</p><div style="margin-top:1rem;display:flex;flex-direction:column;gap:0.5rem;"><a href="${company.phoneHref}" class="text-link tabular-nums">${company.phoneDisplay}</a><a href="${company.emailHref}" class="text-link" style="font-size:0.8125rem;">${company.email}</a></div></div>
          </div>
          <div class="grid-2" style="margin-top:2.5rem;">
            ${facilityCard('./assets/images/facility_welding_line_1796295271615.jpg', 'Fabrication & Welding Line', 'Fixture-guided welding, forming & finishing workflow for consistent site fitment')}
            ${facilityCard('./assets/images/facility_dispatch_yard_1796295272317.jpg', 'Quality Check & Dispatch Bay', 'Finished goods inspection and bundled All-India dispatch readiness')}
          </div>
        </div>
      </section>

      ${catalogueSectionHtml('./', true)}

      <section class="section-sm bg-light">
        <div class="container section-header-row" style="margin-bottom:0;align-items:center;">
          <div>
            <h2 style="font-size:1.5rem;font-weight:700;">Ready to Discuss Your Project or Dealership Enquiry?</h2>
            <p style="margin-top:0.25rem;font-size:0.875rem;color:#475569;">${company.minOrderPolicy}</p>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:0.75rem;">
            <a href="${company.phoneHref}" class="btn btn-primary tabular-nums">Call ${company.phoneDisplay}</a>
            <a href="${company.whatsappHref}?text=${encodeURIComponent('Hello Elegant Scaffoldings, I would like to discuss a project or dealership requirement.')}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">WhatsApp Us</a>
          </div>
        </div>
      </section>`;

fs.writeFileSync('about-us.html', pageShell({
  prefix: './',
  activeNav: 'about',
  canonicalPath: 'about-us.html',
  title: `About Us | ${company.name} — Gurgaon, Haryana`,
  description: `Learn about ${company.name}, established in 2026 in Gurgaon, Haryana, manufacturing reliable shuttering and scaffolding products for India's construction sector.`,
  content: aboutContent,
}));

// 3. PRODUCTS PAGE (products.html)
const productCategories = ['All', 'Shuttering', 'Cuplock', 'Props & Jacks', 'Access', 'Accessories'];
const productsContent = `
      <section class="page-banner">
        <div class="container">
          <nav class="breadcrumbs breadcrumbs-dark" aria-label="Breadcrumb"><ol><li><a href="./index.html">Home</a></li><li class="crumb-sep">/</li><li class="crumb-current">Products</li></ol></nav>
          <div class="section-header-row" style="margin-bottom:0;">
            <div>
              <h1>Shuttering &amp; Scaffolding Product Catalogue</h1>
              <p class="page-banner-lead">Manufactured and supplied across India from our Gurgaon facility. Custom dimensions available upon order confirmation.</p>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:0.75rem;">
              <a href="${company.phoneHref}" class="btn btn-white btn-lg tabular-nums">Call ${company.phoneDisplay}</a>
              <a href="${company.whatsappHref}?text=${encodeURIComponent('Hello Elegant Scaffoldings, I would like to enquire about your products.')}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-dark btn-lg">WhatsApp Us</a>
            </div>
          </div>
        </div>
      </section>

      <section class="toolbar">
        <div class="container toolbar-inner">
          <div class="filter-tabs" role="tablist" aria-label="Filter products by category">
            ${productCategories.map((cat, idx) => `<button type="button" role="tab" aria-selected="${idx === 0}" data-filter-cat="${cat}" class="filter-tab${idx === 0 ? ' active' : ''}">${cat === 'All' ? 'All Products' : cat}</button>`).join('\n            ')}
          </div>
          <div class="search-input-wrap">
            <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input type="search" id="product-search" class="search-input" placeholder="Search ${products.length} products..." aria-label="Search products" />
          </div>
        </div>
      </section>

      <section class="section bg-white">
        <div class="container">
          <div style="margin-bottom:1.5rem;display:flex;flex-wrap:wrap;justify-content:space-between;gap:0.75rem;font-size:0.75rem;color:#64748b;">
            <span id="product-count" class="tabular-nums">Showing ${products.length} of ${products.length} products</span>
            <span>${company.minOrderPolicy}</span>
          </div>
          <div class="grid-3">
            ${products.map((p) => productCardHtml(p, './', true)).join('\n            ')}
          </div>
          <div id="products-empty" style="display:none;border:1px solid #e2e8f0;background:#f8fafc;padding:3rem;text-align:center;">
            <p style="font-weight:600;color:#0b1f3a;">No products matched your current filter.</p>
            <button type="button" id="reset-product-filters" class="btn btn-primary" style="margin-top:1rem;">Reset Filters</button>
          </div>
        </div>
      </section>

      ${catalogueSectionHtml('./', false)}`;

fs.writeFileSync('products.html', pageShell({
  prefix: './',
  activeNav: 'products',
  canonicalPath: 'products.html',
  title: `Products | Shuttering &amp; Scaffolding Catalogue — ${company.name}`,
  description: 'Explore Shuttering Plates, Shuttering Channel, Column Shuttering (Column Farma), MS Cuplock Standard Vertical, Cuplock Horizontal Ledger, Adjustable Steel Prop, Scaffolding Base Jack, Scaffolding U Jack, Walkway Plank (Chali), and Scaffolding Accessories.',
  content: productsContent,
}));

// 4. INDIVIDUAL PRODUCT DETAIL PAGES (/products/*.html)
products.forEach((p) => {
  const relatedList = p.related.map((slug) => products.find((item) => item.slug === slug)).filter(Boolean);
  const waProd = `${company.whatsappHref}?text=${encodeURIComponent(`Hello Elegant Scaffoldings, I would like specifications and a quotation for ${p.name}.`)}`;

  const mediaBlock = p.image
    ? `<div id="media-studio-panel" style="border:1px solid #e2e8f0;background:#ffffff;padding:1.25rem;overflow:hidden;aspect-ratio:4/3;"><img src="../${p.image}" alt="${p.imageAlt}" style="width:100%;height:100%;object-fit:contain;" /></div>
       <div id="media-schematic-panel" style="display:none;border:1px solid #e2e8f0;overflow:hidden;aspect-ratio:4/3;">${schematicSvg(p.schematic, p.name)}</div>
       <div style="display:flex;gap:0.5rem;margin-top:0.75rem;">
         <button type="button" id="view-studio-btn" class="btn btn-primary btn-sm">Studio View</button>
         <button type="button" id="view-schematic-btn" class="btn btn-outline btn-sm">Engineering Elevation</button>
       </div>`
    : `<div style="border:1px solid #e2e8f0;overflow:hidden;aspect-ratio:4/3;">${schematicSvg(p.schematic, p.name)}</div>`;

  const detailContent = `
      <div class="bg-light border-b" style="padding:1rem 0;">
        <div class="container">
          <nav class="breadcrumbs breadcrumbs-light" style="margin-bottom:0;" aria-label="Breadcrumb"><ol><li><a href="../index.html">Home</a></li><li class="crumb-sep">/</li><li><a href="../products.html">Products</a></li><li class="crumb-sep">/</li><li class="crumb-current">${p.name}</li></ol></nav>
        </div>
      </div>

      <section class="section bg-white border-b">
        <div class="container grid-split-12" style="align-items:start;">
          <div class="col-span-6">${mediaBlock}</div>
          <div class="col-span-6">
            <p class="kicker">${p.category}</p>
            <h1 style="font-size:clamp(1.875rem,3vw,2.5rem);font-weight:700;">${p.name}</h1>
            <p style="margin-top:1rem;font-size:1rem;color:#334155;">${p.overview}</p>
            <p style="margin-top:0.875rem;font-size:0.875rem;color:#475569;">${p.details}</p>
            <div style="margin-top:1.5rem;padding:1rem;background:#f8fafc;border:1px solid #e2e8f0;font-size:0.75rem;color:#334155;display:flex;flex-direction:column;gap:0.375rem;">
              <p><strong style="color:#0b1f3a;">Manufacturing:</strong> Own facility in ${company.locationShort}</p>
              <p><strong style="color:#0b1f3a;">Custom Sizing:</strong> Available based on project specifications</p>
              <p><strong style="color:#0b1f3a;">Order Policy:</strong> ${company.minOrderPolicy}</p>
            </div>
            <div style="margin-top:2rem;display:flex;flex-wrap:wrap;gap:0.75rem;">
              <a href="${waProd}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-lg">WhatsApp Us</a>
              <a href="${company.phoneHref}" class="btn btn-outline btn-lg tabular-nums">Call ${company.phoneDisplay}</a>
            </div>
          </div>
        </div>
      </section>

      <section class="section bg-light border-b">
        <div class="container grid-split-12">
          <div class="col-span-7 card" style="padding:2rem;">
            <h2 style="font-size:1.25rem;font-weight:700;">Available Specifications</h2>
            <p style="margin-top:0.375rem;margin-bottom:1.25rem;font-size:0.75rem;color:#64748b;">Exact dimensions, material grades, and tolerances are shared upon project enquiry or custom order review.</p>
            <div style="overflow-x:auto;">
              <table class="spec-table">
                <thead><tr><th>Parameter</th><th>Availability / Note</th></tr></thead>
                <tbody>
                  ${p.specs.map(([k, v]) => `<tr><td>${k}</td><td>${v}</td></tr>`).join('\n                  ')}
                </tbody>
              </table>
            </div>
          </div>
          <div class="col-span-5" style="display:flex;flex-direction:column;gap:1.5rem;">
            <div class="card" style="padding:1.5rem;">
              <h2 style="font-size:1.25rem;font-weight:700;margin-bottom:1rem;">Applications</h2>
              <ul class="check-list">
                ${p.apps.map((a) => `<li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg><span>${a}</span></li>`).join('\n                ')}
              </ul>
            </div>
            <div class="card" style="padding:1.5rem;">
              <h2 style="font-size:1.25rem;font-weight:700;margin-bottom:1rem;">Key Features</h2>
              <ul class="check-list">
                ${p.features.map((f) => `<li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg><span>${f}</span></li>`).join('\n                ')}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section class="section bg-white border-b">
        <div class="container" style="max-width:56rem;">
          <h2 style="font-size:1.5rem;font-weight:700;margin-bottom:1.5rem;">Frequently Asked Questions — ${p.name}</h2>
          <div class="faq-list">
            ${p.faqs.map(([q, a], idx) => `<div class="faq-item${idx === 0 ? ' open' : ''}">
              <button type="button" class="faq-trigger" data-faq-trigger aria-expanded="${idx === 0}">
                <span>${q}</span>
                <svg class="faq-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
              </button>
              <div class="faq-answer">${a}</div>
            </div>`).join('\n            ')}
          </div>
        </div>
      </section>

      <section class="section bg-light">
        <div class="container">
          <div class="section-header-row" style="margin-bottom:2rem;">
            <h2 style="font-size:1.5rem;font-weight:700;">Related Products</h2>
            <a href="../products.html" class="text-link">View All Products</a>
          </div>
          <div class="grid-3">
            ${relatedList.map((rel) => productCardHtml(rel, '../')).join('\n            ')}
          </div>
        </div>
      </section>

      ${catalogueSectionHtml('../', true)}`;

  fs.writeFileSync(`products/${p.slug}.html`, pageShell({
    prefix: '../',
    activeNav: 'products',
    canonicalPath: `products/${p.slug}.html`,
    ogImage: p.image,
    title: `${p.name} | ${company.name} Manufacturer India`,
    description: p.short,
    ogType: 'product',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: p.name,
      category: p.category,
      description: p.overview,
      url: `${company.siteUrl}/products/${p.slug}.html`,
      image: `${company.siteUrl}/${p.image}`,
      brand: { '@type': 'Brand', name: company.name },
      manufacturer: { '@type': 'Organization', name: company.name },
    },
    content: detailContent,
  }));
});

// 5. BLOG INDEX PAGE (blog.html)
const blogCategories = ['All', ...Array.from(new Set(blogArticles.map((a) => a.category)))];
const blogContent = `
      <section class="page-banner">
        <div class="container">
          <nav class="breadcrumbs breadcrumbs-dark" aria-label="Breadcrumb"><ol><li><a href="./index.html">Home</a></li><li class="crumb-sep">/</li><li class="crumb-current">Blog</li></ol></nav>
          <h1>Shuttering &amp; Scaffolding Knowledge Centre</h1>
          <p class="page-banner-lead">Practical guides on formwork selection, Cuplock scaffolding assembly, prop jack applications, and procurement planning for Indian construction projects.</p>
        </div>
      </section>

      <section class="toolbar">
        <div class="container filter-tabs">
          ${blogCategories.map((cat, idx) => `<button type="button" data-blog-cat="${cat}" class="filter-tab${idx === 0 ? ' active' : ''}">${cat}</button>`).join('\n          ')}
        </div>
      </section>

      <section class="section bg-white">
        <div class="container grid-3">
          ${blogArticles.map((a) => `<article class="card card-interactive" data-blog-card data-category="${a.category}">
            <a href="./blog/${a.slug}.html" class="card-media card-media-16x10"><img src="./${a.image}" alt="${a.imageAlt}" loading="lazy" /></a>
            <div class="card-body">
              <div class="card-meta-inline"><span>${a.category}</span><span>&middot;</span><span>${a.publishedDate}</span><span>&middot;</span><span>${a.readTime}</span></div>
              <h2 class="card-title"><a href="./blog/${a.slug}.html">${a.title}</a></h2>
              <p class="card-text">${a.excerpt}</p>
              <div class="card-footer"><a href="./blog/${a.slug}.html" class="text-link">Read Article &rarr;</a></div>
            </div>
          </article>`).join('\n          ')}
        </div>
      </section>

      ${catalogueSectionHtml('./', true)}`;

fs.writeFileSync('blog.html', pageShell({
  prefix: './',
  activeNav: 'blog',
  canonicalPath: 'blog.html',
  title: `Blog &amp; Knowledge Centre | ${company.name}`,
  description: 'Practical construction guides on MS shuttering plates, Cuplock scaffolding, adjustable prop jacks, site maintenance, and procurement across India.',
  content: blogContent,
}));

// 6. INDIVIDUAL BLOG ARTICLE PAGES (/blog/*.html)
blogArticles.forEach((a) => {
  const relProds = a.relatedProducts.map((s) => products.find((p) => p.slug === s)).filter(Boolean);
  const relPosts = a.relatedArticles.map((s) => blogArticles.find((b) => b.slug === s)).filter(Boolean);

  const articleContent = `
      <article class="bg-white">
        <header class="bg-light border-b" style="padding:3rem 0;">
          <div class="container" style="max-width:56rem;">
            <nav class="breadcrumbs breadcrumbs-light" aria-label="Breadcrumb"><ol><li><a href="../index.html">Home</a></li><li class="crumb-sep">/</li><li><a href="../blog.html">Blog</a></li><li class="crumb-sep">/</li><li class="crumb-current">${a.category}</li></ol></nav>
            <div class="card-meta-inline" style="margin-bottom:0.75rem;"><span>${a.category}</span><span>&middot;</span><time datetime="${a.publishedIso}">${a.publishedDate}</time><span>&middot;</span><span>${a.readTime}</span></div>
            <h1 style="font-size:clamp(1.75rem,3vw,2.5rem);font-weight:700;">${a.title}</h1>
            <p style="margin-top:1rem;font-size:1.125rem;color:#475569;">${a.excerpt}</p>
          </div>
        </header>

        <div class="container" style="max-width:56rem;padding-top:2rem;">
          <div style="border:1px solid #e2e8f0;overflow:hidden;aspect-ratio:16/9;">
            <img src="../${a.image}" alt="${a.imageAlt}" style="width:100%;height:100%;object-fit:cover;" />
          </div>
        </div>

        <div class="container" style="max-width:56rem;padding-top:2.5rem;padding-bottom:3.5rem;">
          <div class="prose">
            ${a.sections.map(([heading, paras]) => `<section>
              <h2>${heading}</h2>
              ${paras.map((p) => `<p>${p}</p>`).join('\n              ')}
            </section>`).join('\n            ')}
          </div>

          <div style="margin-top:3rem;padding-top:2rem;border-top:1px solid #e2e8f0;">
            <h2 style="font-size:1.125rem;font-weight:700;margin-bottom:1rem;">Related Products Mentioned</h2>
            <div class="grid-3">
              ${relProds.map((rp) => `<a href="../products/${rp.slug}.html" class="card card-interactive" style="padding:1rem;background:#f8fafc;">
                <span class="card-meta">${rp.category}</span>
                <strong style="margin-top:0.25rem;color:#0b1f3a;font-size:0.9375rem;">${rp.name}</strong>
                <span style="margin-top:0.75rem;font-size:0.75rem;font-weight:600;color:#0b1f3a;">View Product &rarr;</span>
              </a>`).join('\n              ')}
            </div>
          </div>

          <div class="bg-navy" style="margin-top:2.5rem;padding:2rem;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1.5rem;">
            <div>
              <h2 style="font-size:1.25rem;font-weight:700;color:#ffffff;">Need Pricing or Custom Sizing for Your Site?</h2>
              <p style="margin-top:0.25rem;font-size:0.875rem;color:#cbd5e1;">Call or WhatsApp our Gurgaon team for direct manufacturer support across India.</p>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:0.75rem;">
              <a href="${company.phoneHref}" class="btn btn-white tabular-nums">Call ${company.phoneDisplay}</a>
              <a href="${company.whatsappHref}?text=${encodeURIComponent('Hello Elegant Scaffoldings, I would like to discuss pricing and sizing for my project.')}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-dark">WhatsApp Us</a>
            </div>
          </div>
        </div>
      </article>

      <section class="section-sm bg-light border-t">
        <div class="container">
          <h2 style="font-size:1.5rem;font-weight:700;margin-bottom:1.5rem;">Related Articles</h2>
          <div class="grid-2">
            ${relPosts.map((rp) => `<a href="../blog/${rp.slug}.html" class="card card-interactive" style="padding:1.5rem;">
              <div class="card-meta-inline">${rp.category} &middot; ${rp.publishedDate}</div>
              <h3 style="margin-top:0.5rem;font-size:1.125rem;font-weight:700;">${rp.title}</h3>
              <p style="margin-top:0.5rem;font-size:0.875rem;color:#475569;">${rp.excerpt}</p>
              <span class="text-link" style="margin-top:1rem;">Read Article &rarr;</span>
            </a>`).join('\n            ')}
          </div>
        </div>
      </section>`;

  fs.writeFileSync(`blog/${a.slug}.html`, pageShell({
    prefix: '../',
    activeNav: 'blog',
    canonicalPath: `blog/${a.slug}.html`,
    ogImage: a.image,
    title: a.metaTitle,
    description: a.metaDescription,
    ogType: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: a.title,
      description: a.metaDescription,
      url: `${company.siteUrl}/blog/${a.slug}.html`,
      image: `${company.siteUrl}/${a.image}`,
      datePublished: a.publishedIso,
      author: { '@type': 'Organization', name: company.name },
      publisher: { '@type': 'Organization', name: company.name },
    },
    content: articleContent,
  }));
});

// 7. CONTACT US PAGE (contact-us.html)
const enquiryTopics = [
  'Product Enquiry',
  'Bulk Manufacturing Order',
  'Wholesale Supply',
  'Dealer / Distributor Enquiry',
  'Custom Manufacturing',
  'Project-Based Supply',
  'Export Enquiry',
];
const directWa = `${company.whatsappHref}?text=${encodeURIComponent('Hello Elegant Scaffoldings, I would like to connect regarding your shuttering and scaffolding products.')}`;

const contactContent = `
      <section class="page-banner">
        <div class="container">
          <nav class="breadcrumbs breadcrumbs-dark" aria-label="Breadcrumb"><ol><li><a href="./index.html">Home</a></li><li class="crumb-sep">/</li><li class="crumb-current">Contact Us</li></ol></nav>
          <h1>Contact Us</h1>
          <p class="page-banner-lead">Call or WhatsApp our Gurgaon team directly for product details, bulk manufacturing, wholesale or dealer partnerships, custom fabrication, or project supply across India.</p>
        </div>
      </section>

      <section class="section bg-white">
        <div class="container grid-split-12" style="align-items:start;">
          <div class="col-span-6" style="display:flex;flex-direction:column;gap:1.5rem;">
            <div class="card" style="padding:2rem;background:#f8fafc;">
              <h2 style="font-size:1.25rem;font-weight:700;margin-bottom:1.25rem;">Direct Business Contact</h2>
              <div style="display:flex;flex-direction:column;gap:1.25rem;font-size:0.875rem;">
                <div>
                  <p class="kicker" style="margin-bottom:0.25rem;">Company</p>
                  <p style="font-size:1rem;font-weight:700;color:#0b1f3a;">${company.name}</p>
                  <p style="font-size:0.75rem;color:#475569;">Established ${company.establishedYear} · ${company.market} Supply</p>
                </div>
                <div>
                  <p class="kicker" style="margin-bottom:0.25rem;">Location</p>
                  <p style="font-weight:600;color:#0f172a;">${company.locationShort}</p>
                  <p style="margin-top:0.25rem;font-size:0.75rem;color:#64748b;">Own Manufacturing Facility · Gurgaon, Haryana</p>
                </div>
                <div>
                  <p class="kicker" style="margin-bottom:0.25rem;">Email</p>
                  <a href="${company.emailHref}" style="font-weight:600;color:#0b1f3a;word-break:break-all;">${company.email}</a>
                </div>
              </div>
            </div>

            <div class="card" style="padding:1.5rem;font-size:0.875rem;color:#475569;display:flex;flex-direction:column;gap:0.75rem;">
              <h3 style="font-size:1rem;font-weight:700;">Order &amp; Supply Notes</h3>
              <p><strong style="color:#0f172a;">Minimum Order:</strong> ${company.minOrderPolicy}</p>
              <p><strong style="color:#0f172a;">Export Enquiries:</strong> Visitors seeking international shipments may contact us via Call or WhatsApp for feasibility review.</p>
            </div>
          </div>

          <div class="col-span-6" style="display:flex;flex-direction:column;gap:1.5rem;">
            <div class="card" style="padding:2rem;">
              <h2 style="font-size:1.5rem;font-weight:700;">Speak With Our Sales Team</h2>
              <p style="margin-top:0.5rem;font-size:0.875rem;color:#475569;">Connect directly via phone call or WhatsApp for immediate assistance with product specifications, custom dimensions, and All-India dispatch.</p>

              <div style="margin-top:1.5rem;display:flex;flex-direction:column;gap:0.75rem;">
                <a href="${company.phoneHref}" class="btn btn-primary btn-lg tabular-nums" style="width:100%;">Call ${company.phoneDisplay}</a>
                <a href="${directWa}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-lg" style="width:100%;">WhatsApp ${company.phoneDisplay}</a>
              </div>

              <div style="margin-top:2rem;padding-top:1.5rem;border-top:1px solid #e2e8f0;">
                <p class="kicker" style="margin-bottom:0.75rem;">Quick WhatsApp Topics</p>
                <div class="grid-2" style="gap:0.625rem;">
                  ${enquiryTopics.map((topic) => `<a href="${company.whatsappHref}?text=${encodeURIComponent(`Hello Elegant Scaffoldings, I would like to discuss a ${topic}.`)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm" style="justify-content:flex-start;">${topic} &rarr;</a>`).join('\n                  ')}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>`;

fs.writeFileSync('contact-us.html', pageShell({
  prefix: './',
  activeNav: 'contact',
  canonicalPath: 'contact-us.html',
  title: `Contact Us | ${company.name} — Gurgaon, Haryana`,
  description: `Contact ${company.name} in Gurgaon, Haryana by phone or WhatsApp at +91 7056400331 or email elegantscaffoldings@gmail.com for shuttering and scaffolding supply across India.`,
  content: contactContent,
}));

// 8. SITEMAP.XML (Google Search Console compliant absolute HTTPS URLs)
const lastModDate = '2026-12-06';
const sitemapEntries = [
  { loc: `${company.siteUrl}/index.html`, lastmod: lastModDate },
  { loc: `${company.siteUrl}/about-us.html`, lastmod: lastModDate },
  { loc: `${company.siteUrl}/products.html`, lastmod: lastModDate },
  { loc: `${company.siteUrl}/blog.html`, lastmod: lastModDate },
  { loc: `${company.siteUrl}/contact-us.html`, lastmod: lastModDate },
  ...products.map((p) => ({
    loc: `${company.siteUrl}/products/${p.slug}.html`,
    lastmod: lastModDate,
  })),
  ...blogArticles.map((b) => ({
    loc: `${company.siteUrl}/blog/${b.slug}.html`,
    lastmod: lastModDate,
  })),
  { loc: `${company.siteUrl}/${company.catalogueFile}`, lastmod: lastModDate },
];
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries
  .map(
    (entry) => `  <url>
    <loc>${entry.loc}</loc>
    <lastmod>${entry.lastmod}</lastmod>
  </url>`
  )
  .join('\n')}
</urlset>
`;
fs.writeFileSync('sitemap.xml', sitemapXml);

console.log(`Generated ${sitemapEntries.length} pure static HTML pages and sitemap.xml for ${company.siteUrl}`);
