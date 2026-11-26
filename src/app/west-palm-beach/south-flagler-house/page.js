import WpbBuildingPage from "@/components/WpbBuildingPage";
import { southFlagler } from "@/data/wpb/southFlagler";
import { southFlaglerGallery } from "@/data/wpb/southFlaglerGallery";
import { buildMetadata } from "@/lib/site";

// Preview only: noindex until the page is approved for production.
export const metadata = buildMetadata({
  title: southFlagler.metaTitle,
  description: southFlagler.metaDescription,
  path: `/west-palm-beach/${southFlagler.slug}`,
  image: southFlagler.hero.image,
  noindex: true,
});

export default function SouthFlaglerHousePage() {
  return <WpbBuildingPage building={{ ...southFlagler, gallery: southFlaglerGallery }} />;
}
