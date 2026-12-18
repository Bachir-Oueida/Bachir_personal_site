"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import WpbLightbox, { MagnifierIcon } from "@/components/WpbLightbox";

// Tabbed image gallery: scroll-snap slider with arrows, counter and progress bar.
// Clicking a slide opens the shared zoom viewer.

function Arrow({ direction }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d={direction === "prev" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function pad(n) {
  return String(n).padStart(2, "0");
}

export default function WpbGallery({ groups, title = "Gallery", eyebrow = "Gallery" }) {
  const [activeId, setActiveId] = useState(groups[0].id);
  const [index, setIndex] = useState(0);
  const [lightbox, setLightbox] = useState(null);
  const trackRef = useRef(null);
  const frame = useRef(0);

  const group = groups.find((g) => g.id === activeId) ?? groups[0];
  const total = group.images.length;

  // Work out which slide is leading the track.
  const syncIndex = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const slides = Array.from(track.children);
    const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
    if (atEnd) {
      setIndex(slides.length - 1);
      return;
    }
    const padLeft = parseFloat(getComputedStyle(track).paddingLeft) || 0;
    const target = track.scrollLeft + padLeft;
    let best = 0;
    let bestDistance = Infinity;
    slides.forEach((slide, i) => {
      const distance = Math.abs(slide.offsetLeft - target);
      if (distance < bestDistance) {
        bestDistance = distance;
        best = i;
      }
    });
    setIndex(best);
  }, []);

  const onScroll = () => {
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(syncIndex);
  };

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const goTo = useCallback((i) => {
    const track = trackRef.current;
    if (!track) return;
    const slide = track.children[i];
    if (!slide) return;
    const padLeft = parseFloat(getComputedStyle(track).paddingLeft) || 0;
    track.scrollTo({ left: slide.offsetLeft - padLeft, behavior: "smooth" });
  }, []);

  const selectGroup = (id) => {
    setActiveId(id);
    setIndex(0);
  };

  // Bring the slider to the image that was last viewed.
  const closeLightbox = useCallback(() => {
    if (lightbox !== null) goTo(lightbox);
    setLightbox(null);
  }, [goTo, lightbox]);

  return (
    <section className="wpb-gallery" id="gallery" aria-label={title}>
      <div className="wpb-gallery-head">
        <div>
          <p className="wpb-gallery-eyebrow">{eyebrow}</p>
          <h2 className="wpb-title wpb-title--light">{title}</h2>
        </div>
        <div className="wpb-gallery-tabs" role="tablist" aria-label="Gallery categories">
          {groups.map((g) => (
            <button
              type="button"
              role="tab"
              aria-selected={g.id === group.id}
              className={`wpb-gallery-tab ${g.id === group.id ? "is-active" : ""}`}
              key={g.id}
              onClick={() => selectGroup(g.id)}
            >
              {g.label}
              <span className="wpb-gallery-tab-count">{g.images.length}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="wpb-gallery-stage">
        <div
          className="wpb-gallery-track"
          ref={trackRef}
          onScroll={onScroll}
          key={group.id}
          tabIndex={0}
          aria-roledescription="carousel"
          aria-label={`${group.label} images`}
        >
          {group.images.map((image, i) => (
            <button
              type="button"
              className="wpb-gallery-slide"
              key={image.src}
              style={{ aspectRatio: `${image.width} / ${image.height}` }}
              onClick={() => setLightbox(i)}
              aria-label={`Zoom image ${i + 1} of ${total}`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 700px) 88vw, 62vw"
                className="wpb-gallery-img"
              />
              <span className="wpb-zoom-btn wpb-zoom-btn--icon" aria-hidden="true">
                <MagnifierIcon />
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="wpb-gallery-controls">
        <p className="wpb-gallery-counter" aria-live="polite">
          <span>{pad(index + 1)}</span> / {pad(total)}
        </p>
        <div className="wpb-gallery-progress" aria-hidden="true">
          <span style={{ width: `${((index + 1) / total) * 100}%` }} />
        </div>
        <div className="wpb-gallery-arrows">
          <button type="button" className="wpb-gallery-arrow" onClick={() => goTo(Math.max(index - 1, 0))} disabled={index === 0} aria-label="Previous image">
            <Arrow direction="prev" />
          </button>
          <button
            type="button"
            className="wpb-gallery-arrow"
            onClick={() => goTo(Math.min(index + 1, total - 1))}
            disabled={index >= total - 1}
            aria-label="Next image"
          >
            <Arrow direction="next" />
          </button>
        </div>
      </div>

      {lightbox !== null && (
        <WpbLightbox images={group.images} index={lightbox} onIndexChange={setLightbox} onClose={closeLightbox} label={group.label} />
      )}
    </section>
  );
}
