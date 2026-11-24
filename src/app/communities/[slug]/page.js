import CommunityDetail from '@/components/CommunityDetail';
import JsonLd from '@/components/JsonLd';
import communitiesData from '@/data/communities';
import { notFound } from 'next/navigation';
import { breadcrumbSchema } from '@/lib/schema';
import { buildMetadata } from '@/lib/site';

function findCommunity(slug) {
  // Convert slug back to title format for matching
  const communityTitle = slug
    .split('-')
    .map(word => word.toUpperCase())
    .join(' ');

  return communitiesData.find(c => c.title === communityTitle);
}

const titleCase = (text) =>
  text.toLowerCase().replace(/\b\w/g, (letter) => letter.toUpperCase());

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const community = findCommunity(slug);
  if (!community) return {};

  const name = titleCase(community.title);

  return buildMetadata({
    title: `${name} Luxury Real Estate Agent`,
    description: `${community.description} Work with Bachir Oueida of Douglas Elliman to buy or sell luxury property in ${name}. Call 310.722.7727.`.replace(/\s+/g, ' '),
    path: `/communities/${slug}`,
    image: community.image?.src,
  });
}

export default async function CommunityPage({ params }) {
  const { slug } = await params;
  const community = findCommunity(slug);

  if (!community) {
    notFound();
  }

  return (
    <div className="community-page">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Communities", path: "/communities" },
          { name: titleCase(community.title), path: `/communities/${slug}` },
        ])}
      />
      <CommunityDetail community={community} />
    </div>
  );
}

// Generate static params for all communities
export async function generateStaticParams() {
  return communitiesData.map((community) => ({
    slug: community.title.toLowerCase().replace(/\s+/g, '-'),
  }));
}
