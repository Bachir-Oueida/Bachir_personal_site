import CommunitiesModern from '@/components/CommunitiesModern';
import JsonLd from '@/components/JsonLd';
import { breadcrumbSchema } from '@/lib/schema';
import { buildMetadata } from '@/lib/site';

export const metadata = buildMetadata({
  title: "Los Angeles Luxury Communities We Serve",
  description:
    "Explore the Los Angeles luxury communities served by Bachir Oueida of Douglas Elliman: Beverly Hills, Bel Air, Holmby Hills, Trousdale Estates, Brentwood, Pacific Palisades, Malibu and Marina del Rey.",
  path: "/communities",
});

export default function CommunitiesPage() {
  return (
    <div className="communities-page" style={{paddingTop: '120px'}}>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Communities", path: "/communities" },
        ])}
      />
      <CommunitiesModern isFullPage={true} />
    </div>
  );
}
