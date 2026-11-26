import WpbBuildingPage from "@/components/WpbBuildingPage";
import { shorecrest } from "@/data/wpb/shorecrest";
import { shorecrestGallery } from "@/data/wpb/shorecrestGallery";
import { buildMetadata } from "@/lib/site";

// Preview only: noindex until the page is approved for production.
export const metadata = buildMetadata({
  title: shorecrest.metaTitle,
  description: shorecrest.metaDescription,
  path: `/west-palm-beach/${shorecrest.slug}`,
  image: shorecrest.hero.image,
  noindex: true,
});

export default function ShorecrestPage() {
  return <WpbBuildingPage building={{ ...shorecrest, gallery: shorecrestGallery }} />;
}
