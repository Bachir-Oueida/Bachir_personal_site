"use client";

import { useRef, useState } from "react";
import Image from "next/image";

// Cinematic film block. The film stays on its poster until the visitor presses play,
// then the native controls take over. It returns to the poster when the film ends.

// Optional `ratio` (for example "3840 / 1234") sizes the stage to the film so wide films are not letterboxed.
export default function WpbFilm({ src, poster, label = "The Film", ratio }) {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  const play = () => {
    const video = videoRef.current;
    if (!video) return;
    setPlaying(true);
    video.play();
  };

  const reset = () => {
    const video = videoRef.current;
    if (video) video.currentTime = 0;
    setPlaying(false);
  };

  return (
    <section className="wpb-film" aria-label={label}>
      <p className="wpb-film-label">{label}</p>
      <div className="wpb-film-stage" style={ratio ? { "--wpb-film-ratio": ratio } : undefined}>
        <video
          ref={videoRef}
          className="wpb-film-video"
          src={src}
          poster={poster}
          playsInline
          preload="metadata"
          controls={playing}
          onEnded={reset}
        />
        <button
          type="button"
          className={`wpb-film-overlay ${playing ? "is-hidden" : ""}`}
          onClick={play}
          aria-label="Play film"
          tabIndex={playing ? -1 : 0}
        >
          {poster && <Image src={poster} alt="" fill sizes="100vw" className="wpb-film-poster" />}
          <span className="wpb-film-shade" aria-hidden="true" />
          <span className="wpb-film-play" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="26" height="26">
              <path d="M8 5.5v13l11-6.5z" fill="currentColor" />
            </svg>
          </span>
          <span className="wpb-film-play-text">Play</span>
        </button>
      </div>
    </section>
  );
}
