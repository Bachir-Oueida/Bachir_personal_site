import WpbBuildingPage from "@/components/WpbBuildingPage";
import { shorecrest } from "@/data/wpb/shorecrest";
import { shorecrestGallery } from "@/data/wpb/shorecrestGallery";

export const metadata = {
  title: shorecrest.metaTitle,
  description: shorecrest.metaDescription,
  openGraph: {
    title: shorecrest.metaTitle,
    description: shorecrest.metaDescription,
    images: [{ url: shorecrest.hero.image }],
  },
};

export default function ShorecrestPage() {
  return <WpbBuildingPage building={{ ...shorecrest, gallery: shorecrestGallery }} />;
}
