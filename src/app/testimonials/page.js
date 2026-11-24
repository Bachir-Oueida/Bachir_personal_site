import TestimonialsShowcase from "@/components/TestimonialsShowcase";
import JsonLd from "@/components/JsonLd";
import testimonials from "../../data/testimonials";
import { breadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Client Testimonials",
  description:
    "Read testimonials from buyers, sellers and residents who have worked with Bachir Oueida, Douglas Elliman luxury real estate agent in Beverly Hills.",
  path: "/testimonials",
});

export default function TestimonialsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Testimonials", path: "/testimonials" },
        ])}
      />
      <TestimonialsShowcase testimonials={testimonials} />
    </>
  );
}
