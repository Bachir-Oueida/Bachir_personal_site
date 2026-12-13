import Image from "next/image";
import JsonLd from "@/components/JsonLd";
import WpbInquiryForm from "@/components/WpbInquiryForm";
import WpbGallery from "@/components/WpbGallery";
import WpbZoomButton from "@/components/WpbZoomButton";
import WpbFilm from "@/components/WpbFilm";
import { breadcrumbSchema } from "@/lib/schema";
import "../styles/wpbBuilding.css";

// Shared layout for co-broker building pages (Related Ross buildings).
// Copy, logos and images come from the building's data file.

// Building logo and Related Ross logo shown together. Logos are white on dark panels.
function BrandLockup({ logos, name, className = "" }) {
  const ross = logos.relatedRoss.white;
  return (
    <div className={`wpb-lockup ${className}`}>
      {logos.building ? (
        <Image
          src={logos.building.src}
          alt={`${name} logo`}
          width={logos.building.width}
          height={logos.building.height}
          className="wpb-lockup-building"
        />
      ) : (
        // Temporary wordmark until the supplied building logo is added to the data file.
        <span className="wpb-lockup-wordmark">{name}</span>
      )}
      <span className="wpb-lockup-rule" aria-hidden="true" />
      <Image
        src={ross.src}
        alt="Related Ross logo"
        width={ross.width}
        height={ross.height}
        className="wpb-lockup-ross"
      />
    </div>
  );
}

function Paragraphs({ items, className = "" }) {
  return items.map((text) => (
    <p className={`wpb-body ${className}`} key={text.slice(0, 40)}>
      {text}
    </p>
  ));
}

// Plain data for the zoom viewer (images from the data file may carry extra fields).
function zoomList(images) {
  return images.map(({ src, alt }) => ({ src, alt }));
}

function MediaSet({ images, label }) {
  if (!images?.length) return null;
  const count = Math.min(images.length, 3);
  const shown = images.slice(0, 3);
  return (
    <div className={`wpb-media-set wpb-media-set--${count}`}>
      {shown.map((image, index) => (
        <div
          className={`wpb-media wpb-media--${index + 1}`}
          key={image.src}
          style={image.ratio ? { aspectRatio: image.ratio } : undefined}
        >
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(max-width: 900px) 100vw, 60vw"
            className="wpb-media-img"
          />
          <WpbZoomButton images={zoomList(shown)} index={index} label={label} />
        </div>
      ))}
    </div>
  );
}

export default function WpbBuildingPage({ building }) {
  const b = building;
  let splitIndex = 0;
  let statementIndex = 0;
  let classicIndex = 0;

  return (
    <div className={`wpb-page wpb-page--${b.slug}`}>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: b.name, path: `/west-palm-beach/${b.slug}` },
        ])}
      />

      {/* Hero */}
      <section className="wpb-hero">
        <div className="wpb-hero-media">
          <Image src={b.hero.image} alt={b.hero.imageAlt} fill priority sizes="100vw" className="wpb-hero-img" />
        </div>
        <WpbZoomButton images={[{ src: b.hero.image, alt: b.hero.imageAlt }]} label={b.name} className="wpb-zoom-btn--hero" />
        <BrandLockup logos={b.logos} name={b.name} className="wpb-hero-lockup" />
        <div className="wpb-hero-content">
          <p className="wpb-hero-tagline">{b.hero.tagline}</p>
          <h1 className="wpb-hero-title">{b.hero.leadHeadline}</h1>
          <p className="wpb-hero-support">{b.hero.supportingLine}</p>
          <a className="wpb-cta" href="#inquire">
            {b.ctaLabel}
          </a>
        </div>
      </section>

      {/* Key facts */}
      <section className="wpb-facts" aria-label="Key facts">
        <ul className="wpb-highlights">
          {b.highlights.map((item) => (
            <li className="wpb-highlight" key={item.label}>
              <span className="wpb-highlight-value">{item.value}</span>
              <span className="wpb-highlight-label">{item.label}</span>
            </li>
          ))}
        </ul>
        <dl className="wpb-details">
          {b.facts.map((fact) => (
            <div className="wpb-detail" key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Intro */}
      <section className="wpb-intro" id="intro">
        <p className="wpb-eyebrow">{b.intro.tagline}</p>
        <Paragraphs items={b.intro.paragraphs} className="wpb-body--lead" />
      </section>

      {b.film?.src && <WpbFilm src={b.film.src} poster={b.film.poster} label={b.film.label} ratio={b.film.ratio} />}

      {/* Content sections */}
      {b.sections.map((section) => {
        if (section.layout === "classic") {
          // Restored layout: 4:8 split, image side alternates, images at 4:3 (16:10 when single).
          const imageLast = classicIndex++ % 2 === 1;
          const images = (section.images ?? []).slice(0, 2);
          const stacked = section.media === "stack";
          return (
            <section
              className={`wpb-classic ${imageLast ? "wpb-classic--image-last" : ""}`}
              id={section.id}
              key={section.id}
            >
              <div className="wpb-classic-text">
                <h2 className="wpb-title">{section.tagline}</h2>
                <Paragraphs items={section.paragraphs} />
              </div>
              <div className={`wpb-classic-media wpb-classic-media--${stacked ? "stack" : images.length}`}>
                {images.map((image, imageIndex) => (
                  <div className="wpb-classic-tile" key={image.src}>
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes={stacked ? "(max-width: 900px) 100vw, 62vw" : "(max-width: 900px) 100vw, 60vw"}
                      className="wpb-classic-img"
                    />
                    <WpbZoomButton images={zoomList(images)} index={imageIndex} label={section.tagline} />
                  </div>
                ))}
              </div>
            </section>
          );
        }

        if (section.layout === "full") {
          const image = section.images?.[0];
          return (
            <section className="wpb-full" id={section.id} key={section.id}>
              {image && (
                <div className="wpb-full-media">
                  <Image src={image.src} alt={image.alt} fill sizes="100vw" className="wpb-full-img" />
                  <WpbZoomButton images={zoomList([image])} label={section.tagline} className="wpb-zoom-btn--top" />
                </div>
              )}
              <div className="wpb-full-card">
                <h2 className="wpb-title">{section.tagline}</h2>
                <Paragraphs items={section.paragraphs} />
              </div>
            </section>
          );
        }

        if (section.layout === "statement") {
          const tint = statementIndex++ % 2 === 0 ? "sand" : "sea";
          return (
            <section className={`wpb-statement wpb-statement--${tint}`} id={section.id} key={section.id}>
              <h2 className="wpb-title">{section.tagline}</h2>
              <Paragraphs items={section.paragraphs} className="wpb-body--lead" />
            </section>
          );
        }

        const flip = splitIndex++ % 2 === 1;
        return (
          <section className={`wpb-split ${flip ? "wpb-split--flip" : ""}`} id={section.id} key={section.id}>
            <div className="wpb-split-text">
              <h2 className="wpb-title">{section.tagline}</h2>
              <Paragraphs items={section.paragraphs} />
            </div>
            <MediaSet images={section.images} label={section.tagline} />
          </section>
        );
      })}

      {/* Gallery */}
      {b.gallery?.length > 0 && <WpbGallery groups={b.gallery} title="Gallery" eyebrow={`Discover ${b.name}`} />}

      {/* Design team */}
      <section className="wpb-team">
        <div className="wpb-team-head">
          <h2 className="wpb-title">The Design Team</h2>
        </div>
        <div className="wpb-team-grid">
          {b.designTeam.map((member) => {
            const [name, role] = member.heading.split(" · ");
            return (
              <article className="wpb-team-card" key={member.heading}>
                <p className="wpb-team-role">{role}</p>
                <h3 className="wpb-team-name">{name}</h3>
                <Paragraphs items={member.paragraphs} className="wpb-body--small" />
              </article>
            );
          })}
        </div>
      </section>

      {/* Approved quotes */}
      {b.quotes?.length > 0 && (
        <section className={`wpb-quotes wpb-quotes--${b.quotes.length}`} aria-label="Quotes">
          {b.quotes.map((quote) => (
            <figure className="wpb-quote" key={quote.name}>
              <blockquote className="wpb-quote-text">“{quote.text}”</blockquote>
              <figcaption className="wpb-quote-by">
                <span className="wpb-quote-name">{quote.name}</span>
                <span className="wpb-quote-role">{quote.role}</span>
              </figcaption>
            </figure>
          ))}
        </section>
      )}

      {/* Related Ross. Omitted when a building has no approved copy of its own. */}
      {b.relatedRoss?.length > 0 && (
        <section className="wpb-ross">
          <div className="wpb-ross-inner">
            <Image
              src={b.logos.relatedRoss.black.src}
              alt="Related Ross logo"
              width={b.logos.relatedRoss.black.width}
              height={b.logos.relatedRoss.black.height}
              className="wpb-ross-logo"
            />
            <div className="wpb-ross-grid">
              {b.relatedRoss.map((block) => (
                <div className="wpb-ross-block" key={block.heading}>
                  <h2 className="wpb-title wpb-title--small">{block.heading}</h2>
                  <Paragraphs items={block.paragraphs} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Inquiry and broker details */}
      <section className="wpb-inquire" id="inquire">
        <div className="wpb-inquire-grid">
          <div className="wpb-inquire-intro">
            <BrandLockup logos={b.logos} name={b.name} className="wpb-inquire-lockup" />
            <p className="wpb-inquire-exclusive">{b.exclusiveSalesLine}</p>
            <h2 className="wpb-title wpb-title--light">{b.ctaLabel}</h2>
            <p className="wpb-inquire-note">{b.privacyNote}</p>

            <div className="wpb-agent">
              <p className="wpb-agent-name">{b.agent.name}</p>
              <p>
                <a href={b.agent.phoneHref}>{b.agent.phoneDisplay}</a>
              </p>
              <p>
                <a href={`mailto:${b.agent.email}`}>{b.agent.email}</a>
              </p>
              <Image
                src={b.agent.brokerageLogo}
                alt={b.agent.brokerageLogoAlt}
                width={200}
                height={60}
                className="wpb-agent-logo"
              />
            </div>
          </div>

          <div className="wpb-inquire-form">
            <WpbInquiryForm propertyTitle={`${b.name}, ${b.address}`} buttonLabel={b.ctaLabel} />
          </div>
        </div>
      </section>

      <footer className="wpb-legal">
        <p className="wpb-exclusive">{b.exclusiveSalesLine}</p>
        <p className="wpb-disclaimer">{b.disclaimer}</p>
      </footer>
    </div>
  );
}
