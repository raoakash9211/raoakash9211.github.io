/**
 * Centralized Media Configuration
 *
 * Update image paths here whenever new product photographs or actual Gurgaon
 * manufacturing facility photographs are supplied.
 */
const baseUrl = import.meta.env.BASE_URL;

export const mediaConfig = {
  // Representative construction & scaffolding context photo for Hero (not represented as own factory)
  heroBanner: {
    src: `${baseUrl}src/assets/images/hero_scaffolding_structure_1796264699377.jpg`,
    alt: 'Representative commercial concrete building construction site utilizing steel scaffolding and formwork systems',
    caption: 'Representative construction application — structural formwork & modular scaffolding.',
  },

  // Documentary construction formwork visual used in editorial knowledge centre
  blogEditorial: {
    src: `${baseUrl}src/assets/images/blog_construction_formwork_1796264701941.jpg`,
    alt: 'Concrete slab formwork deck supported by adjustable prop jacks and scaffolding towers',
    caption: 'Representative civil infrastructure formwork assembly.',
  },

  // Product studio photography assets
  products: {
    shutteringPlates: `${baseUrl}src/assets/images/product_shuttering_plates_1796264698249.jpg`,
    cuplockScaffolding: `${baseUrl}src/assets/images/product_cuplock_scaffolding_1796264699898.jpg`,
    propJacks: `${baseUrl}src/assets/images/product_prop_jacks_1796264699681.jpg`,
    steelChannelsWalkway: `${baseUrl}src/assets/images/product_steel_channels_walkway_1796264699844.jpg`,
  },

  /**
   * Factory & Manufacturing Facility Image Slots
   * Keep set to null until actual photographs of Vista Scaffoldings' Gurgaon
   * manufacturing facility are supplied. Do not substitute stock facility photos.
   */
  facilityPlaceholders: {
    mainFacility: {
      url: null as string | null,
      title: 'Gurgaon Manufacturing Facility',
      slotDescription: 'Facility exterior & fabrication bay photograph (awaiting supplied media)',
      alt: 'Placeholder for Vista Scaffoldings manufacturing facility photograph in Gurgaon, Haryana',
    },
    fabricationLine: {
      url: null as string | null,
      title: 'Fabrication & Welding Line',
      slotDescription: 'In-house welding, forming & finishing line photograph (awaiting supplied media)',
      alt: 'Placeholder for Vista Scaffoldings fabrication and welding operations photograph',
    },
    dispatchYard: {
      url: null as string | null,
      title: 'Quality Check & Dispatch Bay',
      slotDescription: 'Finished goods inspection & All-India dispatch yard photograph (awaiting supplied media)',
      alt: 'Placeholder for Vista Scaffoldings inspection and dispatch yard photograph',
    },
  },
};
