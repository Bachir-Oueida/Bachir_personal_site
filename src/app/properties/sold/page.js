import PropertyList from '@/components/PropertyList';
import JsonLd from '@/components/JsonLd';
import properties from '@/data/properties';
import { breadcrumbSchema } from '@/lib/schema';
import { buildMetadata } from '@/lib/site';
import '../../../styles/properties.css';

export const metadata = buildMetadata({
  title: "Recently Sold Luxury Properties",
  description:
    "Recently sold luxury homes and penthouses represented by Bachir Oueida of Douglas Elliman, including record-setting sales at The Century in Century City.",
  path: "/properties/sold",
});

export default function SoldPropertiesPage() {
  const soldProperties = properties.filter(property => property.status === 'sold');

  return (
    <div className="properties-page">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Properties", path: "/properties" },
          { name: "Sold", path: "/properties/sold" },
        ])}
      />
      <div className="container">
        <div className="properties-header">
          <h1>Sold Properties</h1>
          <p>
            Recently sold luxury properties in Beverly Hills, Century City, Bel Air and across
            Los Angeles, represented by Bachir Oueida.
          </p>
        </div>

        <PropertyList properties={soldProperties} showFilters={false} />
      </div>
    </div>
  );
}
