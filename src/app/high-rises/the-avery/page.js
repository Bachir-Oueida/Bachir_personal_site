import Image from 'next/image';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { breadcrumbSchema } from '@/lib/schema';
import { buildMetadata } from '@/lib/site';
import "../../../styles/highrise-avery.css";

export const metadata = buildMetadata({
  title: "The Avery: Luxury High-Rise Residences in San Francisco",
  description:
    "The Avery is a luxury glass high-rise in San Francisco designed by DMA with interiors by Clodagh Design, featuring Bay views, a 60-foot lap pool and an Equinox-curated fitness center. Inquire with Bachir Oueida.",
  path: "/high-rises/the-avery",
  image: "/images/highrises1.jpg",
});

export default function TheAveryPage() {
  return (
    <div className="avery-page">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "High Rises", path: "/high-rises" },
          { name: "The Avery", path: "/high-rises/the-avery" },
        ])}
      />
      {/* Immersive Hero Section */}
      <section className="hero-section">
        <div className="hero-image-container">
          <Image
            src="/images/highrises1.jpg"
            alt="The Avery glass high-rise tower"
            fill
            className="hero-image"
            priority
          />
        </div>
        
        <div className="hero-content">
          <div className="hero-badge-container">
            <span className="hero-badge">ULTRA LUXURY LIVING</span>
          </div>
          <h1 className="hero-title">
            <span className="title-line">THE</span>
            <span className="title-line main">AVERY</span>
          </h1>
          <p className="hero-subtitle">Luxury high-rise residences in San Francisco</p>
          
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-number">San Francisco</span>
              <span className="stat-label">Location</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat">
              <span className="stat-number">DMA</span>
              <span className="stat-label">Architecture</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat">
              <span className="stat-number">Clodagh</span>
              <span className="stat-label">Interior Design</span>
            </div>
          </div>
          
          <div className="hero-actions">
            <Link href="/contact" className="btn-primary">
              Inquire About The Avery
            </Link>
            <Link href="/properties" className="btn-secondary">
              View Properties
            </Link>
          </div>
        </div>
        
        <div className="scroll-indicator">
          <div className="scroll-line"></div>
          <span>Explore</span>
        </div>
      </section>

      {/* Floating Introduction */}
      <section className="floating-intro">
        <div className="container">
          <div className="intro-card">
            <div className="intro-content">
              <h2>Architectural Excellence</h2>
              <p className="intro-lead">
                The Avery is a luxury residential tower in San Francisco, close to the offices of
                some of the biggest companies in the world. Its sculpted glass exterior was designed by
                the architecture firm DMA, with contemporary and expansive interiors by Clodagh Design.
                Floor-to-ceiling windows take in panoramic views of San Francisco Bay and the city skyline.
              </p>
              <div className="intro-features">
                <div className="feature-point">
                  <div className="feature-icon">🏗️</div>
                  <span>Sculpted Glass Exterior</span>
                </div>
                <div className="feature-point">
                  <div className="feature-icon">🌆</div>
                  <span>Bay and Skyline Views</span>
                </div>
                <div className="feature-point">
                  <div className="feature-icon">🎯</div>
                  <span>Prime Location</span>
                </div>
              </div>
            </div>
            <div className="intro-image">
              <Image
                src="/images/highrises2.jpg"
                alt="Glass facade of The Avery high-rise"
                width={500}
                height={600}
                className="intro-img"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Residence highlights */}
      <section className="residences-section">
        <div className="container">
          <div className="section-header">
            <h2>Residence Highlights</h2>
            <p>Design details that define life at The Avery</p>
          </div>
          
          <div className="residences-grid">
            <div className="residence-card featured">
              <div className="residence-image">
                <Image
                  src="/images/high-rises/avery/2.jpg"
                  alt="Living space with floor-to-ceiling windows at The Avery"
                  width={600}
                  height={400}
                />
                <div className="residence-overlay">
                  <div className="residence-details">
                    <h3>Floor-to-Ceiling Windows</h3>
                    <p>Panoramic views of San Francisco Bay and the city skyline</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="residence-card">
              <div className="residence-image">
                <Image
                  src="/images/high-rises/avery/1.jpg"
                  alt="Contemporary interior designed by Clodagh at The Avery"
                  width={400}
                  height={300}
                />
                <div className="residence-overlay">
                  <div className="residence-details">
                    <h3>Clodagh Interiors</h3>
                    <p>Contemporary, expansive design</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="residence-card">
              <div className="residence-image">
                <Image
                  src="/images/high-rises/avery/3.jpg"
                  alt="Residence interior at The Avery"
                  width={400}
                  height={300}
                />
                <div className="residence-overlay">
                  <div className="residence-details">
                    <h3>Sculpted Glass Tower</h3>
                    <p>Designed by DMA</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Amenities Experience */}
      <section className="amenities-section">
        <div className="amenities-background">
          <Image
            src="/images/highrises3.jpg"
            alt="High-rise tower amenities and skyline"
            fill
            className="amenities-bg"
          />
          <div className="amenities-overlay"></div>
        </div>
        
        <div className="container">
          <div className="amenities-content">
            <h2>World-Class Amenities</h2>
            <p>Resort-style living at home</p>
            
            <div className="amenities-grid">
              <div className="amenity-item">
                <div className="amenity-icon">🏊‍♂️</div>
                <h3>60-Foot Lap Pool</h3>
                <p>A full-length lap pool for daily swims</p>
              </div>
              
              <div className="amenity-item">
                <div className="amenity-icon">🏋️‍♂️</div>
                <h3>Equinox-Curated Fitness</h3>
                <p>Fitness center and yoga room curated by Equinox</p>
              </div>
              
              <div className="amenity-item">
                <div className="amenity-icon">🌿</div>
                <h3>Outdoor Terrace</h3>
                <p>Outdoor terrace with barbecue for entertaining</p>
              </div>
              
              <div className="amenity-item">
                <div className="amenity-icon">🚗</div>
                <h3>Valet Parking</h3>
                <p>Valet parking with an electronic docking station</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Location Advantage */}
      <section className="location-section">
        <div className="container">
          <div className="location-content">
            <div className="location-text">
              <h2>San Francisco Location</h2>
              <p className="location-subtitle">
                Close to the offices of some of the biggest companies in the world
              </p>
              
              <div className="location-highlights">
                <div className="highlight">
                  <h3>Bay Views</h3>
                  <p>Panoramic views of San Francisco Bay and the city skyline</p>
                </div>
                <div className="highlight">
                  <h3>Business Proximity</h3>
                  <p>Minutes from the offices of leading global companies</p>
                </div>
              </div>
              
              <Link href="/contact" className="location-cta">
                Discover Your New Address
              </Link>
            </div>
            
            <div className="location-visual">
              <div className="location-map">
                <Image
                  src="/images/high-rises/avery/1.jpg"
                  alt="The Avery in San Francisco"
                  width={500}
                  height={400}
                  className="map-image"
                />
                <div className="location-pins">
                  <div className="pin avery-pin">
                    <span>The Avery</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="final-cta">
        <div className="container">
          <div className="cta-content">
            <h2>Interested in The Avery?</h2>
            <p>Contact Bachir Oueida at 310.722.7727 to learn more</p>
            <div className="cta-buttons">
              <Link href="/contact" className="btn-primary-large">
                Contact Bachir
              </Link>
              <Link href="/properties" className="btn-outline-large">
                View All Properties
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
