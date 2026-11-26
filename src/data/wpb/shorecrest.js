// Shorecrest co-broker page content.
// All copy is the approved text from "Approved Copy & Design Guidelines" (Nov 2026, pages 9-11)
// and the "Co-Broker Marketing Guidelines" two-pager. Use it word for word.
// Floor plans and unit pricing are never shown here. Only the starting price is shown.
// Key facts come from the two-pager, which takes priority over the brochure link.

export const shorecrest = {
  slug: "shorecrest",
  name: "Shorecrest",
  section: "West Palm Beach",
  address: "1865 North Flagler Drive, West Palm Beach",
  website: "shorecrestwpb.com",
  websiteUrl: "https://shorecrestwpb.com",
  metaTitle: "Shorecrest: Luxury Waterfront Residences in West Palm Beach",
  metaDescription:
    "Shorecrest is a 28-story waterfront tower at 1865 North Flagler Drive in West Palm Beach, with 98 residences, architecture by Roger Ferris + Partners and interiors by Rottet Studio. Exclusive sales by Adam McPherson of Related Ross Sales.",

  // Supplied logo: the Shorecrest crest with SHORECREST · Flagler Drive. White only, so it sits on dark panels.
  logos: {
    building: { src: "/images/wpb/shorecrest/logo-shorecrest-white.svg", width: 517, height: 310 },
    relatedRoss: {
      white: { src: "/images/wpb/edgeworth/logo-related-ross-white.png", width: 1379, height: 306 },
      black: { src: "/images/wpb/edgeworth/logo-related-ross-black.png", width: 1379, height: 306 },
    },
  },

  // Brand headlines and taglines
  hero: {
    leadHeadline: "Designed to Perfection",
    supportingLine: "Every Room With a View",
    tagline: "The Best Views in West Palm Beach",
    image: "/images/wpb/shorecrest/4560.webp",
    imageAlt: "Shorecrest residences and terraces above the Intracoastal Waterway in West Palm Beach",
  },

  // Key facts (from the Co-Broker two-pager, wording kept as supplied)
  highlights: [
    { value: "From $4.5M", label: "Starting Price" },
    { value: "98", label: "Residences" },
    { value: "2–4", label: "Bedrooms" },
    { value: "Spring 2028", label: "Arriving" },
  ],

  facts: [
    { label: "Address", value: "1865 North Flagler Drive, West Palm Beach" },
    { label: "Tower", value: "One 28-story tower" },
    { label: "Status", value: "Now under construction" },
    {
      label: "Design Team",
      value: "Architecture by Roger Ferris + Partners · Interiors by Rottet Studio",
    },
    {
      label: "Amenities",
      value:
        "Rooftop with 75 ft lap pool; club level with fitness, yoga, golf simulator, game room, cocktail lounge and private dining; spa suite",
    },
    {
      label: "Views",
      value: "Floor-to-ceiling glass with views of the Intracoastal, Palm Beach Island and the Atlantic",
    },
  ],

  intro: {
    tagline: "Designed to Perfection",
    paragraphs: [
      "Conceived and curated by connoisseurs of modern living, Shorecrest, from Related Ross, is a collection of condominium residences that embody quality, innovation, and sophistication.",
      "Designed and constructed to enhance the best of waterfront living, these are homes that promise to set a new standard of excellence in West Palm Beach — and beyond.",
    ],
  },

  // Film (the video supplied with the renderings). Shown after the introduction.
  film: {
    src: "/videos/wpb/shorecrest-film.mp4",
    poster: "/images/wpb/shorecrest/4451.webp",
    label: "The Film",
    ratio: "3840 / 1234", // the supplied film is ultra-wide
  },

  // "An Active Lifestyle" has a headline in the guidelines but no body copy, so it is not used.
  sections: [
    {
      id: "mark-of-excellence",
      layout: "full",
      tagline: "The Mark of Excellence",
      paragraphs: [
        "With Shorecrest, Related Ross builds upon a history of iconic properties. Designed by the critically-acclaimed Roger Ferris + Partners, with interiors by the innovative Rottet Studio, it is 28 stories of expansive residences. Situated along the waterfront of West Palm Beach, the building stands out with a striking silhouette, defined by a unique mosaic pattern.",
        "Widely considered the leader in residential properties, Related Ross is committed to the highest standards. Each home comes with an enviable suite of services and amenities that make daily life all the more exceptional.",
      ],
      images: [
        { src: "/images/wpb/shorecrest/4447.webp", alt: "Shorecrest rooftop terrace with pool and lounge seating" },
      ],
    },
    {
      id: "inspired-design",
      layout: "classic",
      tagline: "Inspired Design. Defining Details.",
      paragraphs: [
        "High above the water, with spectacular views of the Intracoastal Waterway and Atlantic Ocean, the design of Shorecrest is unparalleled. In bringing together exceptional architecture and interior design teams, no detail has been overlooked. These residences are a balance of warmth and exclusivity, with comfort and sophistication pervading from the inside, out.",
      ],
      images: [
        { src: "/images/wpb/shorecrest/4480.webp", alt: "Shorecrest terrace at dusk overlooking the Intracoastal" },
        { src: "/images/wpb/shorecrest/4557.webp", alt: "Shorecrest dining room overlooking the Intracoastal" },
      ],
    },
    {
      id: "residences",
      layout: "classic",
      tagline: "Homes With Sophisticated Intimacy",
      paragraphs: [
        "To complement the boldness of Shorecrest’s exterior, Rottet Studio brings understated elegance to the interiors. Warm neutrals, open spaces, and amenities featuring subtle curves to reflect Shorecrest’s mosaic façade reveal that every detail has been purposefully chosen. At once forward-looking and timeless, open yet intimate, Shorecrest’s residences evoke the comfort of home while also offering a sense of escape.",
        "Generously proportioned and meticulously considered, Shorecrest is a new level of modern living on the South Florida waterfront. The boutique nature of the building creates an inviting but private environment for residents; a secluded spot that remains connected to the vibrant community outside.",
        "Featuring two- to four-bedroom condominium residences, a home here envelopes you in exclusivity and fosters a sense of tranquility.",
      ],
      images: [
        { src: "/images/wpb/shorecrest/4482.webp", alt: "Shorecrest great room with sunset views" },
        { src: "/images/wpb/shorecrest/4465.webp", alt: "Shorecrest kitchen with stone island" },
      ],
    },
    {
      id: "amenities",
      layout: "classic",
      tagline: "Amenities That Go Beyond",
      paragraphs: [
        "Befitting the waterfront setting and bustling energy of West Palm Beach, Shorecrest features world-class amenities and exclusive experiences. From the moment you arrive at the lushly secluded porte-cochère, a unique lifestyle is apparent.",
        "Enjoy a one-of-a-kind rooftop oasis with lounging, swimming and sweeping vistas. An entire club level devoted to communal spaces including a yoga studio, fitness center, game room, cocktail lounge, co-working as well as executive meeting spaces. There’s also the spa, featuring a steam room, cold plunge, hot tub, sauna, and treatment rooms. And Related Life offers private programming for residents that ranges from cooking demonstrations to sommelier series to workout classes.",
        "Not just a home, Shorecrest provides a cultivated community devoted to the passionate pursuit of a full life.",
      ],
      images: [
        { src: "/images/wpb/shorecrest/4450.webp", alt: "Shorecrest rooftop pool with umbrella and Intracoastal views" },
        { src: "/images/wpb/shorecrest/4460.webp", alt: "Shorecrest club level lounge with double-height windows" },
      ],
    },
    {
      id: "service",
      layout: "statement",
      tagline: "Service by Related Ross",
      paragraphs: [
        "Take advantage of unmatched services by Related Ross. Shorecrest will be managed and operated by Related Ross, the global leader in luxury property management. The building offers an unparalleled level of service, by a staff imbued with a passion for hospitality. In addition to a full-time concierge, a Lifestyle Director will work on-site to handle resident’s needs. Anything from restaurant reservations, on-site event programming, travel recommendations and more.",
      ],
      images: [],
    },
    {
      id: "life-on-the-water",
      layout: "full",
      tagline: "Life on the Water",
      paragraphs: [
        "Shorecrest is both defined and inspired by its location on the water. Picturesque views of the Intracoastal Waterway and Atlantic Ocean provide a serene backdrop, while the West Palm Beach waterfront just outside invites endless exploration.",
        "In addition to the waterfront, Shorecrest is conveniently located close to shopping, culture and recreation. Take in art exhibitions and outdoor music performances at CityPlace. Opt for fine or casual dining downtown and on Palm Beach Island. Indulge in wellness experiences and recreational activities at the city’s growing number of green spaces and redeveloped parks.",
      ],
      images: [
        { src: "/images/wpb/shorecrest/4451.webp", alt: "Shorecrest rooftop lap pool with ocean views" },
      ],
    },
    {
      id: "culture",
      layout: "statement",
      tagline: "A Cultured Community",
      paragraphs: [
        "Art and culture are thriving in West Palm Beach. Take in the expansive contemporary collection at the Norton Museum of Art and Sculpture Garden. Catch a Broadway show or classical concert at the Kravis Center. Enjoy the spectacular setting of the Henry Morrison Flagler Museum as much as its rotating exhibits. And The Society of the Four Arts includes everything from films and performances to speakers and workshops in its artistic programs.",
      ],
      images: [],
    },
    {
      id: "shopping",
      layout: "statement",
      tagline: "Exceptional Shopping Destinations",
      paragraphs: [
        "The area’s renowned shopping encompasses lifestyle, fashion, home and design, along with innovative retail concepts. Indulge at the premium shops at the Royal Poinciana Plaza and unique boutiques at Via Flagler. CityPlace brings national and boutique brands to the heart of downtown.",
      ],
      images: [],
    },
  ],

  // Approved quotes for Shorecrest (copy guidelines, page 11)
  quotes: [
    {
      text: "Related has been dedicated to the growth of West Palm Beach for decades and we are proud to expand our luxury residential offerings with Shorecrest. Tailored to this thriving community, Shorecrest transforms a part of the waterfront while capturing a timeless aesthetic for residents.",
      name: "Stephen M. Ross",
      role: "Chairman and Founder, Related Ross",
    },
    {
      text: "Shorecrest resides on a spectacular slice of West Palm Beach. Inside, floor-to-ceiling windows emphasize panoramic views and large outdoor terraces bring the outdoors into each residence.",
      name: "Roger Ferris",
      role: "Founding Principal, Roger Ferris + Partners",
    },
    {
      text: "Shorecrest balances the classic refinement of Palm Beach, along with the relaxed attitude of contemporary South Florida. The serene interiors are intentionally light-filled and grand, drawing the sunlight indoors. The careful attention to detail and sculpted proportion in every room creates a strong residential attitude, and sense of intimacy. The interior finishes are fresh and timelessly inspiring, drawing inspiration from the sandy beaches and expansive water-views nearby.",
      name: "Lauren Rottet",
      role: "Founding Principal & President, Rottet Studio",
    },
  ],

  // Design team credits (approved partner credits)
  designTeam: [
    {
      heading: "Roger Ferris + Partners · Architecture",
      paragraphs: ["Architecture by Roger Ferris + Partners."],
    },
    {
      heading: "Rottet Studio · Interiors",
      paragraphs: ["Interiors by Rottet Studio."],
    },
  ],

  // Related Ross section (shared Related Ross copy from the approved guidelines)
  relatedRoss: [
    {
      heading: "West Palm Beach Roots. Global Perspective.",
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
    'WE ARE PLEDGED TO THE LETTER AND SPIRIT OF THE U.S. POLICY FOR ACHIEVEMENT OF EQUAL HOUSING OPPORTUNITY THROUGHOUT THE NATION. WE ENCOURAGE AND SUPPORT AN AFFIRMATIVE ADVERTISING AND MARKETING PROGRAM IN WHICH THERE ARE NO BARRIERS TO OBTAINING HOUSING BECAUSE OF RACE, COLOR, RELIGION, SEX, HANDICAP, FAMILIAL STATUS OR NATIONAL ORIGIN. This is not an offer to sell or solicitation of offers to buy the condominium units in jurisdictions where such offer or solicitation cannot be made or are otherwise prohibited by law, and your eligibility for purchase will depend upon your state of residency. This offering is made only by the offering documents for the condominium, and no statement should be relied upon if not made in the offering documents. The features, amenities, designs, design professionals, finishes and specifications are proposed only, and the Developer reserves the right to modify, substitute, revise or withdraw any or all of the same in its sole discretion and without prior notice. Any references to sizes, areas, ceiling heights or dimensions are approximate and subject to change. This Condominium is being developed by 1901 N Flagler LLC, a Delaware limited liability company ("Developer"). Any and all statements, disclosures and/or representations shall be deemed made by Developer and not Related Ross, any principal of Related Ross and/or any affiliates, and any purchaser agrees to look solely to Developer (and not to Related Ross and/or any of its affiliates or principals) with respect to any and all matters relating to the marketing and/or development of the Condominium and with respect to the sales of units in the Condominium. ORAL REPRESENTATIONS CANNOT BE RELIED UPON AS CORRECTLY STATING THE REPRESENTATIONS OF THE DEVELOPER. FOR CORRECT REPRESENTATIONS, MAKE REFERENCE TO THIS BROCHURE AND TO THE DOCUMENTS REQUIRED BY SECTION 718.503, FLORIDA STATUTES, TO BE FURNISHED BY A DEVELOPER TO A BUYER OR LESSEE.',

  ctaLabel: "Request a Private Appointment",
};
