import Image from 'next/image';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { breadcrumbSchema } from '@/lib/schema';
import { buildMetadata } from '@/lib/site';
import "../../styles/highrisesIndex.css";

export const metadata = buildMetadata({
  title: "Luxury High-Rise Residences",
  description:
    "Luxury high-rise residences represented by Bachir Oueida of Douglas Elliman, including The Century in Century City, Los Angeles and The Avery in San Francisco.",
  path: "/high-rises",
  image: "/images/highrises3.jpg",
});

const towers = [
  {
    href: "/high-rises/the-century",
    name: "The Century",
    place: "Century City, Los Angeles",
    image: "/images/high-rises/century/1.jpg",
    alt: "The Century tower in Century City, Los Angeles",
    summary:
      "A 42-story elliptical tower designed by Robert A.M. Stern Architects, with panoramic views from downtown Los Angeles to the Pacific Ocean. Bachir Oueida has closed more than 100 transactions here, including six of the building's nine penthouses.",
  },
  {
    href: "/high-rises/the-avery",
    name: "The Avery",
    place: "San Francisco",
    image: "/images/highrises1.jpg",
    alt: "The Avery glass high-rise tower in San Francisco",
    summary:
      "A sculpted glass tower close to the offices of some of the world's biggest companies, designed by DMA with interiors by Clodagh Design and views of San Francisco Bay and the city skyline.",
  },
];

export default function HighRisesPage() {
  return (
    <div className="highrises-index">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "High Rises", path: "/high-rises" },
        ])}
      />
      <div className="highrises-index-container">
        <header className="highrises-index-header">
          <h1>Luxury High-Rise Residences</h1>
          <p>
            Bachir Oueida of Douglas Elliman represents buyers and sellers in landmark luxury towers.
            Call <a href="tel:+13107227727">310.722.7727</a> or{' '}
            <Link href="/contact">send a message</Link> to learn more.
          </p>
        </header>

        <div className="highrises-index-grid">
          {towers.map((tower) => (
            <article key={tower.href} className="highrises-index-card">
              <Link href={tower.href} className="highrises-index-image">
                <Image src={tower.image} alt={tower.alt} width={800} height={500} />
              </Link>
              <div className="highrises-index-body">
                <p className="highrises-index-place">{tower.place}</p>
                <h2>
                  <Link href={tower.href}>{tower.name}</Link>
                </h2>
                <p>{tower.summary}</p>
                <Link href={tower.href} className="highrises-index-link">
                  View {tower.name}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
