import SiteHeader from "@/components/SiteHeader";
import FilmClip from "@/components/FilmClip";
import IslandMap from "@/components/IslandMap";
import PlaceEntry from "@/components/PlaceEntry";
import { places, regions, months, routes, ledger, credits, type Rating } from "@/data/places";

const WHATSAPP = "https://wa.me/94769028006";

const stations = [
  { name: "Kandy", m: 500, t: "0:00" },
  { name: "Peradeniya", m: 480, t: "0:15" },
  { name: "Hatton", m: 1270, t: "2:45" },
  { name: "Nanu Oya", m: 1610, t: "4:00" },
  { name: "Pattipola", m: 1898, t: "5:00" },
  { name: "Haputale", m: 1430, t: "5:50" },
  { name: "Ella", m: 1040, t: "6:50" },
];

// Drawn at two sizes so the labels stay readable: a wide one for tablets and
// desktops, and a narrow, taller one for phones. CSS shows one or the other.
function Profile({ W, H, className }: { W: number; H: number; className: string }) {
  const maxM = 2000;
  const pts = stations.map((s, i) => [70 + (i * (W - 100)) / (stations.length - 1), H - 30 - (s.m / maxM) * (H - 60)] as const);
  const d = pts.map(([x, y], i) => `${i ? "L" : "M"} ${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={`profile ${className}`} role="img" aria-label="Elevation profile of the railway from Kandy at about 500 metres, climbing to Pattipola at 1,898 metres, then down to Ella at about 1,040 metres.">
      {[500, 1000, 1500].map((m) => {
        const y = H - 30 - (m / maxM) * (H - 60);
        return (
          <g key={m} className="profile-grid">
            <line x1="0" x2={W - 10} y1={y} y2={y} />
            <text x="0" y={y - 4}>{m} m</text>
          </g>
        );
      })}
      <path d={`${d} L ${pts[pts.length - 1][0]} ${H - 30} L ${pts[0][0]} ${H - 30} Z`} className="profile-fill" />
      <path d={d} className="profile-line" />
      {pts.map(([x, y], i) => (
        <g key={stations[i].name} className={`profile-stn${i % 2 ? " is-minor" : ""}`}>
          <circle cx={x} cy={y} r="3.5" />
          <text x={x} y={H - 12} textAnchor="middle">{stations[i].name}</text>
        </g>
      ))}
    </svg>
  );
}

const ratingWord: Record<Rating, string> = { 2: "Good", 1: "Mixed", 0: "Wet or closed" };

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        {/* ——— Opening ——— */}
        <section id="top" className="hero" aria-labelledby="hero-title">
          <FilmClip
            src="/video/hero-sigiriya.mp4"
            poster="/video/hero-sigiriya.webp"
            label="Drone footage over the brick palace terraces on the summit of Sigiriya, with forest stretching to the hills"
            className="hero-film"
            eager
          />
          <div className="hero-inner">
            <p className="hero-kicker mono">Field guide · Sri Lanka · 12 stops</p>
            <h1 id="hero-title" className="hero-title">
              <span>Ceylon</span>{" "}
              <span>Odyssey</span>
            </h1>
            <div className="hero-foot">
              <p className="hero-deck">
                Twelve places on one island, the roads and railways between them, and which side of the island to be on
                in each month.
              </p>
              <p className="hero-fig mono">
                Fig. 1. The palace terraces on top of Sigiriya, 7.957° N 80.760° E.
                <br />
                Film: 7 Zelenskij / Pexels
              </p>
            </div>
          </div>
        </section>

        {/* ——— The island in numbers ——— */}
        <section className="facts" aria-label="The island in numbers">
          <dl>
            <div><dt>432 km</dt><dd>north to south, Point Pedro to Dondra Head</dd></div>
            <div><dt>1,340 km</dt><dd>of coastline, with two monsoons that hit opposite coasts</dd></div>
            <div><dt>8</dt><dd>UNESCO World Heritage sites, including all six cultural ones in this guide</dd></div>
            <div><dt>2,243 m</dt><dd>Adam&rsquo;s Peak, climbed overnight by pilgrims</dd></div>
          </dl>
          <p className="facts-lede">
            Sri Lanka is small enough to cross in a day and varied enough to fill a month. The one thing to plan around is
            the weather. From <strong>December to April</strong> the south and west coasts and the hills are dry. From{" "}
            <strong>May to September</strong> the rain moves over to them, and the east coast and the old capitals have
            their best months.
          </p>
        </section>

        {/* ——— Map ——— */}
        <section id="map" className="map-section" aria-labelledby="map-title">
          <div className="section-head section-head--dark">
            <p className="mono-label">The island, month by month</p>
            <h2 id="map-title" className="section-title">Where to be, and when</h2>
            <p className="section-intro">
              Move the slider to a month. Each square turns gold where that month is good and stays hollow where
              it&rsquo;s wet or closed. Select a place to jump to it.
            </p>
          </div>
          <IslandMap />
        </section>

        {/* ——— Places ——— */}
        <section id="places" className="places" aria-label="The twelve places">
          {regions.map((r) => {
            const list = places.filter((p) => p.region === r.id);
            return (
              <div key={r.id} className="chapter">
                <header className="chapter-head">
                  <p className="chapter-numeral" aria-hidden="true">{r.numeral}</p>
                  <div>
                    <h2 className="chapter-name">{r.name}</h2>
                    <p className="chapter-line">{r.line}</p>
                  </div>
                </header>
                {list.map((p) => (
                  <PlaceEntry key={p.id} place={p} flip={Number(p.num) % 2 === 0} />
                ))}

                {r.id === "hills" && (
                  <aside className="train" aria-labelledby="train-title">
                    <FilmClip
                      src="/video/nine-arch.mp4"
                      poster="/video/nine-arch.webp"
                      label="A train crossing the Nine Arch Bridge near Ella, filmed from a drone"
                      className="train-film"
                    />
                    <div className="train-card">
                      <p className="mono-label">Interlude · the hill line</p>
                      <h3 id="train-title" className="train-title">Kandy to Ella by train</h3>
                      <p>
                        About seven hours and roughly 1,400 metres of climbing and descent, past tea estates, through
                        dozens of tunnels and up to Pattipola, the highest station on the network. Sit on the right
                        leaving Kandy for the best views.
                      </p>
                      <Profile W={640} H={180} className="profile-lg" />
                      <Profile W={340} H={190} className="profile-sm" />
                      <table className="timetable">
                        <caption className="sr-only">Approximate elapsed time from Kandy and station elevation</caption>
                        <thead>
                          <tr><th scope="col">Station</th><th scope="col">Height</th><th scope="col">From Kandy</th></tr>
                        </thead>
                        <tbody>
                          {stations.map((s) => (
                            <tr key={s.name}>
                              <th scope="row">{s.name}</th>
                              <td>≈{s.m.toLocaleString("en-GB")} m</td>
                              <td>{s.t}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                      <p className="small">
                        Times are typical for the morning express services and the trains often run late. Reserved
                        seats on this line sell out weeks ahead in season, so book through Sri Lanka Railways&rsquo;
                        official e-ticket site.
                      </p>
                      <p className="plate-credit">Film: Eslam Mohammed Abdelmaksoud / Pexels</p>
                    </div>
                  </aside>
                )}
              </div>
            );
          })}
        </section>

        {/* ——— Seasons table ——— */}
        <section id="seasons" className="seasons" aria-labelledby="seasons-title">
          <div className="section-head">
            <p className="mono-label">Two monsoons</p>
            <h2 id="seasons-title" className="section-title">The year at a glance</h2>
            <p className="section-intro">
              The south-west monsoon (May–September) soaks the west coast, the south and the western hills. The
              north-east monsoon (roughly November–February) does the same to the east and north. October and
              November bring storms almost everywhere.
            </p>
          </div>
          <div className="table-scroll" tabIndex={0} role="region" aria-label="Season table, scrolls sideways on small screens">
            <table className="season-table">
              <thead>
                <tr>
                  <th scope="col" className="st-place">Place</th>
                  {months.map((m) => (
                    <th key={m} scope="col">{m}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {places.map((p) => (
                  <tr key={p.id}>
                    <th scope="row" className="st-place">
                      <a href={`#${p.id}`}>{p.name}</a>
                    </th>
                    {p.months.map((r, i) => (
                      <td key={i} className={`st st-${r}`}>
                        <span className="sr-only">{ratingWord[r]}</span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="season-legend">
            <span><i className="key key-2" aria-hidden="true" /> good</span>
            <span><i className="key key-1" aria-hidden="true" /> mixed: showers or crowds</span>
            <span><i className="key key-0" aria-hidden="true" /> wet, rough seas or closed</span>
          </p>
        </section>

        {/* ——— Routes ——— */}
        <section id="routes" className="routes" aria-labelledby="routes-title">
          <div className="section-head">
            <p className="mono-label">Three itineraries</p>
            <h2 id="routes-title" className="section-title">Routes that work</h2>
            <p className="section-intro">
              Drive times assume a car and driver, the usual way to cover the loop. Allow extra time for tea stops and
              for roads through towns.
            </p>
          </div>
          <div className="route-list">
            {routes.map((r) => (
              <article key={r.id} className="route" aria-labelledby={`route-${r.id}`}>
                <header>
                  <p className="route-length">{r.length}</p>
                  <h3 id={`route-${r.id}`} className="route-title">{r.title}</h3>
                  <p className="route-when mono">Best {r.when}</p>
                  <p className="route-summary">{r.summary}</p>
                </header>
                <ol className="route-stops">
                  {r.stops.map((s) => (
                    <li key={s.day}>
                      <span className="rs-day mono">Day {s.day}</span>
                      <span className="rs-place">{s.place}</span>
                      {s.leg && <span className="rs-leg mono">{s.leg}</span>}
                      <span className="rs-note">{s.note}</span>
                    </li>
                  ))}
                </ol>
              </article>
            ))}
          </div>
        </section>

        {/* ——— Practical ——— */}
        <section id="practical" className="practical" aria-labelledby="practical-title">
          <div className="section-head">
            <p className="mono-label">Before you go</p>
            <h2 id="practical-title" className="section-title">The practical bits</h2>
          </div>
          <div className="practical-grid">
            <div className="ledger">
              <h3 className="small-head">Journey times</h3>
              <table>
                <caption className="sr-only">Typical journey times between places</caption>
                <thead>
                  <tr><th scope="col">From</th><th scope="col">To</th><th scope="col">Time</th><th scope="col">By</th></tr>
                </thead>
                <tbody>
                  {ledger.map((l) => (
                    <tr key={l.from + l.to}>
                      <td>{l.from}</td>
                      <td>{l.to}</td>
                      <td className="mono">{l.time}</td>
                      <td>{l.how}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <dl className="advice">
              <div>
                <dt>Entry</dt>
                <dd>Most passports need an ETA. Apply on the official eta.gov.lk site before you fly and ignore the look-alike agencies that add a fee.</dd>
              </div>
              <div>
                <dt>Money</dt>
                <dd>Sri Lankan rupees. There are ATMs in every town, but carry cash for tuk-tuks, temple tickets and small guesthouses.</dd>
              </div>
              <div>
                <dt>Getting around</dt>
                <dd>Most visitors hire a car and driver. Agree the daily rate, the route and who pays for the driver&rsquo;s room in writing. In Colombo, Kandy and Galle, book tuk-tuks with PickMe or Uber; elsewhere, agree the fare before you get in.</dd>
              </div>
              <div>
                <dt>Temples</dt>
                <dd>Cover shoulders and knees, take off shoes and hats, and never pose for a photo with your back to a Buddha statue. Visible Buddha tattoos have got visitors refused entry to the country.</dd>
              </div>
              <div>
                <dt>Poya days</dt>
                <dd>Every full moon is a public holiday. Alcohol isn&rsquo;t sold, and temples and Adam&rsquo;s Peak are at their busiest.</dd>
              </div>
              <div>
                <dt>Phone &amp; power</dt>
                <dd>Buy a local SIM in the arrivals hall; you need your passport. Sockets are type D and G at 230 V.</dd>
              </div>
            </dl>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-top">
          <p className="footer-mark">
            Ceylon <span>Odyssey</span>
          </p>
          <p className="footer-note">
            An independent field guide. Times and seasons are typical, not guaranteed: check opening hours, park
            closures and train times locally before you travel.
          </p>
        </div>
        <div className="credits">
          <h2 className="small-head">Photographs</h2>
          <ul>
            {places.flatMap((p) =>
              p.photos.map((ph) => (
                <li key={ph.src}>
                  <span>{ph.caption.replace(/\.$/, "")}</span> · {ph.credit}, {ph.source}
                </li>
              )),
            )}
          </ul>
          <h2 className="small-head">Film</h2>
          <ul>
            {credits.videos.map((v) => (
              <li key={v.what}>
                <span>{v.what}</span> · {v.who}, {v.source}
              </li>
            ))}
          </ul>
        </div>
        <p className="made-by">
          Designed and built by{" "}
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
            CodeMithuru
          </a>{" "}
          · <a href="mailto:codemithuru.info@gmail.com">codemithuru.info@gmail.com</a>
        </p>
      </footer>
    </>
  );
}
