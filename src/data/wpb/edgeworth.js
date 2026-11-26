// Edgeworth co-broker page content.
// All copy is the approved text from "Approved Copy & Design Guidelines" (Nov 2026)
// and the "Co-Broker Marketing Guidelines" two-pager. Use it word for word.
// Floor plans are never linked here. Only starting pricing is shown.

export const edgeworth = {
  slug: "edgeworth",
  name: "Edgeworth",
  section: "West Palm Beach",
  address: "1155 South Flagler Drive, West Palm Beach",
  website: "edgeworthwpb.com",
  websiteUrl: "https://edgeworthwpb.com",
  metaTitle: "Edgeworth: Luxury Residences in West Palm Beach",
  metaDescription:
    "Edgeworth is a two-tower residence address at 1155 South Flagler Drive in West Palm Beach, with 184 residences, architecture by KPF and interiors by Tara Bernerd & Partners and MAWD | March and White Design. Exclusive sales by Adam McPherson of Related Ross Sales.",

  // Supplied logo files. The Edgeworth mark is white only, so it always sits on dark panels.
  // The Related Ross logo is used in white or black only (recolored from the supplied file).
  logos: {
    building: { src: "/images/wpb/edgeworth/logo-edgeworth-white.svg", width: 200, height: 52 },
    relatedRoss: {
      white: { src: "/images/wpb/edgeworth/logo-related-ross-white.png", width: 1379, height: 306 },
      black: { src: "/images/wpb/edgeworth/logo-related-ross-black.png", width: 1379, height: 306 },
    },
  },

  // Brand headlines and taglines
  hero: {
    leadHeadline: "Extraordinary in Every Sense",
    supportingLine: "Every Detail Considered. Every Moment Felt.",
    tagline: "One of Its Kind",
    image: "/images/wpb/edgeworth/hero-exterior.webp",
    imageAlt: "Edgeworth exterior rendering on South Flagler Drive in West Palm Beach",
  },

  // Key facts (from the two-pager, wording kept as supplied)
  highlights: [
    { value: "From $5.5M", label: "Starting Price" },
    { value: "184", label: "Residences" },
    { value: "2–5", label: "Bedrooms" },
    { value: "2030", label: "Arriving" },
  ],

  facts: [
    { label: "Address", value: "1155 South Flagler Drive, West Palm Beach" },
    { label: "Towers", value: "Two 28-story towers" },
    {
      label: "Design Team",
      value:
        "Architecture by KPF · Residential interiors by MAWD | March and White Design · Lobby & Amenity interiors by Tara Bernerd & Partners",
    },
    {
      label: "Amenities",
      value:
        "93,000+ SF of indoor-outdoor amenities: 55,000 SF waterfront terrace, 82 ft lap pool, Racquet Club (tennis, padel, pickleball), hydrothermal spa",
    },
    {
      label: "Views",
      value:
        "Private elevator entry; floor-to-ceiling windows; views of the Intracoastal, Palm Beach Island and the Atlantic",
    },
  ],

  // Page sections. Each tagline is paired with its approved body copy.
  // Images are from public/images/wpb/edgeworth. Captions are not supplied for Edgeworth.
  intro: {
    tagline: "One of Its Kind",
    paragraphs: [
      "Edgeworth is a rare address. Two towers that embody the rhythm of West Palm Beach, poised between the ease of the waterfront and a city alive with vivid energy. 184 luxury residences where every discipline is orchestrated in harmony, with interiors by Tara Bernerd & Partners and MAWD | March and White Design, architecture by KPF, and the guiding vision of Related Ross. Rhythmic architecture, graceful interiors, and bespoke amenities are complemented by an intuitive standard of service—shaping a home that heightens the senses.",
    ],
  },

  sections: [
    {
      id: "life-beyond-compare",
      layout: "classic",
      tagline: "A Life Beyond Compare",
      paragraphs: [
        "Here, every facet of life in the Palm Beaches is elevated to its highest expression. Every detail considered. Every moment felt.",
        "Designed to engage the senses, Edgeworth is a place where luxury is woven into the rhythm of the day. From sweeping views of the Intracoastal to 93,000 square feet of indoor-outdoor amenities that enrich daily life, each element is carefully considered to elevate residents’ experience.",
      ],
      images: [{ src: "/images/wpb/edgeworth/amenity-lobby.jpg", alt: "Edgeworth lobby and amenity interior" }],
    },
    {
      id: "architecture",
      layout: "classic",
      tagline: "Fluid in Form",
      paragraphs: [
        "Designed by KPF, Edgeworth traces undulating forms that soften the skyline and embrace the waterfront. A palette of crafted finishes lend texture, warmth, and depth and ground its graceful curves in rich substance. Together, movement and material create a dialogue between home and horizon.",
      ],
      images: [
        { src: "/images/wpb/edgeworth/architecture-1.webp", alt: "Edgeworth architecture rendering" },
        { src: "/images/wpb/edgeworth/architecture-3.webp", alt: "Edgeworth architecture rendering, detail" },
      ],
    },
    {
      id: "residences",
      layout: "classic",
      tagline: "Style With Substance",
      paragraphs: [
        "Stepping into an Edgeworth residence brings an immediate sense of ease. High ceilings and floor-to-ceiling windows draw the Intracoastal into view, while flowing layouts, expansive terraces, and private elevator arrivals allow life to move with remarkable freedom. Thoughtful details elevate daily rituals, creating spaces that feel as exceptional to live in as they are to behold.",
      ],
      images: [
        { src: "/images/wpb/edgeworth/residence-living.webp", alt: "Edgeworth residence living room" },
        { src: "/images/wpb/edgeworth/residence-terrace.webp", alt: "Edgeworth residence terrace" },
      ],
    },
    {
      id: "interiors",
      tagline: "Beauty Within Interiors",
      paragraphs: [
        "For MAWD | March and White Design, beauty is found in balance. Edgeworth’s interiors are inspired by the sculptural language and material character of the architecture itself. Natural materials, contemporary forms, and refined detailing come together with warmth and softness.",
        "The vision takes shape in two distinct palettes—the light and luminous Jasmine, and the rich and layered Hibiscus. Each captures a contemporary expression of timeless sophistication, relaxed in spirit and imbued with the sensibility of the Riviera.",
      ],
      images: [
        { src: "/images/wpb/edgeworth/residence-kitchen.webp", alt: "Edgeworth residence kitchen" },
        { src: "/images/wpb/edgeworth/residence-bedroom.webp", alt: "Edgeworth residence bedroom" },
        { src: "/images/wpb/edgeworth/residence-bathroom.webp", alt: "Edgeworth residence primary bathroom" },
      ],
    },
    {
      id: "amenities",
      tagline: "A World of Your Own",
      paragraphs: [
        "At Edgeworth, well-being is a way of life. Amenities designed by Tara Bernerd & Partners and wellness experiences in partnership with Bradford Wellness bring together spaces to gather, move, restore, dine, play, and connect. More than a collection of amenities, they are a world of their own — enriching every facet of daily life.",
        "Conceived as a private club exclusive to residents, Edgeworth’s amenity spaces elevate every moment of the day, from morning workouts to lunch meetings, afternoon spa treatments, and evenings spent socializing with friends over a beautiful dinner.",
      ],
      images: [
        { src: "/images/wpb/edgeworth/amenity-cabana.jpg", alt: "Edgeworth amenity cabana", ratio: "1 / 1" },
        { src: "/images/wpb/edgeworth/architecture-5.webp", alt: "Aerial view of the Edgeworth waterfront terrace" },
      ],
    },
    {
      id: "spa",
      tagline: "A Sense of Presence",
      paragraphs: [
        "The path to well-being is guided by the senses. Across Edgeworth’s immersive wellness pavilion, hydrothermal experiences shift between contrasts—from hot and cold vitality pools to a steam room, sauna, Himalayan salt room, and restorative rituals. Private treatments offer moments of serenity, while spaces for shared practice invite connection, creating an environment where renewal is both personal and collective.",
      ],
      images: [{ src: "/images/wpb/edgeworth/amenity-spa.jpg", alt: "Edgeworth spa and wellness pavilion" }],
    },
    {
      id: "pool",
      layout: "full",
      tagline: "A Vision of Blue",
      paragraphs: [
        "From the 55,000-square-foot waterfront terrace, layers of blue stretch beyond the eye. Water, sky, and landscape dissolve into one, moving in harmony with the Intracoastal. Days drift from sunlit swims in the 82-foot lap pool to unhurried afternoons in a private cabana. Life follows the gentle cadence of the water, each moment flowing into the next.",
      ],
      images: [{ src: "/images/wpb/edgeworth/amenity-pool.jpg", alt: "Edgeworth pool and waterfront terrace" }],
    },
    {
      id: "racquet-club",
      tagline: "Court Advantage",
      paragraphs: [
        "Developed in collaboration with Set Point Tennis, the Edgeworth Racquet Club brings the spirit of the sporting life home. Tennis, padel, and pickleball create a natural setting for competition and camaraderie, while a dedicated pro shop completes the club experience. From impromptu games to a regular schedule of clinics, social tournaments, and exclusive events, the court is yours.",
      ],
      images: [
        { src: "/images/wpb/edgeworth/amenity-padel.jpg", alt: "Edgeworth Racquet Club padel courts" },
        { src: "/images/wpb/edgeworth/amenity-tennis.jpg", alt: "Edgeworth Racquet Club tennis courts" },
      ],
    },
    {
      id: "fitness",
      layout: "statement",
      tagline: "Made for Momentum",
      paragraphs: [
        "Edgeworth’s two-level Fitness Studio is a space that propels you forward. Movement becomes more than routine. It is a source of vitality—awakening the senses, strengthening the body, and inspiring the energy that carries you through every part of the day.",
      ],
      images: [],
    },
    {
      id: "pursuits",
      tagline: "For Every Pursuit",
      paragraphs: [
        "From focus to play, Edgeworth makes room for every pursuit. Beautifully appointed spaces bring inspiration to the work day, while games and leisure offer a welcome counterpoint—time to unwind, connect, and enjoy the pleasure of play.",
        "A private restaurant on the amenity level serves as an intimate setting reserved for residents, where taste extends from the table to the company. Meanwhile, our waterfront restaurant is open to the city, bringing West Palm Beach’s culinary spirit into the fold.",
      ],
      images: [{ src: "/images/wpb/edgeworth/amenity-restaurant.jpg", alt: "Edgeworth waterfront restaurant" }],
    },
    {
      id: "community",
      layout: "statement",
      tagline: "A Culture of Connection",
      paragraphs: [
        "The true essence of Edgeworth lives in the people who call it home. Here, living well is shared—through movement, conversation, celebration, and the rituals that become part of everyday life. Edgeworth’s social spaces host a full calendar of wellness, culinary, and cultural events exclusive to our community of residents — a signature offering courtesy of Related Life.",
      ],
      images: [],
    },
    {
      id: "west-palm-beach",
      layout: "full",
      tagline: "A West Palm Perspective",
      paragraphs: [
        "There is a distinct tempo to West Palm Beach. The Intracoastal sets the pace, while a growing downtown brings new energy to the city. A flourishing culture of art, cuisine, and design gives it soul. An acclaimed restaurant scene, boutiques, galleries, gardens, nearby beaches, and cultural landmarks give every outing the promise of discovery.",
        "Located on the coveted South Flagler Drive, Edgeworth is surrounded by the best of West Palm Beach, and just minutes from everything Palm Beach Island has to offer. With views stretching across the Atlantic, it’s no surprise that this picturesque corner of South Florida is drawing the country’s most discerning residents every day.",
      ],
      images: [
        {
          src: "/images/wpb/edgeworth/architecture-7.webp",
          alt: "Edgeworth entrance and motor court on South Flagler Drive",
        },
      ],
    },
  ],

  // Design team credits
  designTeam: [
    {
      heading: "KPF · Architecture",
      paragraphs: [
        "Founded in 1976, KPF has spent 50 years creating some of the world’s most recognized structures. The practice is known for organic tower forms that optimize views, connect to their environment, and carry genuine presence. At Edgeworth, that means two buildings that feel like they were always meant to be here.",
      ],
    },
    {
      heading: "Tara Bernerd & Partners · Lobby & Amenity Interiors",
      paragraphs: [
        "Tara Bernerd & Partners is responsible for the lifestyle interiors at Edgeworth, including the amenity spaces, spa, wellness pavilion, lounge areas, private dining and waterfront restaurant. Bringing the same considered approach to the shared spaces as to the residential studios, the practice has created a sense of continuity throughout. Every amenity, every threshold and every surface residents encounter outside their own front door reflects Tara Bernerd & Partners’ distinctive approach to design: considered, layered and inherently welcoming.",
      ],
    },
    {
      heading: "MAWD | March and White Design · Residential Interiors",
      paragraphs: [
        "Established in 2010 with studios in London, New York, Los Angeles, and Dubai, MAWD | March and White Design brings a global perspective to interiors that evoke the emotion and spirit of each project’s location. At Edgeworth, that spirit is Riviera: warm, refined, effortless, and grounded in natural materials that improve with time.",
      ],
    },
  ],

  // Related Ross section
  relatedRoss: [
    {
      heading: "West Palm Beach Roots. Global Perspective.",
      paragraphs: [
        "Led by Stephen Ross, Related Ross is a West Palm Beach-based development firm with an unparalleled record in luxury residential and mixed-use development. The company has shaped the transformation of West Palm Beach through projects including CityPlace, Shorecrest, and South Flagler House.",
        "Related Ross develops, manages, and programs each property in perpetuity. The same vision that creates each building sustains it, through Related Management and Related Life.",
      ],
    },
    {
      heading: "A Legacy of Service",
      paragraphs: [
        "Related Ross is committed to managing each property with the same enduring standard of care that went into the architecture itself.",
        "The details of daily life are our passion: a 24-hour attended lobby, a full-time concierge, and a dedicated Lifestyle Director who handles dining reservations, travel coordination, and resident programming.",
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
    'WE ARE PLEDGED TO THE LETTER AND SPIRIT OF THE U.S. POLICY FOR ACHIEVEMENT OF EQUAL HOUSING OPPORTUNITY THROUGHOUT THE NATION. WE ENCOURAGE AND SUPPORT AN AFFIRMATIVE ADVERTISING AND MARKETING PROGRAM IN WHICH THERE ARE NO BARRIERS TO OBTAINING HOUSING BECAUSE OF RACE, COLOR, RELIGION, SEX, HANDICAP, FAMILIAL STATUS OR NATIONAL ORIGIN. This is not an offer to sell or solicitation of offers to buy the condominium units in jurisdictions where such offer or solicitation cannot be made or are otherwise prohibited by law, and your eligibility for purchase will depend upon your state of residency. This offering is made only by the offering documents for the condominium, and no statement should be relied upon if not made in the offering documents. The features, amenities, designs, design professionals, finishes and specifications are proposed only, and the Developer reserves the right to modify, substitute, revise or withdraw any or all of the same in its sole discretion and without prior notice. Any references to sizes, areas, ceiling heights or dimensions are approximate and subject to change. This Condominium is being developed by Related-Frisbie Flagler Property Owner, LLC, a Delaware limited liability company ("Developer"). Any and all statements, disclosures and/or representations shall be deemed made by Developer and not Related Ross, any principal of Related Ross and/or any affiliates, and any purchaser agrees to look solely to Developer (and not to Related Ross and/or any of its affiliates or principals) with respect to any and all matters relating to the marketing and/or development of the Condominium and with respect to the sales of units in the Condominium. ORAL REPRESENTATIONS CANNOT BE RELIED UPON AS CORRECTLY STATING THE REPRESENTATIONS OF THE DEVELOPER. FOR CORRECT REPRESENTATIONS, MAKE REFERENCE TO THIS BROCHURE AND TO THE DOCUMENTS REQUIRED BY SECTION 718.503, FLORIDA STATUTES, TO BE FURNISHED BY A DEVELOPER TO A BUYER OR LESSEE.',

  ctaLabel: "Inquire Privately",

  // Supplied film. Shown after the introduction, played on demand.
  film: {
    src: "/videos/wpb/edgeworth-film.webm",
    poster: "/images/wpb/edgeworth/hero-exterior.webp",
    label: "The Film",
  },
};
