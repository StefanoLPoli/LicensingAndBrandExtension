import { useEffect, useMemo, useState } from "react";
import currentExhibitionImage from "@/imports/cardes-2.jpg";
import carDesignImage from "@/imports/cardes.jpg";
import cinemaImage from "@/imports/cinema.jpg";
import collectorsTalkImage from "@/imports/talks.jpg";
import cultureImage from "@/imports/culture-1.jpg";
import designLabImage from "@/imports/designlab-1.jpg";
import drivingImage from "@/imports/driving.jpg";
import experienceImage from "@/imports/experience.jpg";
import factoryImage from "@/imports/factory.jpg";
import garageImage from "@/imports/garage.jpg";
import guidedTourImage from "@/imports/visitaguidata.jpg";
import membershipHeroImage from "@/imports/membership-countach.png";
import miniatureEventImage from "@/imports/miniature.jpg";
import motorbikeImage from "@/imports/motociclette.jpg";
import meetImage from "@/imports/raduno.jpg";
import openCallImage from "@/imports/open_call.jpg";
import pitLaneImage from "@/imports/pitlane.jpg";
import privateCollectionImage from "@/imports/privatecoll.jpg";
import safeDrivingImage from "@/imports/safedriving-1.jpg";
import simRacingImage from "@/imports/simracing.jpg";
import talksImage from "@/imports/talks-1.jpg";

type Page = "home" | "calendar" | "experiences" | "exhibition" | "crew" | "membership";
type Level = 1 | 2 | 3;

const navItems: { id: Page; label: string }[] = [
  { id: "calendar", label: "Calendar" },
  { id: "experiences", label: "Experiences" },
  { id: "exhibition", label: "Exhibition Space" },
  { id: "crew", label: "The Crew" },
  { id: "membership", label: "Membership" },
];

const levelInfo = {
  1: { name: "COMMON", type: "Common", claim: "BE PART OF IT.", color: "yellow" },
  2: { name: "SPECIAL", type: "Special", claim: "GET CLOSER.", color: "red" },
  3: { name: "EXCLUSIVE", type: "Exclusive", claim: "GO BEYOND.", color: "gold" },
};

const events: { title: string; level: Level; category: string; image: string; pos?: string }[] = [
  {
    title: "Gen C Opening Party",
    level: 1,
    category: "Community",
    image: "/assets/countach-museum.png",
  },
  {
    title: "Sim Racing Day",
    level: 1,
    category: "Motorsport",
    image: simRacingImage,
  },
  { title: "Exhibition Space", level: 1, category: "Culture", image: carDesignImage },
  { title: "Miniature Club", level: 1, category: "Culture", image: miniatureEventImage },
  { title: "Gen C Open Call", level: 1, category: "Design", image: openCallImage },
  {
    title: "Gen C Day/Night Meet",
    level: 1,
    category: "Community",
    image: meetImage,
  },
  { title: "Design Lab", level: 2, category: "Design", image: designLabImage },
  { title: "Garage Session", level: 2, category: "Experiences", image: garageImage },
  {
    title: "Collectors Talk",
    level: 2,
    category: "Culture",
    image: collectorsTalkImage,
  },
  { title: "Gen C Cinema", level: 2, category: "Culture", image: cinemaImage },
  {
    title: "Guided Tours",
    level: 2,
    category: "Culture",
    image: guidedTourImage,
  },
  {
    title: "Guida Sicura",
    level: 2,
    category: "Motorsport",
    image: safeDrivingImage,
  },
  {
    title: "Factory Experience",
    level: 3,
    category: "Experiences",
    image: factoryImage,
  },
  {
    title: "Pit Lane Experience",
    level: 3,
    category: "Motorsport",
    image: pitLaneImage,
  },
  {
    title: "Private Collection Tour",
    level: 3,
    category: "Experiences",
    image: privateCollectionImage,
  },
  {
    title: "Driving & Hot Lap Experience",
    level: 3,
    category: "Motorsport",
    image: drivingImage,
  },
];

const exhibitions = [
  {
    year: "2026",
    title: "LAMBORGHINI: THE ICON",
    status: "ORA",
    image: "/assets/countach-museum.png",
  },
  {
    year: "2026",
    title: "RACING THROUGH TIME",
    status: "PROSSIMAMENTE",
    image: "/assets/moodboard.png",
  },
  {
    year: "2025",
    title: "FROM SKETCH TO SUPERCAR",
    status: "ARCHIVIO",
    image: "/assets/miniature.png",
  },
  {
    year: "2025",
    title: "MONZA: TEMPLE OF SPEED",
    status: "ARCHIVIO",
    image: "/assets/social-board.png",
  },
  {
    year: "2024",
    title: "THE ART OF AUTOMOTIVE",
    status: "ARCHIVIO",
    image: "/assets/sala-gen-c.png",
  },
  {
    year: "2024",
    title: "BEHIND THE LENS",
    status: "ARCHIVIO",
    image: "/assets/countach-modern.png",
  },
];

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h13M13 6l6 6-6 6" />
    </svg>
  );
}

function Logo({ onClick }: { onClick: () => void }) {
  return (
    <button className="logo" onClick={onClick} aria-label="GEN C home">
      GEN C
    </button>
  );
}

function Button({
  children,
  variant = "primary",
  onClick,
}: {
  children: React.ReactNode;
  variant?: "primary" | "outline";
  onClick?: () => void;
}) {
  return (
    <button className={`btn ${variant}`} onClick={onClick}>
      <span>{children}</span>
      <Arrow />
    </button>
  );
}

function Header({ page, go }: { page: Page; go: (p: Page) => void }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <Logo onClick={() => go("home")} />
      <nav className={open ? "open" : ""}>
        {navItems.map((item) => (
          <button
            key={item.id}
            className={page === item.id ? "active" : ""}
            onClick={() => {
              go(item.id);
              setOpen(false);
            }}
          >
            {item.label}
          </button>
        ))}
        <button className="mobile-join" onClick={() => go("membership")}>
          Join the crew
        </button>
      </nav>
      <button className="header-cta" onClick={() => go("membership")}>
        Join <Arrow />
      </button>
      <button
        className={`menu ${open ? "active" : ""}`}
        onClick={() => setOpen(!open)}
        aria-label="Menu"
      >
        <i />
        <i />
      </button>
    </header>
  );
}

function LevelTag({ level, backgroundColor }: { level: Level; backgroundColor?: string }) {
  return (
    <div className={`level-tag l${level}`}>
      <span style={backgroundColor ? { backgroundColor } : undefined}>0{level}</span>{" "}
      {levelInfo[level].name}
    </div>
  );
}

function Footer({ go }: { go: (p: Page) => void }) {
  return (
    <footer>
      <div className="footer-top">
        <div>
          <div className="logo-static">
            GEN <span>C</span>
          </div>
          <p>
            A digital experience by ACM Milano.
            <br />
            La nuova cultura automobilistica.
          </p>
        </div>
        <div className="footer-nav">
          {navItems.map((i) => (
            <button onClick={() => go(i.id)} key={i.id}>
              {i.label}
            </button>
          ))}
        </div>
        <div className="footer-social">
          <span>FOLLOW THE CULTURE</span>
          <a href="#instagram">Instagram ↗</a>
          <a href="#youtube">YouTube ↗</a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 GEN C / ACM MILANO</span>
        <span>PRIVACY · COOKIE · CREDITS</span>
      </div>
    </footer>
  );
}

function Home({ go }: { go: (p: Page) => void }) {
  const [scroll, setScroll] = useState(0);
  useEffect(() => {
    const update = () => setScroll(Math.min(window.scrollY / (window.innerHeight * 0.9), 1));
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <>
      <section className="hero" style={{ height: "920px" }}>
        <div className="hero-glow" />
        <div
          className="hero-copy pb-[46px] pt-[0px] gap-[0px] gap-x-[0px] gap-y-[0px]"
          style={{ height: "920px" }}
        >
          <div
            className="eyebrow"
            style={{
              marginTop: "26px",
              marginRight: "0px",
              marginBottom: "26px",
              marginLeft: "0px",
            }}
          >
            ACI CLUB MILANO / GENERAZIONE COUNTACH
          </div>
          <h1>
            GENERAZIONE <span className="fg-inline-italic">COUNTACH</span>
          </h1>
          <div className="hero-bottom">
            <p className="pr-[36px] pt-[0px] pb-[0px] pl-[20px]">
              Una nuova generazione. Una nuova cultura automobilistica. Un unico luogo in cui
              viverla.
            </p>
            <div className="button-row">
              <Button onClick={() => go("experiences")}>SCOPRI Gen C</Button>
              <Button variant="outline" onClick={() => go("membership")}>
                Become a member
              </Button>
            </div>
          </div>
        </div>
        <div
          className="hero-image"
          style={{
            top: "-199px",
            right: "0px",
            bottom: "0px",
            left: "0px",
            transform: `translate3d(0, ${34 - scroll * 78}vh, 0) scale(${1.12 - scroll * 0.12})`,
            opacity: 1 - scroll * 0.32,
          }}
        />
        <div className="scroll-indicator" style={{ height: "920px" }}>
          <span>SCROLL TO ENTER</span>
          <i />
        </div>
      </section>

      <section className="manifesto">
        <div style={{ background: "none" }} className="section-index">
          01 / THIS IS GEN C
        </div>
        <h2>
          NON UN CLUB
          <br />
          COME GLI ALTRI.
        </h2>
        <p className="lead">
          GEN C è il punto d'incontro tra auto, design e nuove generazioni. Uno spazio fisico. Una
          piattaforma culturale. Una community in movimento.
        </p>
      </section>

      <section className="editorial-blocks">
        {[
          ["01", "THE CULTURE", "Motori, auto, moto, gare, velocità", cultureImage],
          [
            "02",
            "THE EXPERIENCE",
            "Eventi, track experience e attività esclusive.",
            experienceImage,
          ],
          [
            "03",
            "THE COMMUNITY",
            "Persone che condividono la stessa passione.",
            "/assets/countach-museum.png",
          ],
        ].map((item, i) => (
          <article className={`editorial-item e${i + 1}`} key={item[1]}>
            <div className="editorial-image">
              <img src={item[3]} alt="" />
            </div>
            <div className="editorial-copy">
              <span>{item[0]}</span>
              <h3>{item[1]}</h3>
              <p>{item[2]}</p>
            </div>
          </article>
        ))}
      </section>

      <section className="home-events">
        <div className="section-heading">
          <div>
            <span className="section-index">02 / NEXT UP</span>
            <h2>
              WHAT'S
              <br />
              <em>NEXT?</em>
            </h2>
          </div>
          <Button variant="outline" onClick={() => go("calendar")}>
            Explore the calendar
          </Button>
        </div>
        <div className="event-strip">
          {events.slice(0, 4).map((event, i) => (
            <EventPreview index={i} key={event.title} />
          ))}
        </div>
      </section>

      <section className="exhibition-feature">
        <img src={carDesignImage} alt="Countach: The Icon exhibition" />
        <div className="exhibition-overlay">
          <span className="section-index">CURRENT EXHIBITION / ACI CLUB MILANO / SALA GEN C</span>
          <h2>
            <em>CAR DESIGN:</em>
            <br />
            SPEED IS A STYLE
          </h2>
          <p>Una mostra sulla forma che ha cambiato per sempre l'immaginario dell'automobile.</p>
          <Button onClick={() => go("exhibition")}>Enter the exhibition</Button>
        </div>
      </section>

      <MembershipPreview go={go} />
      <section className="final-claim">
        <span>GEN C / MILANO</span>
        <h2>
          YOUR PASSION
          <br />
          HAS A <em>NEW HOME.</em>
        </h2>
        <Button onClick={() => go("membership")}>Join the crew</Button>
      </section>
    </>
  );
}

function EventPreview({ index }: { index: number }) {
  const previewTitles = [
    "Collectors Talk #01",
    "Driving & Hot Lap Experience",
    "Gen C Motorbike Summer Meet",
    "Sim Racing Day #06",
  ];
  const previewImages = [talksImage, drivingImage, motorbikeImage, simRacingImage];
  const previewLevels: Level[] = [2, 3, 1, 1];
  const previewDates = ["DATA 04/07/2027", "DATA 11/09/2027", "DATA 19/06/2027", "DATA 11/06/2027"];
  const previewLocations = ["MILANO / IT", "MILANO / IT", "MONZA / IT", "MILANO / IT"];
  const levelColors = ["var(--red)", "var(--gold)"];
  const previewLevel = previewLevels[index];

  return (
    <article className="event-preview">
      <img
        src={previewImages[index]}
        alt={previewTitles[index]}
        style={index === 0 ? { width: "398px", height: "570px" } : undefined}
      />
      <div className="shade" />
      <div className="event-preview-copy">
        <LevelTag level={previewLevel} backgroundColor={levelColors[index]} />
        <h3>{previewTitles[index]}</h3>
        <div className="event-meta">
          <span>{previewDates[index]}</span>
          <span>{previewLocations[index]}</span>
        </div>
      </div>
    </article>
  );
}

function MembershipPreview({ go }: { go: (p: Page) => void }) {
  return (
    <section className="membership-preview">
      <div className="section-heading">
        <div>
          <span className="section-index">03 / MEMBERSHIP</span>
          <h2>
            THREE LEVELS.
            <br />
            <em>ONE COMMUNITY.</em>
          </h2>
        </div>
        <p>Trova il tuo livello. Sblocca il tuo modo di vivere la cultura automotive.</p>
      </div>
      <div className="level-grid">
        {([1, 2, 3] as Level[]).map((l) => (
          <button
            style={{ backgroundColor: "var(--ink)" }}
            className={`level-panel l${l}`}
            key={l}
            onClick={() => go("membership")}
          >
            <span className="big-number">0{l}</span>
            <div>
              <span>LEVEL 0{l}</span>
              <h3>{levelInfo[l].name}</h3>
              <p>{levelInfo[l].claim}</p>
            </div>
            <Arrow />
          </button>
        ))}
      </div>
    </section>
  );
}

function PageHero({
  index,
  kicker,
  title,
  intro,
  image,
}: {
  index: string;
  kicker: string;
  title: React.ReactNode;
  intro: string;
  image?: string;
}) {
  return (
    <section className={`page-hero ${image ? "with-image" : ""}`}>
      {image && <img src={image} alt="" />}
      <div className="page-hero-content">
        <span className="section-index">
          {index} / {kicker}
        </span>
        <h1>{title}</h1>
        <p>{intro}</p>
      </div>
      <div className="hero-rule" />
    </section>
  );
}

function CalendarPage() {
  const [level, setLevel] = useState(0);
  const [category, setCategory] = useState("All");
  const [view, setView] = useState<"grid" | "list">("grid");
  const filtered = useMemo(
    () =>
      events.filter(
        (e) => (!level || e.level === level) && (category === "All" || e.category === category),
      ),
    [level, category],
  );
  return (
    <>
      <PageHero
        index="01"
        kicker="CALENDAR"
        title={
          <>
            WHAT'S <em>NEXT?</em>
          </>
        }
        intro="Discover the next Gen C experiences."
        image="/assets/moodboard.png"
      />
      <section className="calendar-controls">
        <div className="filter-block">
          <span>ACCESSO</span>
          <div className="filters">
            {["All events", "Level 01 — Common", "Level 02 — Special", "Level 03 — Exclusive"].map(
              (x, i) => (
                <button className={level === i ? "active" : ""} onClick={() => setLevel(i)} key={x}>
                  {x}
                </button>
              ),
            )}
          </div>
        </div>
        <div className="filter-block">
          <span>CATEGORIA</span>
          <div className="filters">
            {["All", "Motorsport", "Design", "Culture", "Community", "Experiences"].map((x) => (
              <button
                className={category === x ? "active" : ""}
                onClick={() => setCategory(x)}
                key={x}
              >
                {x}
              </button>
            ))}
          </div>
        </div>
        <div className="view-switch">
          <button className={view === "grid" ? "active" : ""} onClick={() => setView("grid")}>
            GRID
          </button>
          <button className={view === "list" ? "active" : ""} onClick={() => setView("list")}>
            LIST
          </button>
        </div>
      </section>
      <section className={`calendar-results ${view}`}>
        <div className="result-count">{String(filtered.length).padStart(2, "0")} EXPERIENCES</div>
        <div className="event-grid">
          {filtered.map((event, i) => (
            <EventCard event={event} index={i} key={event.title} list={view === "list"} />
          ))}
        </div>
      </section>
    </>
  );
}

function EventCard({
  event,
  index,
  list,
}: {
  event: (typeof events)[number];
  index: number;
  list: boolean;
}) {
  const [flipped, setFlipped] = useState(false);
  return (
    <article
      className={`flip-card ${flipped ? "flipped" : ""} ${list ? "list-card" : ""}`}
      onClick={() => setFlipped(!flipped)}
    >
      <div className="flip-inner">
        <div className="card-face front">
          <img src={event.image} alt="" />
          <div className="shade" />
          <div className="card-top">
            <span>{event.category}</span>
            <span>0{index + 1}</span>
          </div>
          <div className="card-bottom">
            <LevelTag level={event.level} />
            <h3>{event.title}</h3>
            <div className="card-data">
              <span>
                DATA
                <br />
                <b>DA DEFINIRE</b>
              </span>
              <span>
                LOCATION
                <br />
                <b>MILANO / IT</b>
              </span>
            </div>
          </div>
        </div>
        <div className={`card-face back l${event.level}`}>
          <div>
            <LevelTag level={event.level} />
            <span className="card-category">{event.category}</span>
          </div>
          <h3>{event.title}</h3>
          <p>
            {event.title === "Gen C Day/Night Meet"
              ? "Un incontro statico, elegante e informale tra auto, moto, aperitivo e nuove connessioni."
              : event.title === "Driving & Hot Lap Experience"
                ? "Scendi in pista alla guida, poi vivi un hot lap da passeggero con un pilota professionista."
                : "Un'esperienza GEN C pensata per connettere cultura, competenza e passione automobilistica."}
          </p>
          <dl>
            <div>
              <dt>DATA</dt>
              <dd>Da definire</dd>
            </div>
            <div>
              <dt>LOCATION</dt>
              <dd>Milano / IT</dd>
            </div>
            <div>
              <dt>POSTI</dt>
              <dd>Demo — / —</dd>
            </div>
          </dl>
          <button>
            DISCOVER EVENT <Arrow />
          </button>
        </div>
      </div>
    </article>
  );
}

function ExperiencesPage() {
  const descriptions = {
    1: "Il punto d'ingresso nella community. Attività ricorrenti, cultura e accesso alla Sala Generazione Countach.",
    2: "Workshop, professionisti, luoghi speciali e accesso prioritario. Un passo più vicino al cuore dell'automotive.",
    3: "Esperienze rare, posti limitati e opportunità che non trovi altrove. Per chi vuole andare oltre.",
  };
  return (
    <>
      <PageHero
        index="02"
        kicker="EXPERIENCES"
        title={
          <>
            CHOOSE HOW
            <br />
            FAR TO <em>GO.</em>
          </>
        }
        intro="Tre modi di vivere GEN C. Una sola passione."
      />
      <section className="experience-levels">
        {([1, 2, 3] as Level[]).map((level, i) => (
          <article className={`experience-level l${level}`} key={level}>
            <div className="experience-image">
              <img
                src={
                  [
                    "/assets/miniature.png",
                    "/assets/sala-gen-c.png",
                    "/assets/countach-modern.png",
                  ][i]
                }
                alt=""
              />
              <span>0{level}</span>
            </div>
            <div className="experience-copy">
              <LevelTag level={level} />
              <h2>{levelInfo[level].claim}</h2>
              <p>{descriptions[level]}</p>
              <ul>
                {(level === 1
                  ? ["Sala Gen C", "Community events", "Exhibition access"]
                  : level === 2
                    ? ["Design Lab", "Garage Session", "Factory Experience"]
                    : ["Pit Lane", "Private Collections", "Driving & Hot Lap"]
                ).map((x) => (
                  <li key={x}>
                    {x}
                    <Arrow />
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}

function ExhibitionPage() {
  const [year, setYear] = useState("All");
  const shown = year === "All" ? exhibitions : exhibitions.filter((e) => e.year === year);
  return (
    <>
      <PageHero
        index="03"
        kicker="SALA GENERAZIONE COUNTACH"
        title={
          <>
            MORE THAN CARS.
            <br />
            <em>A CULTURE.</em>
          </>
        }
        intro="Automotive design, engineering, photography and stories — curated in Milan."
        image="/assets/sala-gen-c.png"
      />
      <section className="current-show">
        <div className="current-show-image">
          <img src={currentExhibitionImage} alt="Car Design: Speed is a Style exhibition" />
          <span>CURRENT / 2026</span>
        </div>
        <div>
          <span className="section-index">CURRENT EXHIBITION</span>
          <h2>
            Car Design:
            <br />
            Speed is a Style
          </h2>
          <p style={{ paddingRight: "17px" }} />
          <div className="show-info">
            <span>
              DATE
              <br />
              <b>01/06 — 31/06/2027</b>
            </span>
            <span>
              LOCATION
              <br />
              <b>SALA GEN C / ACI MILANO</b>
            </span>
          </div>
          <Button>DETTAGLI ESIBIZIONE</Button>
        </div>
      </section>
      <section className="guided">
        <span>GUIDED TOURS / LEVEL 02</span>
        <h3>
          VEDERE È SOLO
          <br />
          L'INIZIO.
        </h3>
        <p>Visite guidate con curatori, designer e protagonisti della cultura automotive.</p>
        <Button variant="outline">Discover guided tours</Button>
      </section>
      <section className="archive">
        <div className="archive-head">
          <div>
            <span className="section-index">EXHIBITION ARCHIVE</span>
            <h2>
              THE <em>ARCHIVE.</em>
            </h2>
          </div>
          <div className="year-filter">
            {["All", "2026", "2025", "2024"].map((x) => (
              <button className={year === x ? "active" : ""} onClick={() => setYear(x)} key={x}>
                {x.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
        <div className="archive-list">
          {shown.map((show, i) => (
            <article key={show.title}>
              <span className="archive-number">{String(i + 1).padStart(2, "0")}</span>
              <div className="archive-thumb">
                <img src={show.image} alt="" />
              </div>
              <span>{show.year}</span>
              <h3>{show.title}</h3>
              <span className="archive-status">{show.status}</span>
              <Arrow />
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

function CrewPage() {
  return (
    <>
      <PageHero
        index="04"
        kicker="THE CREW"
        title={
          <>
            NOT JUST PEOPLE
            <br />
            WHO LOVE CARS.
            <br />
            <em>PEOPLE WHO LIVE THEM.</em>
          </>
        }
        intro="Volti, idee e storie dalla nuova cultura automotive."
        image="/assets/countach-museum.png"
      />
      <section className="crew-intro">
        <span>GEN C / COMMUNITY</span>
        <p>
          Non serve possedere una supercar.
          <br />
          Serve avere qualcosa da dire.
        </p>
      </section>
      <section className="crew-grid">
        <article className="crew-card featured">
          <img src="/assets/countach-museum.png" alt="" />
          <div>
            <span>EVENT RECAP / 01</span>
            <h2>
              OPENING
              <br />
              NIGHT
            </h2>
            <p>La prima notte della nuova generazione automotive.</p>
          </div>
        </article>
        <article className="crew-card">
          <img src="/assets/miniature.png" alt="" />
          <div>
            <span>MEMBER PROJECT</span>
            <h3>
              SMALL SCALE,
              <br />
              BIG PASSION
            </h3>
          </div>
        </article>
        <article className="crew-card red">
          <div>
            <span>OPEN CALL / WINNER 01</span>
            <h3>
              FORM FOLLOWS
              <br />
              SPEED.
            </h3>
            <p>
              Il progetto di Giulia racconta il movimento attraverso una serie di poster
              tipografici.
            </p>
            <Arrow />
          </div>
        </article>
        <article className="crew-card">
          <img src="/assets/social-board.png" alt="" />
          <div>
            <span>DESIGN LAB / RECAP</span>
            <h3>
              THE GARAGE
              <br />
              AS A STUDIO
            </h3>
          </div>
        </article>
      </section>
      <section className="bring-friend">
        <div>
          <span>PORTA UN AMICO</span>
          <h2>
            PASSION IS
            <br />
            BETTER <em>SHARED.</em>
          </h2>
        </div>
        <div>
          <p>Invita una persona della tua crew a vivere un evento Common con te.</p>
          <Button>How it works</Button>
        </div>
      </section>
    </>
  );
}

function MembershipPage() {
  const [selected, setSelected] = useState<Level>(2);
  const [step, setStep] = useState(1);
  const membershipTiers: Record<
    Level,
    { image: string; title: string; description: string; highlights: string[] }
  > = {
    1: {
      image: meetImage,
      title: "YOUR WAY IN",
      description: "La porta d'ingresso alla community, agli incontri e alla Sala Gen C.",
      highlights: ["Sala Gen C", "Common events", "Community access"],
    },
    2: {
      image: drivingImage,
      title: "CLOSER TO THE ACTION",
      description: "Più accesso, più priorità e occasioni per vivere la cultura automotive.",
      highlights: ["Special events", "Priority booking", "Exclusive gadgets"],
    },
    3: {
      image: membershipHeroImage,
      title: "BEYOND THE ROPE",
      description: "Il livello più raro: esperienze private, opportunità limitate e racing suit.",
      highlights: ["Exclusive experiences", "Limited opportunities", "Gen C racing suit"],
    },
  };
  const benefits = [
    "Sala Gen C",
    "Common events",
    "Gen C community",
    "Special events",
    "Priority booking",
    "Exclusive gadgets",
    "Exclusive experiences",
    "Limited opportunities",
    "Gen C racing suit",
  ];
  const access: Record<Level, number> = { 1: 3, 2: 6, 3: 9 };
  return (
    <>
      <section className="membership-hero">
        <img src={membershipHeroImage} alt="Supercar in a dramatic gold-lit gallery" />
        <div className="membership-hero-shade" />
        <div className="membership-hero-copy">
          <span>05 / MEMBERSHIP / ACI CLUB MILANO</span>
          <h1>
            BUILT FOR THE
            <br />
            <em>ONES WHO SHOW UP.</em>
          </h1>
          <div>
            <p>Tre modi di entrare. Una community da vivere, non soltanto da osservare.</p>
            <span>COMMON / SPECIAL / EXCLUSIVE</span>
          </div>
        </div>
      </section>
      {step === 1 && (
        <>
          <section className="membership-intro">
            <span>CHOOSE YOUR LINE</span>
            <h2>
              NOT A STATUS.
              <br />
              <em>A STARTING GRID.</em>
            </h2>
            <p>
              Parti dal livello che ti rappresenta. Potrai evolvere insieme alla community e
              accedere a esperienze sempre più rare.
            </p>
          </section>
          <section className="membership-cards">
            {([1, 2, 3] as Level[]).map((l) => {
              const tier = membershipTiers[l];
              return (
                <button
                  className={`membership-card l${l} ${selected === l ? "selected" : ""}`}
                  onClick={() => setSelected(l)}
                  aria-pressed={selected === l}
                  key={l}
                >
                  <img src={tier.image} alt="" />
                  <div className="membership-card-shade" />
                  <div className="membership-card-top">
                    <span>LEVEL 0{l}</span>
                    <span className="select-mark">
                      {selected === l ? "IN YOUR GARAGE" : "EXPLORE"}
                    </span>
                  </div>
                  <div className="membership-card-content">
                    <span className="huge">0{l}</span>
                    <h2>{levelInfo[l].name}</h2>
                    <h3>{tier.title}</h3>
                    <p>{tier.description}</p>
                    <ul>
                      {tier.highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
                  </div>
                  <span className="membership-card-action">
                    {selected === l ? "SELECTED" : "SELECT LEVEL"} <Arrow />
                  </span>
                </button>
              );
            })}
          </section>
          <section className="membership-promise">
            <span>GEN C MEMBERSHIP</span>
            <p>
              Non devi possedere l'auto giusta.
              <br />
              Devi portare la <em>passione giusta.</em>
            </p>
          </section>
          <section className="comparison">
            <div className="comparison-head">
              <span>BENEFIT COMPARISON</span>
              <h2>
                FIND YOUR
                <br />
                <em>APEX.</em>
              </h2>
              <p>Confronta i livelli. Quello selezionato resta evidenziato mentre scegli.</p>
            </div>
            <div className="comparison-table">
              <div className="comparison-row heading">
                <span>BENEFIT</span>
                {([1, 2, 3] as Level[]).map((l) => (
                  <span className={selected === l ? "active-tier" : ""} key={l}>
                    {levelInfo[l].name}
                  </span>
                ))}
              </div>
              {benefits.map((b, i) => (
                <div className="comparison-row" key={b}>
                  <span>{b}</span>
                  {([1, 2, 3] as Level[]).map((l) => (
                    <span
                      key={l}
                      className={`${i < access[l] ? "yes" : ""} ${
                        selected === l ? "active-tier" : ""
                      }`}
                    >
                      {i < access[l] ? "●" : "—"}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </section>
          <div className="join-bar">
            <div>
              <span>READY TO JOIN THE CREW?</span>
              <b>
                LEVEL 0{selected} — {levelInfo[selected].name}
              </b>
            </div>
            <Button onClick={() => setStep(2)}>Start your membership</Button>
          </div>
        </>
      )}
      {step > 1 && (
        <Registration selected={selected} setSelected={setSelected} step={step} setStep={setStep} />
      )}
    </>
  );
}

function Registration({
  selected,
  setSelected,
  step,
  setStep,
}: {
  selected: Level;
  setSelected: (l: Level) => void;
  step: number;
  setStep: (n: number) => void;
}) {
  return (
    <section className="registration">
      <div className="steps">
        {[1, 2, 3, 4].map((n) => (
          <div className={step >= n ? "active" : ""} key={n}>
            <span>0{n}</span>
            <p>{["Membership", "I tuoi dati", "Review", "Welcome"][n - 1]}</p>
          </div>
        ))}
      </div>
      {step === 2 && (
        <div className="registration-panel">
          <span className="section-index">STEP 02 / PERSONAL INFORMATION</span>
          <h2>
            TELL US
            <br />
            WHO YOU ARE.
          </h2>
          <div className="form-grid">
            <label>
              NOME
              <input placeholder="Il tuo nome" />
            </label>
            <label>
              COGNOME
              <input placeholder="Il tuo cognome" />
            </label>
            <label>
              EMAIL
              <input type="email" placeholder="name@email.it" />
            </label>
            <label>
              ANNO DI NASCITA
              <input placeholder="GG / MM / AAAA" />
            </label>
            <label className="full">
              LA TUA PASSIONE
              <textarea placeholder="Raccontaci cosa ti porta qui..." />
            </label>
          </div>
          <div className="form-actions">
            <Button variant="outline" onClick={() => setStep(1)}>
              Back
            </Button>
            <Button onClick={() => setStep(3)}>Review details</Button>
          </div>
        </div>
      )}
      {step === 3 && (
        <div className="registration-panel review">
          <span className="section-index">STEP 03 / REVIEW</span>
          <h2>
            ALMOST
            <br />
            <em>THERE.</em>
          </h2>
          <div className={`review-card l${selected}`}>
            <span>YOUR MEMBERSHIP</span>
            <h3>
              LEVEL 0{selected}
              <br />
              {levelInfo[selected].name}
            </h3>
            <button
              onClick={() => {
                setSelected(selected === 3 ? 1 : ((selected + 1) as Level));
              }}
            >
              CHANGE LEVEL
            </button>
          </div>
          <p>
            Questo è un prototipo visivo. Nessun pagamento verrà richiesto e nessun dato verrà
            inviato.
          </p>
          <div className="form-actions">
            <Button variant="outline" onClick={() => setStep(2)}>
              Back
            </Button>
            <Button onClick={() => setStep(4)}>Confirm membership</Button>
          </div>
        </div>
      )}
      {step === 4 && (
        <div className="registration-panel confirmation">
          <div className="confirm-mark">C</div>
          <span className="section-index">WELCOME TO GEN C</span>
          <h2>
            YOU'RE PART
            <br />
            OF THE <em>CREW.</em>
          </h2>
          <p>
            La tua passione ha una nuova casa.
            <br />
            Concept confirmation — no data has been submitted.
          </p>
          <Button onClick={() => setStep(1)}>Back to membership</Button>
        </div>
      )}
    </section>
  );
}

export default function App() {
  const initial = (window.location.hash.replace("#/", "") || "home") as Page;
  const [page, setPage] = useState<Page>(
    navItems.some((x) => x.id === initial) || initial === "home" ? initial : "home",
  );
  const go = (next: Page) => {
    setPage(next);
    window.location.hash = `/${next}`;
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  useEffect(() => {
    const handler = () => {
      const next = (window.location.hash.replace("#/", "") || "home") as Page;
      if (next !== page) {
        setPage(next);
        window.scrollTo(0, 0);
      }
    };
    window.addEventListener("hashchange", handler);
    return () => window.removeEventListener("hashchange", handler);
  }, [page]);
  return (
    <div className="app">
      <Header page={page} go={go} />
      <main className="page" key={page}>
        {page === "home" && <Home go={go} />}
        {page === "calendar" && <CalendarPage />}
        {page === "experiences" && <ExperiencesPage />}
        {page === "exhibition" && <ExhibitionPage />}
        {page === "crew" && <CrewPage />}
        {page === "membership" && <MembershipPage />}
      </main>
      <Footer go={go} />
    </div>
  );
}
