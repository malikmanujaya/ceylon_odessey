"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "#map", label: "Map" },
  { href: "#places", label: "Places" },
  { href: "#seasons", label: "Seasons" },
  { href: "#routes", label: "Routes" },
  { href: "#practical", label: "Practical" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`site-header${scrolled ? " is-solid" : ""}${open ? " is-open" : ""}`}>
      <a href="#top" className="wordmark" onClick={() => setOpen(false)}>
        Ceylon <span>Odyssey</span>
      </a>
      <button
        type="button"
        className="menu-btn"
        aria-expanded={open}
        aria-controls="site-nav"
        onClick={() => setOpen((o) => !o)}
      >
        {open ? "Close" : "Menu"}
      </button>
      <nav id="site-nav" aria-label="Sections">
        <ul>
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
