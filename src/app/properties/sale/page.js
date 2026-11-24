import Link from 'next/link';
import PropertyList from '@/components/PropertyList';
import JsonLd from '@/components/JsonLd';
import properties from '@/data/properties';
import { breadcrumbSchema } from '@/lib/schema';
import { buildMetadata } from '@/lib/site';
import '../../../styles/properties.css';

const saleProperties = properties.filter(property => property.status === 'sale');

export const metadata = buildMetadata({
  title: "Luxury Homes for Sale in Beverly Hills & Los Angeles",
  description:
    "Luxury homes and penthouses for sale, listed by Bachir Oueida of Douglas Elliman in Beverly Hills, Bel Air, Century City and across Los Angeles.",
  path: "/properties/sale",
  // Empty listing pages are thin content, so keep them out of search indexes.
  noindex: saleProperties.length === 0,
});

export default function SalePropertiesPage() {
  return (
    <div className="properties-page">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Properties", path: "/properties" },
          { name: "For Sale", path: "/properties/sale" },
        ])}
      />
      <div className="container">
        <div className="properties-header">
          <h1>Properties for Sale</h1>
          <p>Luxury homes and penthouses for sale in Beverly Hills and across Los Angeles.</p>
          {saleProperties.length === 0 ? (
            <p>
              There are no public listings for sale at the moment. Contact Bachir Oueida at{' '}
              <a href="tel:+13107227727">310.722.7727</a> or{' '}
              <Link href="/contact">send a message</Link> to hear about private and upcoming
              opportunities, or browse <Link href="/properties/sold">recently sold properties</Link>.
            </p>
          ) : null}
        </div>

        <PropertyList properties={saleProperties} showFilters={false} />
      </div>
    </div>
  );
}
