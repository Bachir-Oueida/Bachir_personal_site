import WpbBuildingPage from "@/components/WpbBuildingPage";
import { edgeworth } from "@/data/wpb/edgeworth";
import { edgeworthGallery } from "@/data/wpb/edgeworthGallery";

export const metadata = {
  title: edgeworth.metaTitle,
  description: edgeworth.metaDescription,
  openGraph: {
    title: edgeworth.metaTitle,
    description: edgeworth.metaDescription,
    images: [{ url: edgeworth.hero.image }],
  },
};

export default function EdgeworthPage() {
  return <WpbBuildingPage building={{ ...edgeworth, gallery: edgeworthGallery }} />;
}
