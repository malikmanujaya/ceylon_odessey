import type { Place } from "@/data/places";
import Plate from "./Plate";
import FilmClip from "./FilmClip";

export default function PlaceEntry({ place, flip }: { place: Place; flip: boolean }) {
  const [lead, ...rest] = place.photos;
  return (
    <article id={place.id} className={`entry${flip ? " entry--flip" : ""}`} aria-labelledby={`${place.id}-h`}>
      <header className="entry-head">
        <p className="entry-num" aria-hidden="true">
          {place.num}
        </p>
        <div>
          <h3 id={`${place.id}-h`} className="entry-name">
            {place.name}
            {place.local && (
              <span className="entry-local" lang="si">
                {place.local}
              </span>
            )}
          </h3>
          <p className="entry-coords mono">
            {place.lat.toFixed(3)}° N &nbsp;{place.lon.toFixed(3)}° E
          </p>
        </div>
      </header>

      <div className="entry-body">
        <Plate photo={lead} label={`Pl. ${place.num}a`} className={`entry-lead${lead.h > lead.w ? " is-tall" : ""}`} />
        <div className="entry-text">
          <p className="entry-headline">{place.headline}</p>
          {place.body.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
          <dl className="notes">
            {place.notes.map((n) => (
              <div key={n.label}>
                <dt>{n.label}</dt>
                <dd>{n.value}</dd>
              </div>
            ))}
          </dl>
          <p className="tip">
            <span className="tip-mark">Note</span>
            {place.tip}
          </p>
        </div>
      </div>

      {rest.length > 0 && (
        <div className={`entry-more entry-more--${Math.min(rest.length, 3)}`}>
          {rest.map((ph, i) => (
            <Plate
              key={ph.src}
              photo={ph}
              label={`Pl. ${place.num}${String.fromCharCode(98 + i)}`}
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            />
          ))}
        </div>
      )}

      {place.video && (
        <figure className="entry-film">
          <FilmClip src={place.video.src} poster={place.video.poster} label={place.video.label} />
          <figcaption>
            <span className="plate-label">Film</span>
            <span className="plate-caption">{place.video.label}.</span>
            <span className="plate-credit">{place.video.credit}</span>
          </figcaption>
        </figure>
      )}
    </article>
  );
}
