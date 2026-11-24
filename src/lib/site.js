// Central site facts and metadata helpers.
// Set NEXT_PUBLIC_SITE_URL in the hosting environment to the real production domain.

const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (vercelHost ? `https://${vercelHost}` : "https://www.oueida.com")
).replace(/\/+$/, "");

export const SITE_NAME = "Bachir Oueida";
export const DEFAULT_OG_IMAGE = "/og-default.jpg";

export const AGENT = {
  name: "Bachir Oueida",
  jobTitle: "Luxury Real Estate Agent",
  brokerage: "Douglas Elliman Real Estate",
  brokerageUrl: "https://www.elliman.com",
  phone: "+1-310-722-7727",
  phoneDisplay: "310.722.7727",
  email: "bachir@oueida.com",
  license: "00936311",
  address: {
    streetAddress: "150 El Camino Drive, Suite 300",
    addressLocality: "Beverly Hills",
    addressRegion: "CA",
    postalCode: "90212",
    addressCountry: "US",
  },
  sameAs: [
    "https://www.instagram.com/BachirOueida/",
    "https://www.linkedin.com/company/l-a-real-estate-inc/",
    "https://www.elliman.com/agent/bachir-oueida/1024916",
    "https://bachiroueida.elliman.com/",
  ],
  areaServed: [
    "Beverly Hills",
    "Bel Air",
    "Holmby Hills",
    "Trousdale Estates",
    "Brentwood",
    "Pacific Palisades",
    "Malibu",
    "Marina del Rey",
    "Century City",
    "Los Angeles",
  ],
};

export function absoluteUrl(path = "/") {
  return `${SITE_URL}${encodeURI(path.startsWith("/") ? path : `/${path}`)}`;
}

// Builds a complete metadata object. Next.js replaces (not merges) nested
// openGraph/twitter objects from the layout, so each page supplies them in full.
export function buildMetadata({
  title,
  description,
  path = "/",
  image,
  type = "website",
  noindex = false,
  publishedTime,
}) {
  const fullTitle = `${title} | ${SITE_NAME}`;
  const images = [
    image
      ? { url: image, alt: title }
      : { url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: `${SITE_NAME}, Beverly Hills luxury real estate agent` },
  ];

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: "en_US",
      type,
      images,
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: images.map((i) => i.url),
    },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

export function truncate(text, max = 155) {
  const clean = String(text || "").replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  return `${clean.slice(0, max - 1).replace(/\s+\S*$/, "")}…`;
}
