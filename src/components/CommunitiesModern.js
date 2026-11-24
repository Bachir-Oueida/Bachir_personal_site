'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import communitiesData from '@/data/communities';
import "../styles/communitiesModern.css";

const communityHref = (community) =>
  `/communities/${community.title.toLowerCase().replace(/\s+/g, '-')}`;

export default function CommunitiesModern({ isFullPage = false }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted || typeof window === 'undefined') return;

    // Fallback for browsers that don't support IntersectionObserver
    if (!window.IntersectionObserver) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById('communities-modern');
    if (element) {
      observer.observe(element);
    } else {
      // If element not found, show animations anyway
      setIsVisible(true);
    }

    return () => {
      if (observer) {
        observer.disconnect();
      }
    };
  }, [isMounted]);

  return (
    <section id="communities-modern" className="communities-modern" style={{padding: isFullPage ? '60px 0px' : '0px'}}>
      <div className="container">
        {/* Header Section - Only show on full page */}
        {isFullPage ? (
          <div className={`communities-header ${isMounted && isVisible ? 'animate-in' : ''}`}>
            <div className="header-badge">
              <span>EXCLUSIVE NEIGHBORHOODS</span>
            </div>
            <h1 className="main-title">
              Los Angeles Luxury Communities
              <span className="title-accent"> We Serve</span>
            </h1>
            <p className="header-description">
              Bachir Oueida is a Douglas Elliman luxury real estate agent serving buyers and
              sellers in Beverly Hills, Bel Air, Holmby Hills, Trousdale Estates, Brentwood,
              Pacific Palisades, Malibu and Marina del Rey. Call 310.722.7727.
            </p>
          </div>
        ) : (
          <h2 className="sr-only">Luxury real estate communities in Los Angeles</h2>
        )}

        {/* Featured Community */}
        <div className={`featured-community ${isMounted && isVisible ? 'animate-in' : ''}`}>
          <div className="featured-content">
            <div className="featured-image">
              <Image
                src={communitiesData[activeIndex].image}
                alt={`${communitiesData[activeIndex].title} luxury real estate neighborhood, Los Angeles`}
                fill
                className="featured-bg"
              />
              <div className="featured-overlay"></div>
              <div className="featured-info">
                <div className="featured-badge">FEATURED COMMUNITY</div>
                <h3 className="featured-title">{communitiesData[activeIndex].title}</h3>
                <p className="featured-description">
                  {communitiesData[activeIndex].description}
                </p>
                <Link
                  href={communityHref(communitiesData[activeIndex])}
                  className="explore-button"
                >
                  Explore Properties
                  <span className="button-arrow">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Communities Grid */}
        <div className={`communities-grid ${isMounted && isVisible ? 'animate-in' : ''}`}>
          {communitiesData.map((community, index) => (
            <Link
              key={community.title}
              href={communityHref(community)}
              className={`community-card ${index === activeIndex ? 'active' : ''}`}
              onMouseEnter={() => setActiveIndex(index)}
              onFocus={() => setActiveIndex(index)}
            >
              <div className="card-image">
                <Image
                  src={community.image}
                  alt={`${community.title} luxury real estate neighborhood, Los Angeles`}
                  fill
                  className="community-bg"
                />
                <div className="card-overlay"></div>
              </div>
              <div className="card-content">
                <h4 className="community-name">{community.title}</h4>
                <div className="card-indicator">
                  <span className="indicator-dot"></span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Stats Section - Only show on full page */}
        {isFullPage && (
          <div className={`communities-stats ${isMounted && isVisible ? 'animate-in' : ''}`}>
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">8</div>
              <div className="stat-label">Premier Communities</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">$500M+</div>
              <div className="stat-label">Properties Sold</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">30+</div>
              <div className="stat-label">Years of Expertise</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">200+</div>
              <div className="stat-label">Happy Clients</div>
            </div>
          </div>
        </div>
        )}

        {/* Call to Action - Only show on full page */}
        {isFullPage && (
          <div className={`communities-cta ${isMounted && isVisible ? 'animate-in' : ''}`}>
          <div className="cta-content">
            <h3>Ready to Explore These Communities?</h3>
            <p>Let me guide you to your perfect home in Los Angeles&apos; most prestigious neighborhoods.</p>
            <div className="cta-buttons">
              <Link href="/properties" className="cta-primary">View All Properties</Link>
              <Link href="/contact" className="cta-secondary">Schedule Consultation</Link>
            </div>
          </div>
        </div>
        )}
      </div>
    </section>
  );
}
