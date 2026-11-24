import { AGENT, SITE_NAME, SITE_URL, absoluteUrl, DEFAULT_OG_IMAGE } from "./site";

const ids = {
  website: `${SITE_URL}/#website`,
  agent: `${SITE_URL}/#agent`,
  person: `${SITE_URL}/#person`,
  brokerage: `${SITE_URL}/#brokerage`,
};

const places = AGENT.areaServed.map((name) => ({ "@type": "Place", name }));

// Site-wide graph: WebSite, brokerage Organization, RealEstateAgent (local business), Person.
export function siteGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": ids.website,
        url: SITE_URL,
        name: SITE_NAME,
        description:
          "Bachir Oueida is a Douglas Elliman luxury real estate agent in Beverly Hills, Los Angeles.",
        publisher: { "@id": ids.agent },
        inLanguage: "en-US",
      },
      {
        "@type": "Organization",
        "@id": ids.brokerage,
        name: AGENT.brokerage,
        url: AGENT.brokerageUrl,
      },
      {
        "@type": "RealEstateAgent",
        "@id": ids.agent,
        name: `${AGENT.name} | ${AGENT.brokerage}`,
        url: SITE_URL,
        image: absoluteUrl(DEFAULT_OG_IMAGE),
        description:
          "Luxury real estate agent in Beverly Hills representing buyers, sellers and investors in Beverly Hills, Bel Air, Holmby Hills, Malibu, Century City and across Los Angeles.",
        telephone: AGENT.phone,
        email: AGENT.email,
        address: { "@type": "PostalAddress", ...AGENT.address },
        areaServed: places,
        parentOrganization: { "@id": ids.brokerage },
        employee: { "@id": ids.person },
        sameAs: AGENT.sameAs,
      },
      {
        "@type": "Person",
        "@id": ids.person,
        name: AGENT.name,
        jobTitle: AGENT.jobTitle,
        url: SITE_URL,
        image: absoluteUrl("/images/aboutImage.jpeg"),
        telephone: AGENT.phone,
        email: AGENT.email,
        worksFor: { "@id": ids.brokerage },
        identifier: {
          "@type": "PropertyValue",
          name: "California DRE License",
          value: AGENT.license,
        },
        knowsAbout: [
          "Luxury real estate",
          "Beverly Hills real estate",
          "Century City condominiums",
          "Bel Air estates",
        ],
        sameAs: AGENT.sameAs,
      },
    ],
  };
}

export function serviceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}/#service`,
    name: "Luxury residential real estate representation",
    serviceType: [
      "Luxury home sales",
      "Buyer representation",
      "Property leasing",
      "Investment property advisory",
    ],
    description:
      "Representation of buyers, sellers, landlords, tenants and investors in luxury residential real estate across Beverly Hills and Los Angeles.",
    provider: { "@id": ids.agent },
    areaServed: places,
    url: SITE_URL,
  };
}

export function breadcrumbSchema(crumbs) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  };
}

export function faqSchema(faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function articleSchema({ headline, description, path, datePublished, authorName, image }) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    datePublished,
    dateModified: datePublished,
    mainEntityOfPage: absoluteUrl(path),
    image: image ? [absoluteUrl(image)] : [absoluteUrl(DEFAULT_OG_IMAGE)],
    author: authorName ? { "@type": "Organization", name: authorName } : { "@id": ids.person },
    publisher: { "@id": ids.agent },
    about: { "@id": ids.person },
  };
}
