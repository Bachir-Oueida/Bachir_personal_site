import WpbBuildingPage from "@/components/WpbBuildingPage";
import { southFlagler } from "@/data/wpb/southFlagler";
import { southFlaglerGallery } from "@/data/wpb/southFlaglerGallery";

export const metadata = {
  title: southFlagler.metaTitle,
  description: southFlagler.metaDescription,
  openGraph: {
    title: southFlagler.metaTitle,
    description: southFlagler.metaDescription,
    images: [{ url: southFlagler.hero.image }],
  },
};

export default function SouthFlaglerHousePage() {
  return <WpbBuildingPage building={{ ...southFlagler, gallery: southFlaglerGallery }} />;
}
