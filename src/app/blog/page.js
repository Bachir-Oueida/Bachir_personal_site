import BlogList from "../../components/BlogList";
import JsonLd from "../../components/JsonLd";
import { breadcrumbSchema } from "../../lib/schema";
import { buildMetadata } from "../../lib/site";

export const metadata = buildMetadata({
  title: "News & Press: Los Angeles Luxury Real Estate",
  description:
    "Press coverage and market news featuring Bachir Oueida of Douglas Elliman, including record sales at The Century in Century City and Los Angeles luxury market insights.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <div className="min-h-screen">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "News", path: "/blog" },
        ])}
      />
      <BlogList />
    </div>
  );
}
