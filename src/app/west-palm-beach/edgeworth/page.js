import WpbBuildingPage from "@/components/WpbBuildingPage";
import { edgeworth } from "@/data/wpb/edgeworth";
import { edgeworthGallery } from "@/data/wpb/edgeworthGallery";
import { buildMetadata } from "@/lib/site";

// Preview only: noindex until the page is approved for production.
export const metadata = buildMetadata({
  title: edgeworth.metaTitle,
  description: edgeworth.metaDescription,
  path: `/west-palm-beach/${edgeworth.slug}`,
  image: edgeworth.hero.image,
  noindex: true,
});

export default function EdgeworthPage() {
  return <WpbBuildingPage building={{ ...edgeworth, gallery: edgeworthGallery }} />;
}
