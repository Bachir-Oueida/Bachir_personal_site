import PropertyList from '@/components/PropertyList';
import properties from '@/data/properties';
import JsonLd from '@/components/JsonLd';
import { breadcrumbSchema } from '@/lib/schema';
import { buildMetadata } from '@/lib/site';
import "../../styles/properties.css";

export const metadata = buildMetadata({
  title: "Luxury Properties in Beverly Hills & Los Angeles",
  description:
    "Browse luxury homes, penthouses and condominiums represented by Bachir Oueida of Douglas Elliman in Beverly Hills, Bel Air, Century City, Santa Monica and across Los Angeles.",
  path: "/properties",
});

export default function PropertiesPage() {
  return (
    <>
    <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Properties", path: "/properties" }])} />
    <div className="properties-page">
      <div className="container">
        <div className="properties-header">
          <h1>All Properties</h1>
          <p>
            Luxury homes, penthouses and condominiums in Beverly Hills, Century City and across
            Los Angeles, represented by Bachir Oueida of Douglas Elliman.
          </p>
        </div>
        
        <PropertyList properties={properties} showFilters={true} />
      </div>
    </div>
    </>
  );
} 