"use client";

import { useState } from "react";
import WpbLightbox, { MagnifierIcon } from "@/components/WpbLightbox";

// Magnifier button that sits in the corner of an image and opens the zoom viewer.
// The parent element must be positioned (relative or absolute).
export default function WpbZoomButton({ images, index = 0, label = "", className = "" }) {
  const [open, setOpen] = useState(null);

  return (
    <>
      <button type="button" className={`wpb-zoom-btn ${className}`} onClick={() => setOpen(index)} aria-label="Zoom in on image">
        <MagnifierIcon />
      </button>
      {open !== null && (
        <WpbLightbox images={images} index={open} onIndexChange={setOpen} onClose={() => setOpen(null)} label={label} />
      )}
    </>
  );
}
