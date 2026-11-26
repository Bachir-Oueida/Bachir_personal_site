"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";

// Fullscreen image viewer with zoom. Click or double-tap to zoom, wheel or pinch to adjust,
// drag to pan, arrow keys or swipe to move between images.

const MIN_SCALE = 1;
const MAX_SCALE = 4;
const CLICK_ZOOM = 2.5;
const RESET = { scale: 1, x: 0, y: 0 };

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function pad(n) {
  return String(n).padStart(2, "0");
}

function Icon({ path }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d={path} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function MagnifierIcon({ plus = true }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d={plus ? "M10.5 7.8v5.4M7.8 10.5h5.4M15.5 15.5L21 21" : "M7.8 10.5h5.4M15.5 15.5L21 21"} strokeLinecap="round" />
    </svg>
  );
}

export default function WpbLightbox({ images, index, onIndexChange, onClose, label = "" }) {
  const [view, setView] = useState(RESET);
  const [dragging, setDragging] = useState(false);
  const [mounted, setMounted] = useState(false);
  const frameRef = useRef(null);
  const pointers = useRef(new Map());
  const gesture = useRef({ moved: 0, startX: 0, startY: 0, originX: 0, originY: 0, pinchDist: 0, pinchScale: 1 });

  const total = images.length;
  const image = images[index];
  const zoomed = view.scale > 1.01;

  useEffect(() => {
    setMounted(true);
  }, []);

  const limits = useCallback((scale) => {
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect) return { x: 0, y: 0 };
    return { x: (rect.width * (scale - 1)) / 2, y: (rect.height * (scale - 1)) / 2 };
  }, []);

  // Zoom keeping the point (px, py), measured from the frame centre, under the cursor.
  const zoomAt = useCallback(
    (nextScale, px = 0, py = 0) => {
      setView((prev) => {
        const scale = clamp(nextScale(prev.scale), MIN_SCALE, MAX_SCALE);
        if (scale <= MIN_SCALE) return RESET;
        const ratio = scale / prev.scale;
        const max = limits(scale);
        return {
          scale,
          x: clamp(px - (px - prev.x) * ratio, -max.x, max.x),
          y: clamp(py - (py - prev.y) * ratio, -max.y, max.y),
        };
      });
    },
    [limits]
  );

  const pan = (x, y) => {
    const max = limits(view.scale);
    setView({ scale: view.scale, x: clamp(x, -max.x, max.x), y: clamp(y, -max.y, max.y) });
  };

  const go = useCallback(
    (delta) => {
      if (total < 2) return;
      setView(RESET);
      onIndexChange((index + delta + total) % total);
    },
    [index, onIndexChange, total]
  );

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
      else if (event.key === "ArrowRight") go(1);
      else if (event.key === "ArrowLeft") go(-1);
      else if (event.key === "+" || event.key === "=") zoomAt((s) => s * 1.5);
      else if (event.key === "-" || event.key === "_") zoomAt((s) => s / 1.5);
      else if (event.key === "0") setView(RESET);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [go, onClose, zoomAt]);

  const relative = (event) => {
    const rect = frameRef.current.getBoundingClientRect();
    return { x: event.clientX - (rect.left + rect.width / 2), y: event.clientY - (rect.top + rect.height / 2) };
  };

  const onPointerDown = (event) => {
    frameRef.current.setPointerCapture(event.pointerId);
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    const g = gesture.current;
    if (pointers.current.size === 1) {
      g.moved = 0;
      g.startX = event.clientX;
      g.startY = event.clientY;
      g.originX = view.x;
      g.originY = view.y;
      setDragging(zoomed);
    } else if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      g.pinchDist = Math.hypot(a.x - b.x, a.y - b.y);
      g.pinchScale = view.scale;
      g.moved = 99;
    }
  };

  const onPointerMove = (event) => {
    if (!pointers.current.has(event.pointerId)) return;
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    const g = gesture.current;

    if (pointers.current.size === 2 && g.pinchDist) {
      const [a, b] = [...pointers.current.values()];
      const distance = Math.hypot(a.x - b.x, a.y - b.y);
      const rect = frameRef.current.getBoundingClientRect();
      const midX = (a.x + b.x) / 2 - (rect.left + rect.width / 2);
      const midY = (a.y + b.y) / 2 - (rect.top + rect.height / 2);
      zoomAt(() => g.pinchScale * (distance / g.pinchDist), midX, midY);
      return;
    }

    const dx = event.clientX - g.startX;
    const dy = event.clientY - g.startY;
    g.moved = Math.max(g.moved, Math.hypot(dx, dy));
    if (zoomed && pointers.current.size === 1) pan(g.originX + dx, g.originY + dy);
  };

  const onPointerUp = (event) => {
    const g = gesture.current;
    const wasSingle = pointers.current.size === 1;
    pointers.current.delete(event.pointerId);
    setDragging(false);
    if (!wasSingle) {
      g.pinchDist = 0;
      return;
    }
    if (g.moved >= 99) return;

    const dx = event.clientX - g.startX;
    const dy = event.clientY - g.startY;
    if (g.moved < 6) {
      if (zoomed) setView(RESET);
      else {
        const p = relative(event);
        zoomAt(() => CLICK_ZOOM, p.x, p.y);
      }
      return;
    }
    if (!zoomed && Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) go(dx < 0 ? 1 : -1);
  };

  const onWheel = (event) => {
    const p = relative(event);
    zoomAt((s) => s * (event.deltaY < 0 ? 1.2 : 1 / 1.2), p.x, p.y);
  };

  if (!mounted || !image) return null;

  const caption = total > 1 ? `${label ? `${label} · ` : ""}${pad(index + 1)} / ${pad(total)}` : label;

  return createPortal(
    <div className="wpb-lightbox" role="dialog" aria-modal="true" aria-label={label || image.alt}>
      <button type="button" className="wpb-lightbox-backdrop" onClick={onClose} aria-label="Close" tabIndex={-1} />

      <div
        ref={frameRef}
        className={`wpb-lightbox-frame ${zoomed ? "is-zoomed" : ""} ${dragging ? "is-dragging" : ""}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onWheel={onWheel}
      >
        <div className="wpb-lightbox-zoom" style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})` }}>
          <Image src={image.src} alt={image.alt} fill sizes="200vw" quality={90} className="wpb-lightbox-img" priority draggable={false} />
        </div>
      </div>

      {caption && <p className="wpb-lightbox-counter">{caption}</p>}

      <div className="wpb-lightbox-tools">
        <button type="button" className="wpb-lightbox-btn" onClick={() => zoomAt((s) => s / 1.5)} disabled={!zoomed} aria-label="Zoom out">
          <MagnifierIcon plus={false} />
        </button>
        <button
          type="button"
          className="wpb-lightbox-btn"
          onClick={() => zoomAt((s) => s * 1.5)}
          disabled={view.scale >= MAX_SCALE}
          aria-label="Zoom in"
        >
          <MagnifierIcon />
        </button>
        <button type="button" className="wpb-lightbox-btn" onClick={onClose} aria-label="Close">
          <Icon path="M6 6l12 12M18 6L6 18" />
        </button>
      </div>

      {total > 1 && (
        <>
          <button type="button" className="wpb-lightbox-btn wpb-lightbox-nav wpb-lightbox-nav--prev" onClick={() => go(-1)} aria-label="Previous image">
            <Icon path="M15 5l-7 7 7 7" />
          </button>
          <button type="button" className="wpb-lightbox-btn wpb-lightbox-nav wpb-lightbox-nav--next" onClick={() => go(1)} aria-label="Next image">
            <Icon path="M9 5l7 7-7 7" />
          </button>
        </>
      )}
    </div>,
    document.body
  );
}
