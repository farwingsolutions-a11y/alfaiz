// Search-focused titles, descriptions and buying copy for the collection pages that already get Google impressions.
// Built from what Search Console shows people typing (Sep–Dec 2026). Edit freely: the collection page reads this file
// at build time. Titles are written WITHOUT the " | Al Faiz Hardware" suffix, which the site layout adds (keep them
// at about 41 characters or fewer so the full title fits in Google's ~60 character limit).
// Only claims that are already true of the catalogue are used here (product types, sizes, brands listed).

export type CollectionSeo = {
  title: string;
  description: string;
  /** Short heading + paragraphs shown on the page (visible, not collapsed). */
  guide?: { heading: string; paragraphs: string[] };
  faqs?: { q: string; a: string }[];
  /** Internal links shown under the copy: [collection handle, anchor text]. */
  related?: [string, string][];
  /** Extra internal links with full paths (landing pages). */
  links?: [string, string][];
};

export const collectionSeo: Record<string, CollectionSeo> = {
  edon: {
    title: 'Edon Welders UAE – MMA & TIG, Get Price',
    description:
      'Edon inverter welders in the UAE: MMA stick, TIG-200 and AC/DC aluminium TIG. Pick a model and get a price on WhatsApp +971 55 858 4900.',
    guide: {
      heading: 'Edon welding machines for UAE workshops and sites',
      paragraphs: [
        'Edon makes light, portable inverter welders that are easy to carry between jobs. We supply the Edon MMA300S and ARC models for stick welding, the TIG-200 for clean DC TIG work on steel and stainless, and the AC/DC WSME-200 for welding aluminium.',
        'Not sure which machine fits your work? Tell us the material, thickness and power supply and we will suggest a model. Pair your welder with the right electrodes from our welding range.',
      ],
    },
    faqs: [
      { q: 'Which Edon welder can weld aluminium?', a: 'The Edon WSME-200 is an AC/DC TIG welder made for aluminium as well as steel and stainless steel.' },
      { q: 'Do you supply Edon welding machines across the UAE?', a: 'Yes. We are based in Sharjah and supply workshops, contractors and traders across the UAE. Send a quote request with the model you need.' },
    ],
    related: [['welding', 'Welding machines and electrodes'], ['clarke', 'Clarke welders and generators']],
  },
  clarke: {
    title: 'Clarke Tools UAE – Generators, Washers',
    description:
      'Clarke generators, cement mixers, pressure washers and welders in the UAE. Genuine stock from Sharjah – WhatsApp +971 55 858 4900 for a quote.',
    guide: {
      heading: 'Clarke tools and equipment in the UAE',
      paragraphs: [
        'Clarke covers equipment for sites and workshops. Our range includes petrol generators, electric cement mixers, high-pressure washers, welders, garage equipment and the Clarke Pro+ cordless range of drills, impact wrenches, grinders and circular saws.',
        'Browse the full list below, or send us a quote request for the model and quantity you need.',
      ],
    },
    faqs: [{ q: 'Do you stock Clarke Pro+ cordless tools?', a: 'Yes. The range includes the 21V cordless drill driver, impact wrench, 115 mm angle grinder and 150 mm circular saw.' }],
    related: [['pressure-washers', 'High pressure washers'], ['welding', 'Welding machines'], ['garage-tools-1', 'Garage tools']],
  },
  selpro: {
    title: 'Selpro Floor Jacks & Jack Stands UAE',
    description:
      'Selpro hydraulic floor jacks and jack stands, 3 to 6 tonnes, for garages and fleets in the UAE. Get a price on WhatsApp +971 55 858 4900.',
    guide: {
      heading: 'Selpro garage lifting equipment',
      paragraphs: [
        'Selpro floor jacks and jack stands are made for garages, fleets and tyre shops. Choose a jack and stands rated above the vehicle weight, and always support a raised vehicle on stands before working under it.',
      ],
    },
    related: [['garage-tools-1', 'Automotive garage tools'], ['clarke', 'Clarke garage equipment']],
  },
  vaultex: {
    title: 'Vaultex Safety Gloves & Coveralls UAE',
    description:
      'Vaultex gloves, coveralls, vests and workwear for sites and plants in the UAE. Bulk orders welcome – WhatsApp +971 55 858 4900 for prices.',
    guide: {
      heading: 'Vaultex PPE and workwear',
      paragraphs: ['Vaultex workwear and gloves are widely used on UAE sites. The range covers leather palm gloves, coated grip gloves, 100% cotton and twill coveralls with reflective trim, and safety vests. Ask for bulk pricing on larger orders.'],
    },
  },
  'caster-wheels': {
    title: 'Heavy Duty Caster & Trolley Wheels UAE',
    description:
      'Heavy-duty swivel and fixed caster wheels, rubber and EPDM trolley wheels in the UAE. Send size and load, get a quote: +971 55 858 4900.',
    guide: {
      heading: 'Choosing heavy duty caster and trolley wheels',
      paragraphs: [
        'Our caster wheels cover swivel and fixed types with rubber and EPDM wheels for trolleys, racks, equipment and furniture.',
        'Load: divide the total weight by three, not four, because floors are never perfectly flat. Wheel material: rubber is quiet and kind to floors, while harder wheels roll easier under heavy loads.',
      ],
    },
    faqs: [
      { q: 'How do I size caster wheels for a trolley?', a: 'Add the weight of the trolley and its load, then divide by three (not four) to allow for uneven floors. Pick wheels rated above that figure.' },
      { q: 'What is the difference between swivel and fixed casters?', a: 'Swivel casters turn to steer in any direction. Fixed casters roll in a straight line. Most trolleys use two of each.' },
    ],
  },
  dewalt: {
    title: 'Authorized DeWALT Dealers in UAE – Get a Quote',
    description:
      'Authorized DeWALT dealer in the UAE: genuine 18V XR, 54V FLEXVOLT and 110V tools, SDS hammers, breakers, grinders and saws, with warranty. Quote: +971 55 858 4900.',
    guide: {
      heading: 'Authorized DeWALT dealers in UAE: genuine tools from Sharjah',
      paragraphs: [
        'Al Faiz is an authorized DeWALT dealer and supplier in the UAE, and DeWALT is our largest brand, with about 100 tools listed. The range covers cordless drills, hammer drills and impact drivers, 18V and 54V FLEXVOLT cordless tools, SDS Plus and SDS Max rotary hammers, demolition and chipping hammers, angle grinders, chop saws, circular and reciprocating saws, routers, planers, impact wrenches, laser levels and SDS drill bits.',
        'Every tool is genuine DeWALT and comes with warranty. Cordless models include 18V XR and 54V FLEXVOLT, and we also list 110V corded models for sites and workshops that run on 110V. Check the voltage in each product name and ask us if you are unsure which suits your site.',
        'Prices are on request. Open a tool, add it to your quote list or WhatsApp +971 55 858 4900 with the model and quantity, and we reply with pricing and availability. Trade accounts, contractors and fleets are welcome, and bulk orders are quoted per quantity.',
      ],
    },
    faqs: [
      { q: 'Are you an authorized DeWALT dealer in the UAE?', a: 'Yes. Al Faiz is an authorized DeWALT dealer and supplier. We supply genuine DeWALT power tools, accessories and drill bits from Sharjah to contractors, workshops and traders across the UAE. Send a quote request with the model and quantity.' },
      { q: 'Are your DeWALT tools genuine?', a: 'Yes. We supply genuine DeWALT tools with warranty.' },
      { q: 'How do I get a DeWALT price?', a: 'Prices are on request. Add the tools to your quote list or WhatsApp +971 55 858 4900 with the model code and quantity, and we reply with pricing and availability.' },
      { q: 'Which DeWALT cordless tools do you have?', a: '18V XR drills, hammer drills, impact drivers, angle grinders, reciprocating and circular saws, and 54V FLEXVOLT models. Browse the list on this page or ask us for a specific model.' },
      { q: 'Do you stock SDS rotary hammers and demolition hammers?', a: 'Yes. SDS Plus rotary hammers, SDS Max rotary hammers, 5.9 kg and 10 kg demolition hammers and chipping hammers are listed, plus SDS drill bits.' },
      { q: 'Do you supply DeWALT in bulk for contractors?', a: 'Yes. Send the models and quantities for a bulk quote. We supply contractors, workshops and traders across the UAE.' },
    ],
    related: [['/pages/dewalt-cordless-drills-uae/', 'DeWALT cordless drills'], ['/pages/dewalt-sds-rotary-hammers-uae/', 'DeWALT SDS hammers'], ['/pages/dewalt-angle-grinders-uae/', 'DeWALT angle grinders'], ['/pages/dewalt-impact-wrenches-uae/', 'DeWALT impact wrenches'], ['/pages/dewalt-saws-uae/', 'DeWALT saws'], ['drill-bits', 'SDS drill bits'], ['abrasives', 'Cutting and grinding discs'], ['makita', 'Makita tools']],
  },
  makita: {
    title: 'Makita Dealers in UAE – Sharjah Supplier',
    description:
      'Makita dealer in the UAE: genuine 18V LXT and 40V XGT cordless tools, SDS hammers, breakers and saws, with warranty. Quote: +971 55 858 4900.',
    guide: {
      heading: 'Makita dealers in UAE: power tools from Sharjah',
      paragraphs: ['From compact 18V LXT drills to 40V max XGT impact wrenches, rotary hammers and breakers, plus corded demolition tools, bench grinders and mixers. Send a quote request for pricing and availability.'],
    },
    related: [['dewalt', 'DeWALT tools'], ['air-compressors', 'Air compressors']],
  },
  mesh: {
    title: 'Wire Mesh Suppliers in UAE – GI, PVC, SS',
    description:
      'Wire mesh in the UAE: welded, perforated, woven, chain link and binding wire in GI, PVC and SS. Rolls and sheets – quote on WhatsApp +971 55 858 4900.',
    guide: {
      heading: 'Wire mesh for fencing, guards, filtration and construction',
      paragraphs: [
        'We supply welded wire mesh rolls and sheets, perforated metal mesh, expanded metal mesh, hexagonal mesh, chain link fence and GI binding wire. Finishes include galvanised iron, PVC-coated and stainless steel (SS 304 and 316).',
        'Tell us the gauge, aperture size and roll or sheet size you need, and send a quote request. We supply contractors and traders across the UAE from Sharjah.',
      ],
    },
    faqs: [
      { q: 'What types of wire mesh do you supply in the UAE?', a: 'Welded, perforated, expanded and hexagonal mesh, chain link fence and binding wire, in GI, PVC-coated and stainless steel.' },
      { q: 'Can I get PVC-coated mesh?', a: 'Yes. PVC-coated welded wire mesh rolls (green) and PVC-coated chain link fence are listed on this page.' },
      { q: 'Do you offer stainless steel wire?', a: 'Yes. Stainless steel wire coil in SS 304 and 316 from 0.5 mm to 4 mm is available.' },
    ],
    related: [['fastners', 'Fasteners'], ['welding', 'Welding supplies']],
  },
  fastners: {
    title: 'Fasteners, Bolts & Nuts Supplier UAE',
    description:
      'Bolts, nuts, washers and Allen bolts in MS and stainless steel, metric sizes, for construction and industry. Quote on WhatsApp +971 55 858 4900.',
    guide: {
      heading: 'Bolts, nuts and washers in metric sizes',
      paragraphs: [
        'We supply mild steel (MS) and stainless steel fasteners in common metric sizes: hex bolts, Allen and cap bolts, nuts, locking nuts and flat and spring washers.',
        'Need a specific size, grade or quantity? Send a quote request and we will confirm availability.',
      ],
    },
    faqs: [{ q: 'Do you supply stainless steel bolts and nuts?', a: 'Yes. We supply SS fasteners including cap Allen bolts and flat and spring washers, as well as MS fasteners.' }],
    related: [['mesh', 'Wire mesh'], ['abrasives', 'Abrasives']],
  },
  welding: {
    title: 'Welding Machines & Rods in UAE',
    description:
      'Welding machines and electrodes in the UAE: Kiswel and Golden Bridge 6013 and 7018 rods, Edon and Clarke MMA and TIG welders. Sharjah supplier.',
    guide: {
      heading: 'Welding electrodes and machines',
      paragraphs: [
        'We stock Kiswel (Korea) E6013 and low-hydrogen E7018 electrodes in 2.6, 3.2 and 4.0 mm, plus Golden Bridge 6013 rods, and Edon and Clarke MMA and TIG welders for workshops and sites.',
      ],
    },
    related: [['edon', 'Edon welding machines'], ['clarke', 'Clarke welders'], ['abrasives', 'Cutting and grinding discs']],
    links: [['/pages/kiswel-welding-rods-uae/', 'Kiswel welding rod dealers (6013 and 7018)'], ['/pages/golden-bridge-welding-rods-uae/', 'Golden Bridge welding rods']],
  },
  abrasives: {
    title: 'Abrasives Suppliers UAE – Cutting Discs',
    description:
      'Abrasives in the UAE: DeWALT and Black+Decker cutting and grinding discs, chop saw wheels and flap discs for steel, stainless steel and masonry.',
    related: [['dewalt', 'DeWALT tools'], ['welding', 'Welding']],
  },
  'adhesives-sealants': {
    title: 'Adhesives & Sealants Supplier in UAE',
    description: 'Adhesives and sealants supplier in the UAE, including waterproof wood adhesives, for workshops and sites. Sharjah supplier – quotes on request.',
  },
  'pressure-washers': {
    title: 'High Pressure Washer Suppliers in UAE',
    description:
      'High pressure washers in the UAE: Clarke electric, petrol and diesel models up to 250 bar and Bosch home pressure washers. Sharjah supplier.',
    guide: {
      heading: 'Choosing a pressure washer',
      paragraphs: ['Electric models suit workshops, car washes and indoor use. Petrol and diesel models suit sites and fleets where power is limited. Higher bar ratings clean faster and cut through heavier dirt.'],
    },
    related: [['clarke', 'Clarke tools and equipment']],
  },
  'drill-bits': {
    title: 'SDS Drill Bits Suppliers in UAE',
    description:
      'SDS drill bits in the UAE: DeWALT SDS Plus concrete and masonry bits from 6 to 22 mm in lengths from 110 to 540 mm. Sharjah supplier.',
    related: [['dewalt', 'DeWALT tools'], ['makita', 'Makita tools']],
  },
  'non-sparking-tools': {
    title: 'Non-Sparking Tools Supplier in UAE',
    description: 'Non-sparking, anti-spark hand tools for oil and gas, chemical plants and other hazardous areas in the UAE. Sharjah supplier – quotes on request.',
  },
  'air-compressors': {
    title: 'Air Compressors Supplier in UAE',
    description: 'Air compressors for workshops and sites in the UAE from leading brands. Sharjah supplier – send a quote request for pricing and availability.',
    related: [['pneumatic-tools', 'Pneumatic tools']],
  },
  'garage-tools-1': {
    title: 'Automotive Garage Tools in UAE',
    description: 'Automotive garage tools and workshop equipment in the UAE from leading brands. Sharjah supplier – send a quote request for pricing and availability.',
    related: [['selpro', 'Selpro jacks and stands']],
  },
};
