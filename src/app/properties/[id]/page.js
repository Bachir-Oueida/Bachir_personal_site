import PropertyDetail from '@/components/PropertyDetail';
import JsonLd from '@/components/JsonLd';
import properties from '@/data/properties';
import { notFound } from 'next/navigation';
import { breadcrumbSchema } from '@/lib/schema';
import { buildMetadata, truncate } from '@/lib/site';
import { isIndexableProperty } from '@/lib/listings';
import "../../../styles/properties.css";

const STATUS_LABEL = {
  sale: "For Sale",
  sold: "Sold",
  lease: "For Lease",
  leased: "Leased",
  "coming-soon": "Coming Soon",
};

function findProperty(id) {
  return properties.find(p => p.id === parseInt(id));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const property = findProperty(id);
  if (!property) return {};

  const status = STATUS_LABEL[property.status];
  const place = property.address ? ` | ${property.address}` : "";
  const description =
    truncate(property.description, 140) ||
    `${property.title}, represented by Bachir Oueida of Douglas Elliman.`;

  return buildMetadata({
    title: `${property.title}${status ? ` (${status})` : ""}`,
    description: `${truncate(`${property.title}${place}. ${description}`, 155)}`,
    path: `/properties/${property.id}`,
    image: property.images?.[0],
    noindex: !isIndexableProperty(property),
  });
}

export default async function PropertyDetailPage({ params }) {
  const { id } = await params;
  const property = findProperty(id);

  if (!property) {
    notFound();
  }

  return (
    <div className="property-detail-page">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Properties", path: "/properties" },
          { name: property.title, path: `/properties/${property.id}` },
        ])}
      />
      <PropertyDetail property={property} />
    </div>
  );
}

// Generate static params for all properties
export async function generateStaticParams() {
  return properties.map((property) => ({
    id: property.id.toString(),
  }));
}
