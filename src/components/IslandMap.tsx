"use client";

import { useId, useState } from "react";
import { places, months, monthsLong, monthNotes, type Rating } from "@/data/places";
import {
  MAP_W,
  MAP_H,
  coastPath,
  project,
  railHills,
  railKandy,
  railCoast,
  towns,
} from "@/lib/geo";

const ratingWord: Record<Rating, string> = { 2: "good", 1: "mixed", 0: "wet or closed" };

// Label offsets so neighbouring pins don't collide (dx, dy, anchor).
const labelPos: Record<string, [number, number, "start" | "end" | "middle"]> = {
  sigiriya: [0, -15, "middle"],
  dambulla: [-14, 4, "end"],
  polonnaruwa: [14, 4, "start"],
  anuradhapura: [14, 4, "start"],
  kandy: [-14, 4, "end"],
  "nuwara-eliya": [14, -6, "start"],
  "adams-peak": [-14, 4, "end"],
  ella: [14, 6, "start"],
  galle: [-14, 4, "end"],
  mirissa: [0, 26, "start"],
  yala: [14, 4, "start"],
  "arugam-bay": [-14, -10, "end"],
};

const shortName: Record<string, string> = {
  "nuwara-eliya": "Nuwara Eliya",
  mirissa: "Mirissa",
  yala: "Yala",
};

export default function IslandMap() {
  const [month, setMonth] = useState(0);
  const [active, setActive] = useState<string | null>(null);
  const sliderId = useId();

  const good = places.filter((p) => p.months[month] === 2);

  return (
    <div className="map-grid">
      <figure className="map-figure">
        <svg
          viewBox={`-20 -10 ${MAP_W + 40} ${MAP_H + 20}`}
          className="island"
          role="group"
          aria-label={`Map of Sri Lanka with the twelve places in this guide. ${good.length} are in season in ${monthsLong[month]}.`}
        >
          <defs>
            <pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
              <line x1="0" y1="0" x2="0" y2="7" className="hatch-line" />
            </pattern>
          </defs>

          {/* sea swell lines */}
          {[18, 36, 54].map((o) => (
            <path key={o} d={coastPath} className="swell" transform={`translate(${o * 0.08} ${o * 0.08})`} style={{ strokeWidth: 0.6, opacity: 1 - o / 70 }} />
          ))}

          <path d={coastPath} className="land" />

          {/* the central highlands, drawn as rough contours */}
          <g className="contours" aria-hidden="true">
            {[
              [70, 48],
              [52, 36],
              [34, 23],
              [17, 11],
            ].map(([rx, ry], i) => {
              const [cx, cy] = project(6.98, 80.72);
              return <ellipse key={i} cx={cx} cy={cy} rx={rx} ry={ry} transform={`rotate(-28 ${cx} ${cy})`} />;
            })}
          </g>
          <path d={coastPath} className="land-edge" fill="url(#hatch)" />

          <g className="rail" aria-hidden="true">
            <path d={railHills} />
            <path d={railKandy} />
            <path d={railCoast} />
          </g>

          {towns.map((t) => {
            const [x, y] = project(t.lat, t.lon);
            return (
              <g key={t.name} className="town" aria-hidden="true">
                <circle cx={x} cy={y} r={2.5} />
                <text x={t.anchor === "end" ? x - 7 : x + 7} y={y + 4} textAnchor={t.anchor ?? "start"}>
                  {t.name}
                </text>
              </g>
            );
          })}

          {places.map((p) => {
            const [x, y] = project(p.lat, p.lon);
            const r = p.months[month];
            const [dx, dy, anchor] = labelPos[p.id] ?? [14, 4, "start"];
            const isActive = active === p.id;
            return (
              <a
                key={p.id}
                href={`#${p.id}`}
                className={`pin pin-${r}${isActive ? " is-active" : ""}`}
                aria-label={`${p.num}, ${p.name}: ${ratingWord[r]} in ${monthsLong[month]}`}
                onMouseEnter={() => setActive(p.id)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(p.id)}
                onBlur={() => setActive(null)}
              >
                <rect x={x - 9} y={y - 9} width={18} height={18} />
                <text x={x} y={y + 3.6} textAnchor="middle" className="pin-num">
                  {p.num}
                </text>
                <text x={x + dx} y={y + dy} textAnchor={anchor} className="pin-label">
                  {shortName[p.id] ?? p.name}
                </text>
              </a>
            );
          })}

          <g className="compass" aria-hidden="true" transform={`translate(${MAP_W - 40} 40)`}>
            <line x1="0" y1="22" x2="0" y2="-22" />
            <path d="M -6 -12 L 0 -26 L 6 -12 Z" />
            <text x="0" y="-32" textAnchor="middle">N</text>
          </g>
          <g className="scale" aria-hidden="true" transform={`translate(10 ${MAP_H - 18})`}>
            {/* 50 km ≈ 0.45° of latitude */}
            <line x1="0" y1="0" x2={0.45 * 220} y2="0" />
            <line x1="0" y1="-4" x2="0" y2="4" />
            <line x1={0.45 * 220} y1="-4" x2={0.45 * 220} y2="4" />
            <text x="0" y="-8">50 km</text>
          </g>
        </svg>
        <figcaption className="map-legend">
          <span><i className="key key-2" aria-hidden="true" /> good</span>
          <span><i className="key key-1" aria-hidden="true" /> mixed</span>
          <span><i className="key key-0" aria-hidden="true" /> wet or closed</span>
          <span><i className="key key-rail" aria-hidden="true" /> railway</span>
        </figcaption>
      </figure>

      <div className="map-panel">
        <label htmlFor={sliderId} className="mono-label">
          Travelling in
        </label>
        <p className="map-month" aria-live="polite">
          {monthsLong[month]}
        </p>
        <input
          id={sliderId}
          type="range"
          min={0}
          max={11}
          step={1}
          value={month}
          onChange={(e) => setMonth(Number(e.target.value))}
          aria-valuetext={monthsLong[month]}
          className="month-range"
        />
        <div className="month-ticks" aria-hidden="true">
          {months.map((m, i) => (
            <button
              key={m}
              type="button"
              tabIndex={-1}
              onClick={() => setMonth(i)}
              className={i === month ? "is-on" : undefined}
            >
              {m[0]}
            </button>
          ))}
        </div>
        <p className="map-note">{monthNotes[month]}</p>

        <ol className="map-list">
          {places.map((p) => {
            const r = p.months[month];
            return (
              <li key={p.id} className={active === p.id ? "is-active" : undefined}>
                <a
                  href={`#${p.id}`}
                  onMouseEnter={() => setActive(p.id)}
                  onMouseLeave={() => setActive(null)}
                  onFocus={() => setActive(p.id)}
                  onBlur={() => setActive(null)}
                >
                  <span className="ml-num">{p.num}</span>
                  <span className="ml-name">{p.name}</span>
                  <span className={`ml-state ml-${r}`}>
                    <i className={`key key-${r}`} aria-hidden="true" />
                    {ratingWord[r]}
                  </span>
                </a>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
