// Search landing pages for the brand + "dealers / suppliers in UAE" keywords. The product grid on each page is
// filled automatically from the catalogue (handles containing the `match` strings); only the wording is edited here.
import type { Landing } from '@/components/LandingPage';

export type LandingMeta = Landing & { title: string; description: string };

export const kiswelLanding: LandingMeta = {
  title: 'Kiswel Welding Rod Dealers in UAE – 6013 & 7018',
  description: 'Kiswel E6013 and E7018 welding rods in 2.6, 3.2 and 4.0 mm from a Sharjah supplier. Bulk quotes for contractors, fabricators and traders across the UAE.',
  path: '/pages/kiswel-welding-rods-uae/',
  h1: 'Kiswel Welding Rod Dealers in UAE',
  intro:
    'We supply Kiswel (Korea) E6013 and E7018 welding electrodes in 2.6 mm, 3.2 mm and 4.0 mm from our shop in Sharjah. Buy by the packet or request a bulk quote for your workshop, site or fabrication yard.',
  match: ['kiswel'],
  sections: [
    {
      heading: 'Kiswel 6013 vs Kiswel 7018: which rod to choose',
      paragraphs: [
        'Kiswel 6013 (E6013) is a general-purpose rod for mild steel. It strikes easily, runs smoothly and leaves a clean bead, so it suits light fabrication, repair work, gates, frames and sheet metal.',
        'Kiswel 7018 (E7018) is a low-hydrogen rod for structural and high-strength work, such as steel structures, pressure parts and thicker plate. Keep it dry and store it properly, because low-hydrogen rods pick up moisture.',
        'Thickness guide: 2.6 mm for thin sections and tack welds, 3.2 mm for general work, and 4.0 mm for thicker plate and heavy joints.',
      ],
    },
    {
      heading: 'Kiswel welding rods in Sharjah and across the UAE',
      paragraphs: ['We are based in the Industrial Area in Sharjah and supply workshops, contractors and traders across the UAE. Tell us the type, size and quantity you need and we will send pricing and availability.'],
    },
  ],
  faqs: [
    { q: 'Which Kiswel welding rods do you supply?', a: 'Kiswel E6013 and E7018 electrodes in 2.6 mm, 3.2 mm and 4.0 mm.' },
    { q: 'Where is Kiswel made?', a: 'Kiswel is a Korean welding consumables brand. The rods we list are the Korea-made Kiswel range.' },
    { q: 'What is the difference between 6013 and 7018?', a: '6013 is an easy-to-use rod for general mild steel work. 7018 is a low-hydrogen rod for structural and higher-strength welds.' },
    { q: 'Do you give bulk prices on Kiswel rods?', a: 'Yes. Add the sizes to your quote list or call us with quantities and we will quote.' },
  ],
  related: [
    ['/pages/golden-bridge-welding-rods-uae/', 'Golden Bridge welding rods'],
    ['/collections/welding/', 'All welding machines and electrodes'],
    ['/collections/abrasives/', 'Cutting and grinding discs'],
  ],
};

export const goldenBridgeLanding: LandingMeta = {
  title: 'Golden Bridge Welding Rod in UAE – E6013',
  description: 'Golden Bridge E6013 welding rods in 2.6, 3.2 and 4.0 mm from a Sharjah supplier. Bulk quotes for contractors and fabricators across the UAE.',
  path: '/pages/golden-bridge-welding-rods-uae/',
  h1: 'Golden Bridge Welding Rod Suppliers in UAE',
  intro:
    'We supply Golden Bridge E6013 welding rods in 2.6 mm, 3.2 mm and 4.0 mm from Sharjah. Ask us about other Golden Bridge types and sizes, such as E7018, and we will confirm availability and pricing.',
  match: ['golden-bridge'],
  sections: [
    {
      heading: 'Golden Bridge 6013 welding rod',
      paragraphs: [
        'Golden Bridge 6013 (E6013) is a general-purpose electrode for mild steel. It is easy to strike and gives a smooth bead, which suits light fabrication, repair work, gates, frames and sheet metal.',
        'Choose 2.6 mm for thin sections, 3.2 mm for general work and 4.0 mm for thicker plate.',
      ],
    },
    {
      heading: 'Need Golden Bridge 7018 or other sizes?',
      paragraphs: ['Send us a quote request with the type, size and quantity. If you want a low-hydrogen rod for structural work now, our Kiswel 7018 range is listed in 2.6, 3.2 and 4.0 mm.'],
    },
  ],
  faqs: [
    { q: 'Which Golden Bridge welding rods do you supply?', a: 'Golden Bridge E6013 in 2.6 mm, 3.2 mm and 4.0 mm. Ask us for other types such as E7018.' },
    { q: 'Do you deliver Golden Bridge welding rods in the UAE?', a: 'Yes. We are in Sharjah and supply workshops, contractors and traders across the UAE. Send a quote request with the quantity.' },
    { q: 'Which is better, 6013 or 7018?', a: '6013 is easier to use for general mild steel work. 7018 is a low-hydrogen rod for structural and higher-strength welds.' },
  ],
  related: [
    ['/pages/kiswel-welding-rods-uae/', 'Kiswel welding rods (6013 and 7018)'],
    ['/collections/welding/', 'All welding machines and electrodes'],
  ],
};

export const meshLanding: LandingMeta = {
  title: 'Wire Mesh Suppliers in UAE – Welded, Perforated, Woven',
  description: 'Wire mesh suppliers in the UAE: welded, PVC coated, perforated, woven, expanded and chain link mesh in GI and stainless steel. Send size and quantity for a quote.',
  path: '/pages/mesh-suppliers-uae/',
  h1: 'Wire Mesh Suppliers in UAE',
  intro:
    'We supply welded wire mesh, PVC coated mesh, perforated metal, stainless steel woven mesh, expanded metal and chain link fencing from Sharjah. Send us the mesh type, gauge, opening size and quantity and we will reply with a quote.',
  match: ['mesh', 'chain-link', 'binding-wire', 'wire-coil'],
  sections: [
    {
      heading: 'Types of wire mesh we supply',
      paragraphs: [
        'Welded wire mesh in galvanized iron, sold in rolls and sheets in several gauges. It is used for fencing, cages, concrete reinforcement and general fabrication.',
        'PVC coated welded mesh and PVC coated chain link give extra corrosion protection for boundary fences, gardens, sports areas and farms.',
        'Perforated metal and expanded metal in galvanized, aluminium and stainless steel for screens, guards, ventilation panels and filters. Stainless steel woven mesh in 201, 304 and 316 for filtration, sieving and industrial use.',
        'We also stock GI binding wire and stainless steel wire for tying rebar, fencing and general site work.',
      ],
    },
    {
      heading: 'How to get a mesh quote',
      paragraphs: ['Tell us the material (GI, PVC coated or stainless steel), wire gauge or thickness, opening size, roll or sheet size and the quantity. Add the items to your quote list or message us on WhatsApp +971 55 858 4900 and we will send pricing and availability. We supply contractors, fabricators and traders across the UAE.'],
    },
  ],
  faqs: [
    { q: 'What types of wire mesh do you supply in the UAE?', a: 'Welded wire mesh, PVC coated mesh, perforated metal, stainless steel woven mesh, expanded metal, chain link fence and binding wire.' },
    { q: 'Do you sell mesh in rolls or sheets?', a: 'Both. Welded wire mesh is available in rolls and sheets. Tell us the size you need and we will confirm.' },
    { q: 'Which stainless steel grades are available for woven mesh?', a: 'We list 201, 304 and 316 stainless steel woven wire mesh in various mesh sizes.' },
    { q: 'How do I get a price for wire mesh?', a: 'Send a quote request with the type, gauge, opening size and quantity, or WhatsApp +971 55 858 4900. We reply with pricing and availability.' },
  ],
  related: [
    ['/collections/mesh/', 'All wire mesh products'],
    ['/collections/fastners/', 'Bolts, nuts and fasteners'],
    ['/pages/bulk-special-product-request/', 'Bulk and special product request'],
  ],
};


export const dewaltDrillsLanding: LandingMeta = {
  title: "Authorized DeWALT Cordless Drills Dealer UAE – Get a Quote",
  description: "DeWALT 18V XR cordless drill drivers, hammer drills and impact drivers in the UAE, brushless models, genuine with warranty. Quote on WhatsApp +971 55 858 4900.",
  path: '/pages/dewalt-cordless-drills-uae/',
  h1: "Authorized DeWALT Cordless Drills Dealer in UAE",
  intro: "As an authorized DeWALT dealer, we supply genuine DeWALT cordless drill drivers, hammer drills and impact drivers from Sharjah, including 18V XR brushless kits and compact 12V models. Pick the model, add it to your quote list or WhatsApp us the quantity, and we reply with pricing and availability.",
  match: ["dewalt-dcd", "dewalt-dcf887"],
  sections: [
    { heading: "Choosing a DeWALT cordless drill", paragraphs: ["A drill driver suits drilling in wood and metal and driving screws. A hammer drill adds percussion for brick and masonry. An impact driver is for long screws and fasteners, where it gives more speed with less effort.", "Brushless 18V XR models give longer run time and less maintenance. Compact 12V models are lighter for overhead and tight-space work. Check the kit contents in each listing, since some models are sold as bare units and others with batteries and a charger."] },
    { heading: "DeWALT cordless drills for contractors in Sharjah, Dubai and across the UAE", paragraphs: ["We supply contractors, workshops and traders across the UAE from our shop in Sharjah. Send the model code and quantity for a bulk quote."] },
  ],
  faqs: [
    { q: "Which DeWALT cordless drills do you supply in the UAE?", a: "18V XR brushless drill drivers and hammer drills, a 54V FLEXVOLT hammer drill, compact 12V drill drivers and 18V impact drivers. Browse the models above." },
    { q: "Are these DeWALT drills genuine?", a: "Yes. We supply genuine DeWALT tools with warranty." },
    { q: "How do I get a price?", a: "Prices are on request. Add the drill to your quote list or WhatsApp +971 55 858 4900 with the model and quantity." },
    { q: "What is the difference between a drill driver and a hammer drill?", a: "A hammer drill adds a hammering action for brick and masonry. A drill driver is for wood, metal and screws." },
  ],
  related: [
    ["/pages/dewalt-sds-rotary-hammers-uae/", "DeWALT SDS rotary hammers"],
    ["/pages/dewalt-impact-wrenches-uae/", "DeWALT impact wrenches"],
    ["/collections/dewalt/", "All DeWALT tools"],
    ["/collections/makita/", "Makita tools"],
  ],
};

export const dewaltSdsLanding: LandingMeta = {
  title: "Authorized DeWALT SDS Hammers Dealer UAE – Get a Quote",
  description: "DeWALT SDS Plus and SDS Max rotary hammers, demolition and chipping hammers in the UAE. Genuine with warranty. Send model and quantity: +971 55 858 4900.",
  path: '/pages/dewalt-sds-rotary-hammers-uae/',
  h1: "Authorized DeWALT SDS Rotary and Demolition Hammers Dealer in UAE",
  intro: "As an authorized DeWALT dealer, we supply DeWALT SDS Plus and SDS Max rotary hammers, 5 to 30 kg demolition hammers and chipping hammers from Sharjah, including 18V and 54V cordless SDS Plus models. Send the model and quantity and we reply with a quote.",
  match: ["dewalt-d25", "dewalt-dch"],
  sections: [
    { heading: "SDS Plus or SDS Max: which DeWALT hammer to choose", paragraphs: ["SDS Plus rotary hammers suit anchor holes and drilling in concrete up to about 32 mm, and are lighter for overhead work. SDS Max rotary hammers handle larger holes and heavier chiselling in concrete and masonry.", "Demolition and chipping hammers are for breaking concrete, chasing and demolition. Heavier models give more impact energy but need more handling, so match the weight class to the job.", "Several corded models are listed in 110V and 230V versions. Check the voltage in the model name before ordering."] },
    { heading: "DeWALT SDS hammers for contractors across the UAE", paragraphs: ["We supply contractors, demolition crews and fit-out companies across the UAE. SDS drill bits for these hammers are also in stock. Ask us for bulk pricing."] },
  ],
  faqs: [
    { q: "Which DeWALT SDS hammers do you supply?", a: "SDS Plus and SDS Max rotary hammers, 18V and 54V cordless SDS Plus hammers, demolition hammers from about 5.9 kg to 30 kg class, and SDS Max chipping hammers." },
    { q: "Do you also sell SDS drill bits?", a: "Yes. DeWALT SDS Plus concrete and masonry bits from 6 mm to 22 mm are listed in the DeWALT collection." },
    { q: "Are 110V models available?", a: "Some models are listed in 110V versions for sites that run on 110V. Check the voltage in each name or ask us." },
    { q: "How do I get a quote?", a: "Prices are on request. Add the tool to your quote list or WhatsApp +971 55 858 4900 with the model and quantity." },
  ],
  related: [
    ["/pages/dewalt-cordless-drills-uae/", "DeWALT cordless drills"],
    ["/pages/dewalt-angle-grinders-uae/", "DeWALT angle grinders"],
    ["/collections/drill-bits/", "SDS drill bits"],
    ["/collections/dewalt/", "All DeWALT tools"],
  ],
};

export const dewaltGrindersLanding: LandingMeta = {
  title: "Authorized DeWALT Angle Grinders Dealer UAE – Get a Quote",
  description: "DeWALT angle grinders in the UAE: 100 mm to 230 mm corded and 18V XR cordless models, genuine with warranty. Send model and quantity: +971 55 858 4900.",
  path: '/pages/dewalt-angle-grinders-uae/',
  h1: "Authorized DeWALT Angle Grinders Dealer in UAE",
  intro: "As an authorized DeWALT dealer, we supply DeWALT angle grinders from small 100 mm models to heavy-duty 230 mm grinders, plus 18V XR brushless cordless grinders and a die grinder. Send the model and quantity for a quote.",
  match: ["dewalt-dcg", "dewalt-dwe4", "dewalt-dwe49"],
  sections: [
    { heading: "Which DeWALT angle grinder size to choose", paragraphs: ["100 to 125 mm (4 to 5 inch) grinders are the everyday choice for cutting, grinding and cleaning welds. 180 and 230 mm (7 and 9 inch) grinders are for heavy cutting and grinding on structural steel and masonry.", "Paddle switch models stop when you let go, which is safer for site use. Cordless 18V XR brushless grinders remove the cable for work away from power."] },
    { heading: "Discs and accessories", paragraphs: ["We also supply DeWALT cutting and grinding discs and diamond blades. See the abrasives collection for sizes."] },
  ],
  faqs: [
    { q: "Which DeWALT angle grinder sizes do you have?", a: "100, 115, 125, 180 and 230 mm corded grinders, and 125 mm 18V XR brushless cordless grinders." },
    { q: "Do you supply cutting and grinding discs?", a: "Yes. DeWALT cutting, grinding and diamond discs are listed in the abrasives collection." },
    { q: "How do I get a price?", a: "Prices are on request. Add the grinder to your quote list or WhatsApp +971 55 858 4900 with the model and quantity." },
  ],
  related: [
    ["/collections/abrasives/", "Cutting and grinding discs"],
    ["/pages/dewalt-saws-uae/", "DeWALT saws"],
    ["/collections/dewalt/", "All DeWALT tools"],
    ["/collections/makita/", "Makita tools"],
  ],
};

export const dewaltImpactLanding: LandingMeta = {
  title: "Authorized DeWALT Impact Wrenches Dealer UAE – Get a Quote",
  description: "DeWALT 18V XR brushless impact wrenches and impact drivers in the UAE, 1/2 inch and 3/4 inch, genuine with warranty. Quote on WhatsApp +971 55 858 4900.",
  path: '/pages/dewalt-impact-wrenches-uae/',
  h1: "Authorized DeWALT Impact Wrenches Dealer in UAE",
  intro: "As an authorized DeWALT dealer, we supply DeWALT 18V XR brushless impact wrenches in 1/2 inch and 3/4 inch drive, corded 1/2 and 3/4 inch models, and impact drivers. Send the model and quantity and we reply with a quote.",
  match: ["dewalt-dcf", "dewalt-dw292", "dewalt-dw294"],
  sections: [
    { heading: "Choosing a DeWALT impact wrench", paragraphs: ["1/2 inch compact models suit automotive, light structural and general fastening work. High-torque 1/2 inch and 3/4 inch models are for steel erection, wheels and heavy equipment. Compare the torque figure in each listing.", "Corded 440 Nm models suit workshops with fixed power. Cordless 18V XR brushless models give freedom on site."] },
    { heading: "For garages, fleets and contractors", paragraphs: ["We supply garages, fleets and contractors across the UAE from Sharjah. Ask for bulk pricing."] },
  ],
  faqs: [
    { q: "Which DeWALT impact wrenches do you supply?", a: "18V XR brushless 1/2 inch compact and high-torque models, a 3/4 inch high-torque model, and corded 1/2 and 3/4 inch 440 Nm wrenches." },
    { q: "Do you have impact drivers too?", a: "Yes. See the 18V XR brushless impact driver listed above." },
    { q: "How do I get a price?", a: "Prices are on request. Add the tool to your quote list or WhatsApp +971 55 858 4900 with the model and quantity." },
  ],
  related: [
    ["/pages/dewalt-cordless-drills-uae/", "DeWALT cordless drills"],
    ["/pages/dewalt-angle-grinders-uae/", "DeWALT angle grinders"],
    ["/collections/dewalt/", "All DeWALT tools"],
    ["/collections/air-compressors/", "Air compressors"],
  ],
};

export const dewaltSawsLanding: LandingMeta = {
  title: "Authorized DeWALT Saws Dealer UAE – Get a Quote",
  description: "DeWALT circular saws, chop saws, mitre saws, jigsaws, reciprocating saws and table saws in the UAE, genuine with warranty. Quote: +971 55 858 4900.",
  path: '/pages/dewalt-saws-uae/',
  h1: "Authorized DeWALT Saws Dealer in UAE",
  intro: "As an authorized DeWALT dealer, we supply DeWALT circular saws, 355 mm metal chop saws, mitre saws, jigsaws, reciprocating saws, a table saw and 54V FLEXVOLT cordless saws from Sharjah. Send the model and quantity for a quote.",
  match: ["dewalt-dcs", "dewalt-dhs", "dewalt-dwe305", "dewalt-dwe349", "dewalt-dwe5615", "dewalt-dwe7492", "dewalt-dw714", "dewalt-d23700", "dewalt-d28730", "dewalt-dck2012"],
  sections: [
    { heading: "Choosing a DeWALT saw", paragraphs: ["Circular saws and table saws make straight cuts in timber and boards. Mitre saws are for accurate angled cuts in trim and framing. A 355 mm chop saw cuts steel sections in fabrication workshops. Jigsaws cut curves, and reciprocating saws are for demolition and rough cutting.", "Cordless 18V XR and 54V FLEXVOLT saws are useful where power is limited. Corded models give steady power for workshops."] },
    { heading: "For workshops and sites across the UAE", paragraphs: ["We supply carpenters, fabricators and contractors across the UAE. Send the model code and quantity for a quote."] },
  ],
  faqs: [
    { q: "Which DeWALT saws do you supply?", a: "Circular saws, a 355 mm metal chop saw, a 10 inch compound mitre saw, jigsaws, reciprocating saws, a table saw and 54V FLEXVOLT cordless saws." },
    { q: "Do you have a metal cutting chop saw?", a: "Yes. DeWALT 355 mm metal cutting chop saws are listed in 230V and 110V versions." },
    { q: "How do I get a price?", a: "Prices are on request. Add the saw to your quote list or WhatsApp +971 55 858 4900 with the model and quantity." },
  ],
  related: [
    ["/pages/dewalt-angle-grinders-uae/", "DeWALT angle grinders"],
    ["/pages/dewalt-sds-rotary-hammers-uae/", "DeWALT SDS hammers"],
    ["/collections/dewalt/", "All DeWALT tools"],
    ["/collections/abrasives/", "Cutting and grinding discs"],
  ],
};
