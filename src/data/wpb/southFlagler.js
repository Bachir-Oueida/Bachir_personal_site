// South Flagler House co-broker page content.
// All copy is the approved text from "Approved Copy & Design Guidelines" (Nov 2026, pages 6-8)
// and the "Co-Broker Marketing Guidelines" two-pager. Use it word for word.
// Floor plans are never linked here. Only starting pricing is shown.

export const southFlagler = {
  slug: "south-flagler-house",
  name: "South Flagler House",
  section: "West Palm Beach",
  address: "1355 South Flagler Drive, West Palm Beach",
  website: "southflaglerhouse.com",
  websiteUrl: "https://southflaglerhouse.com",
  metaTitle: "South Flagler House: Luxury Residences in West Palm Beach",
  metaDescription:
    "South Flagler House is a two-tower residence address at 1355 South Flagler Drive in West Palm Beach, with 95 residences, architecture by Robert A.M. Stern Architects and interiors by Pembrooke & Ives. Exclusive sales by Adam McPherson of Related Ross Sales.",

  // Logos. The South Flagler House mark has not been supplied yet, so a text wordmark stands in.
  // When the supplied file is added, set building to { src, width, height } as on Edgeworth.
  logos: {
    building: null,
    relatedRoss: {
      white: { src: "/images/wpb/edgeworth/logo-related-ross-white.png", width: 1379, height: 306 },
      black: { src: "/images/wpb/edgeworth/logo-related-ross-black.png", width: 1379, height: 306 },
    },
  },

  hero: {
    leadHeadline: "A Timeless Waterfront Masterpiece",
    supportingLine: "Estate Living in the Sky",
    tagline: "A Once-in-a-Lifetime Address",
    image: "/images/wpb/south-flagler-house/3764.webp",
    imageAlt: "South Flagler House aerial rendering at dusk on South Flagler Drive in West Palm Beach",
  },

  // Key facts (from the Co-Broker two-pager)
  highlights: [
    { value: "From $7.9M", label: "Starting Price" },
    { value: "95", label: "Residences" },
    { value: "2–4", label: "Bedrooms" },
    { value: "March 2027", label: "Arriving" },
  ],

  facts: [
    { label: "Address", value: "1355 South Flagler Drive, West Palm Beach" },
    { label: "Towers", value: "Two 28-story limestone-clad towers" },
    {
      label: "Design Team",
      value: "Architecture by Robert A.M. Stern Architects · Interiors by Pembrooke & Ives",
    },
    {
      label: "Amenities",
      value:
        "50,000 SF of amenities: 25-meter lap pool, men’s and women’s spas, residents-only restaurant, pickleball, golf simulator",
    },
    {
      label: "Arrival",
      value: "360-foot private driveway and motor court; 24-hour lobby attendant and valet",
    },
  ],

  intro: {
    tagline: "A Timeless Waterfront Masterpiece",
    paragraphs: [
      "In an idyllic waterfront location overlooking the Intracoastal, Palm Beach Island, and iconic Worth Avenue, South Flagler House is the first and only residential high-rise in Palm Beach County that globally renowned Robert A. M. Stern Architects has designed. Crafted with a meticulous eye for quality and detail, the result is a masterpiece of timeless character and elegance to be enjoyed for generations to come.",
    ],
  },

  // Film (the amenities video supplied with the renderings). Shown after the introduction.
  film: {
    src: "/videos/wpb/south-flagler-house-film.mp4",
    poster: "/images/wpb/south-flagler-house/3738.webp",
    label: "The Film",
  },

  sections: [
    {
      id: "architecture",
      layout: "classic",
      tagline: "Designed for Rarefied Living",
      paragraphs: [
        "South Flagler House epitomizes the uncompromising quality and effortless lifestyle that visionary developer Related Ross assures, partnered with Robert A.M. Stern Architects and interior design firm Pembrooke & Ives. Artfully combining the vibrant spirit and neoclassical grandeur of West Palm Beach with the conveniences and comforts of contemporary luxury living, the property stands as a significant new landmark on Florida’s legendary Gold Coast.",
      ],
      images: [
        { src: "/images/wpb/south-flagler-house/3762.webp", alt: "South Flagler House twin towers rendering over the Intracoastal" },
        { src: "/images/wpb/south-flagler-house/3766.webp", alt: "South Flagler House balcony and limestone detail" },
      ],
    },
    {
      id: "landmark",
      layout: "full",
      tagline: "An Inspirational Landmark",
      paragraphs: [
        "South Flagler House reflects the soul and energy of its community and the neighborhood’s design ethos with classic details and contextual materiality. Two 28-story structures soar from a unifying podium lined with stepped gardens and guest suites; while floor-to-ceiling windows maximize the stunning, wrap around panoramas of water, city, and sky.",
      ],
      images: [{ src: "/images/wpb/south-flagler-house/3760.webp", alt: "South Flagler House limestone tower rendering" }],
    },
    {
      id: "residences",
      layout: "classic",
      tagline: "Elevated Living",
      paragraphs: [
        "Pembrooke & Ives’ contemporary aesthetic perfectly complements Robert A.M. Stern Architect’s timeless style, resulting in soulful spaces designed for modern living. Bespoke furnishings are of the highest quality, with materials carefully selected to impart a tangible sense of place. A selection of top of the line finishes are available. Lofty ceilings create abundant space and light; while floor-to-ceiling windows frame the magnificent views.",
      ],
      images: [
        { src: "/images/wpb/south-flagler-house/4268.webp", alt: "South Flagler House living room with terrace views" },
        { src: "/images/wpb/south-flagler-house/4276.webp", alt: "South Flagler House kitchen with island" },
      ],
    },
    {
      id: "amenities",
      layout: "classic",
      tagline: "An Effortless Lifestyle",
      paragraphs: [
        "From comprehensive sports, spa, and fitness facilities to children’s recreation areas, South Flagler House offers its residents of all ages a rich diversity of exceptional on-site amenities. The swimming pool with its vanishing edge and stunning Lake Worth Lagoon views is adorned by private cabanas and connects to a host of indoor and outdoor social spaces. These include a sunset terrace, entertainment lounge with catering kitchen, two private dining rooms, wine room, and a library. Executive office spaces and conference rooms meet business needs.",
      ],
      images: [
        { src: "/images/wpb/south-flagler-house/3737.webp", alt: "South Flagler House pool with lagoon views" },
        { src: "/images/wpb/south-flagler-house/3741.webp", alt: "South Flagler House private bar" },
      ],
    },
    {
      id: "well-being",
      layout: "classic",
      tagline: "Amplified Well-Being",
      paragraphs: [
        "The fitness facilities include an indoor pickleball court and lounge, a golf simulator, and private training studios. Residents have access to a comprehensive fitness center, as well as outdoor lawns for Pilates, yoga, and workout sessions. The serene spa features treatment rooms, a beauty salon, and unisex hydrotherapy. While changing areas feature vitality pools, ice plunge pools, steam rooms, and saunas.",
      ],
      images: [
        { src: "/images/wpb/south-flagler-house/3746.webp", alt: "South Flagler House fitness center" },
        { src: "/images/wpb/south-flagler-house/3797.webp", alt: "South Flagler House spa pool" },
      ],
    },
    {
      id: "neighborhood",
      layout: "statement",
      tagline: "A World of Exploration",
      paragraphs: [
        "Within a mere five-minute drive of South Flagler House discover Worth Avenue’s four famous blocks in Palm Beach across the span of Royal Park Bridge, downtown’s CityPlace abuzz with restaurants and shopping, and the Kravis Center for the Performing Arts, which hosts concerts, plays, and dance performances in its four magnificent theaters. The Ann Norton Sculpture Gardens rest a 10-minute amble south along the water; while the Royal Poinciana Plaza is just two miles north.",
      ],
      images: [],
    },
  ],

  // Approved quotes for South Flagler House (copy guidelines, page 7)
  quotes: [
    {
      text: "We’ve brought together an incredibly talented team of professionals from the architects, to the interior designers and the landscape architects. Everyone brought their best ideas to the table, and the result is a true masterpiece.",
      name: "Stephen M. Ross",
      role: "CEO and Chairman, Related Ross",
    },
    {
      text: "Great design is in the details, whether in fashion, furniture, interiors or architecture—details drive design.",
      name: "Andrew Sheinman",
      role: "Founder, Pembrooke & Ives",
    },
  ],

  // Design team credits (approved partner credits)
  designTeam: [
    {
      heading: "Robert A.M. Stern Architects · Architecture",
      paragraphs: ["Architecture by Robert A.M. Stern Architects."],
    },
    {
      heading: "Pembrooke & Ives · Interiors",
      paragraphs: ["Interiors by Pembrooke & Ives."],
    },
  ],

  // Related Ross section (shared Related Ross copy from the approved guidelines)
  relatedRoss: [
    {
      heading: "Trust in a Legacy of Landmarks",
      paragraphs: [
        "Led by Stephen Ross, Related Ross is a West Palm Beach-based development firm with an unparalleled record in luxury residential and mixed-use development. The company has shaped the transformation of West Palm Beach through projects including CityPlace, Shorecrest, and South Flagler House.",
        "Related Ross develops, manages, and programs each property in perpetuity. The same vision that creates each building sustains it, through Related Management and Related Life.",
      ],
    },
  ],

  exclusiveSalesLine: "Exclusive sales by Adam McPherson of Related Ross Sales.",

  // Your details (the broker may add name, phone, email and brokerage logo)
  agent: {
    name: "Bachir Oueida",
    phoneDisplay: "310.722.7727",
    phoneHref: "tel:+13107227727",
    email: "bachir@oueida.com",
    brokerageLogo: "/logos/douglas-elliman-white.png", // sits on the dark inquiry panel
    brokerageLogoAlt: "Douglas Elliman",
  },

  // Starting price only. Floor plans and pricing beyond the starting price are private.
  privacyNote:
    "Floor plans and pricing beyond the starting price are shared by private appointment only.",

  // Full disclaimer, as written in the Co-Broker Marketing Guidelines.
  disclaimer:
    'WE ARE PLEDGED TO THE LETTER AND SPIRIT OF THE U.S. POLICY FOR ACHIEVEMENT OF EQUAL HOUSING OPPORTUNITY THROUGHOUT THE NATION. WE ENCOURAGE AND SUPPORT AN AFFIRMATIVE ADVERTISING AND MARKETING PROGRAM IN WHICH THERE ARE NO BARRIERS TO OBTAINING HOUSING BECAUSE OF RACE, COLOR, RELIGION, SEX, HANDICAP, FAMILIAL STATUS OR NATIONAL ORIGIN. This is not an offer to sell or solicitation of offers to buy the condominium units in jurisdictions where such offer or solicitation cannot be made or are otherwise prohibited by law, and your eligibility for purchase will depend upon your state of residency. This offering is made only by the offering documents for the condominium, and no statement should be relied upon if not made in the offering documents. The features, amenities, designs, design professionals, finishes and specifications are proposed only, and the Developer reserves the right to modify, substitute, revise or withdraw any or all of the same in its sole discretion and without prior notice. Any references to sizes, areas, ceiling heights or dimensions are approximate and subject to change. This Condominium is being developed by SFH Owner LLC, a Delaware limited liability company ("Developer"). Any and all statements, disclosures and/or representations shall be deemed made by Developer and not Related Ross, any principal of Related Ross and/or any affiliates, and any purchaser agrees to look solely to Developer (and not to Related Ross and/or any of its affiliates or principals) with respect to any and all matters relating to the marketing and/or development of the Condominium and with respect to the sales of units in the Condominium. The complete offering terms are available from the Sponsor, SFH Owner LLC, 360 South Rosemary Avenue, Suite 800, West Palm Beach, Florida 33401; File No. CP23-0115; South Flagler House Condominium, 1355 South Flagler Drive, West Palm Beach, Florida 33401. ORAL REPRESENTATIONS CANNOT BE RELIED UPON AS CORRECTLY STATING THE REPRESENTATIONS OF THE DEVELOPER. FOR CORRECT REPRESENTATIONS, MAKE REFERENCE TO THIS BROCHURE AND TO THE DOCUMENTS REQUIRED BY SECTION 718.503, FLORIDA STATUTES, TO BE FURNISHED BY A DEVELOPER TO A BUYER OR LESSEE.',

  ctaLabel: "Inquire Privately",
};
