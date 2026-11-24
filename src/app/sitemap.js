import { SITE_URL } from "../lib/site";
import properties from "../data/properties";
import communities from "../data/communities";
import blogs from "../data/blogs";
import { isIndexableProperty, countByStatus } from "../lib/listings";
import { isDuplicateBlog } from "../utils/blogContent";

const url = (path) => `${SITE_URL}${encodeURI(path)}`;

export default function sitemap() {
  const staticPages = [
    { path: "/", priority: 1, changeFrequency: "weekly" },
    { path: "/about", priority: 0.9, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.9, changeFrequency: "yearly" },
    { path: "/properties", priority: 0.9, changeFrequency: "weekly" },
    { path: "/properties/sold", priority: 0.7, changeFrequency: "monthly" },
    { path: "/properties/coming-soon", priority: 0.6, changeFrequency: "weekly" },
    { path: "/communities", priority: 0.8, changeFrequency: "monthly" },
    { path: "/high-rises", priority: 0.7, changeFrequency: "monthly" },
    { path: "/high-rises/the-century", priority: 0.7, changeFrequency: "monthly" },
    { path: "/high-rises/the-avery", priority: 0.6, changeFrequency: "monthly" },
    { path: "/testimonials", priority: 0.6, changeFrequency: "monthly" },
    { path: "/simply-abu-dhabi", priority: 0.4, changeFrequency: "yearly" },
    { path: "/blog", priority: 0.6, changeFrequency: "weekly" },
  ];

  // Status pages are only listed when they actually contain properties.
  if (countByStatus("sale") > 0) {
    staticPages.push({ path: "/properties/sale", priority: 0.8, changeFrequency: "weekly" });
  }
  if (countByStatus("lease") > 0) {
    staticPages.push({ path: "/properties/lease", priority: 0.8, changeFrequency: "weekly" });
  }

  const propertyPages = properties
    .filter(isIndexableProperty)
    .map((p) => ({
      url: url(`/properties/${p.id}`),
      changeFrequency: "monthly",
      priority: 0.6,
    }));

  const communityPages = communities.map((c) => ({
    url: url(`/communities/${c.title.toLowerCase().replace(/\s+/g, "-")}`),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const blogPages = blogs
    .filter((b) => !isDuplicateBlog(b.slug))
    .map((b) => ({
      url: url(`/blog/${b.slug}`),
      lastModified: b.publishedDate ? new Date(b.publishedDate) : undefined,
      changeFrequency: "yearly",
      priority: 0.5,
    }));

  return [
    ...staticPages.map(({ path, ...rest }) => ({ url: url(path), ...rest })),
    ...communityPages,
    ...propertyPages,
    ...blogPages,
  ];
}
