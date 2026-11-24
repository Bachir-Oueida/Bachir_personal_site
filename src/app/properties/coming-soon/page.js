import PropertyList from '@/components/PropertyList';
import JsonLd from '@/components/JsonLd';
import properties from '@/data/properties';
import { breadcrumbSchema } from '@/lib/schema';
import { buildMetadata } from '@/lib/site';
import '../../../styles/properties.css';

export const metadata = buildMetadata({
  title: "Coming Soon: Upcoming Luxury Listings",
  description:
    "Upcoming luxury residences that are not yet on the market, represented by Bachir Oueida of Douglas Elliman in Los Angeles.",
  path: "/properties/coming-soon",
});

export default function ComingSoonPropertiesPage() {
  const comingSoonProperties = properties.filter(property => property.status === 'coming-soon');

  return (
    <div className="properties-page">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Properties", path: "/properties" },
          { name: "Coming Soon", path: "/properties/coming-soon" },
        ])}
      />
      <div className="container">
        <div className="properties-header">
          <h1>Coming Soon</h1>
          <p>Residences that are not yet on the market, represented by Bachir Oueida.</p>
        </div>

        <PropertyList properties={comingSoonProperties} showFilters={false} />
      </div>
    </div>
  );
}
