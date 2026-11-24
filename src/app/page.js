import Banner from "../components/Banner";
import AgentProfile from "../components/AgentProfile";
import CommunitiesModern from "../components/CommunitiesModern";
import TextSliderModern from "../components/TextSliderModern";
import FeaturedArticle from "../components/FeaturedArticle";
import TextVideo from "../components/textVideo";
import FeaturedBlogs from "../components/FeaturedBlogs";
import HighRiseSlider from "../components/HighRiseSlider";
import Work from "../components/Work";
import JsonLd from "../components/JsonLd";
import { getFeaturedBlogs, formatDate } from "../utils/blogUtils";
import { serviceSchema } from "../lib/schema";
import { buildMetadata } from "../lib/site";

export const metadata = {
  ...buildMetadata({
    title: "Bachir Oueida | Beverly Hills Luxury Real Estate Agent",
    description:
      "Bachir Oueida, Douglas Elliman luxury real estate agent in Beverly Hills. 30+ years representing buyers and sellers in Bel Air, Century City and Malibu. 310.722.7727.",
    path: "/",
  }),
  title: { absolute: "Bachir Oueida | Beverly Hills Luxury Real Estate Agent" },
};

export default function Home() {
  const featuredBlogs = getFeaturedBlogs()
    .slice(0, 3)
    .map((blog) => ({
      id: blog.id,
      slug: blog.slug,
      title: blog.title,
      excerpt: blog.excerpt,
      image: blog.image,
      readTime: blog.readTime,
      formattedDate: formatDate(blog.publishedDate),
    }));

  return (
    <div className="min-h-screen">
      <JsonLd data={serviceSchema()} />
      <Banner />
      <AgentProfile />
      <CommunitiesModern />
      <TextSliderModern />
      <TextVideo />
      <FeaturedArticle />
      <HighRiseSlider />
      <Work />
      <FeaturedBlogs blogs={featuredBlogs} />
    </div>
  );
}
