import Link from 'next/link';
import PropertyList from '@/components/PropertyList';
import JsonLd from '@/components/JsonLd';
import properties from '@/data/properties';
import { breadcrumbSchema } from '@/lib/schema';
import { buildMetadata } from '@/lib/site';
import '../../../styles/properties.css';

const leaseProperties = properties.filter(property => property.status === 'lease');

export const metadata = buildMetadata({
  title: "Luxury Homes for Lease in Beverly Hills & Los Angeles",
  description:
    "Luxury rental homes and condominiums for lease, represented by Bachir Oueida of Douglas Elliman in Beverly Hills, Century City, Marina del Rey and across Los Angeles.",
  path: "/properties/lease",
  noindex: leaseProperties.length === 0,
});

export default function LeasePropertiesPage() {
  return (
    <div className="properties-page">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Properties", path: "/properties" },
          { name: "For Lease", path: "/properties/lease" },
        ])}
      />
      <div className="container">
        <div className="properties-header">
          <h1>Properties for Lease</h1>
          <p>Luxury rental properties in Beverly Hills, Century City and across Los Angeles.</p>
          {leaseProperties.length === 0 ? (
            <p>
              There are no public lease listings at the moment. Contact Bachir Oueida at{' '}
              <a href="tel:+13107227727">310.722.7727</a> or{' '}
              <Link href="/contact">send a message</Link> to hear about available rentals.
            </p>
          ) : null}
        </div>

        <PropertyList properties={leaseProperties} showFilters={false} />
      </div>
    </div>
  );
}
