"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  src: string;
  poster: string;
  label: string;
  className?: string;
  // The opening film loads straight away; the rest wait until they're near.
  eager?: boolean;
};

// A muted looping clip that only downloads when it comes near the viewport,
// pauses when it leaves, never autoplays under prefers-reduced-motion,
// and always has a visible pause/play control.
export default function FilmClip({ src, poster, label, className, eager = false }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(eager);
  const [playing, setPlaying] = useState(false);
  const userPaused = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          if (!reduce && !userPaused.current) {
            el.play().catch(() => {});
          }
        } else {
          el.pause();
        }
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const el = ref.current;
    if (!el) return;
    if (el.paused) {
      userPaused.current = false;
      setNear(true);
      el.play().catch(() => {});
    } else {
      userPaused.current = true;
      el.pause();
    }
  };

  return (
    <div className={`film ${className ?? ""}`}>
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload={eager ? "auto" : "none"}
        poster={poster}
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        src={near ? src : undefined}
      />
      <button type="button" className="film-toggle" onClick={toggle} aria-label={playing ? `Pause video: ${label}` : `Play video: ${label}`}>
        {playing ? (
          <svg viewBox="0 0 12 12" aria-hidden="true"><rect x="2" y="1.5" width="2.6" height="9" /><rect x="7.4" y="1.5" width="2.6" height="9" /></svg>
        ) : (
          <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 1.5 L10.5 6 L3 10.5 Z" /></svg>
        )}
        <span>{playing ? "Pause" : "Play"}</span>
      </button>
    </div>
  );
}
