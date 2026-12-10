import { useEffect, useMemo, useState } from "react";
import currentExhibitionImage from "@/imports/cardes-2.jpg";
import carDesignImage from "@/imports/cardes.jpg";
import cinemaImage from "@/imports/cinema.jpg";
import collectorsTalkImage from "@/imports/talks.jpg";
import contestDesignImage from "@/imports/contest-design.png";
import contestPhotographyImage from "@/imports/contest-photography.png";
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
import shopAccessoriesImage from "@/imports/shop-accessories.png";
import shopApparelImage from "@/imports/shop-apparel.png";
import shopCollectibleImage from "@/imports/shop-collectible.png";
import simRacingImage from "@/imports/simracing.jpg";
import talksImage from "@/imports/talks-1.jpg";

type Page =
  | "home"
  | "calendar"
  | "experiences"
  | "exhibition"
  | "contest"
  | "shop"
  | "membership";
type Level = 1 | 2 | 3;
type ShopCategory = "Apparel" | "Accessories" | "Collectibles" | "Lifestyle" | "Limited Editions";
type ContestCategory =
  | "Photography"
  | "Design"
  | "Graphic Design"
  | "Video"
  | "Fashion"
  | "Creative Art";

type Contest = {
  id: string;
  title: string;
  category: ContestCategory;
  status: "OPEN" | "COMING SOON" | "CLOSED";
  description: string;
  image: string;
};

type Product = {
  id: string;
  name: string;
  category: ShopCategory;
  collection: "LP400" | "Quattrovalvole" | "Anniversary";
  price: number;
  image: string;
  alternateImage: string;
  description: string;
  sizes?: string[];
};

const navItems: { id: Page; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "calendar", label: "Calendar" },
  { id: "experiences", label: "Experiences" },
  { id: "exhibition", label: "Exhibition Space" },
  { id: "contest", label: "Contest" },
  { id: "shop", label: "Shop" },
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

const contests: Contest[] = [
  {
    id: "gen-c-open-call",
    title: "GEN C OPEN CALL",
    category: "Photography",
    status: "OPEN",
    description:
      "Racconta l'energia della cultura automotive attraverso un'immagine capace di fermare il movimento.",
    image: contestPhotographyImage,
  },
  {
    id: "next-gen-design",
    title: "NEXT GEN DESIGN",
    category: "Design",
    status: "OPEN",
    description:
      "Immagina nuove forme, interazioni e rituali per la prossima generazione automotive.",
    image: contestDesignImage,
  },
  {
    id: "redline-poster",
    title: "REDLINE POSTER",
    category: "Graphic Design",
    status: "COMING SOON",
    description:
      "Trasforma velocità, suono e tensione meccanica in un manifesto grafico radicale.",
    image: cultureImage,
  },
  {
    id: "60-seconds-of-speed",
    title: "60 SECONDS OF SPEED",
    category: "Video",
    status: "COMING SOON",
    description:
      "Un minuto per costruire un racconto di ritmo, strada e cultura del movimento.",
    image: drivingImage,
  },
  {
    id: "drive-your-style",
    title: "DRIVE YOUR STYLE",
    category: "Fashion",
    status: "OPEN",
    description:
      "Un editoriale fotografico dove abbigliamento, identità e automobile condividono la scena.",
    image: shopApparelImage,
  },
  {
    id: "miniature-worlds",
    title: "MINIATURE WORLDS",
    category: "Creative Art",
    status: "CLOSED",
    description:
      "Costruisci un universo automotive in scala attraverso set, oggetti e narrazione visiva.",
    image: miniatureEventImage,
  },
];

const shopProducts: Product[] = [
  {
    id: "apex-hoodie",
    name: "Apex Heavyweight Hoodie",
    category: "Apparel",
    collection: "LP400",
    price: 128,
    image: shopApparelImage,
    alternateImage: membershipHeroImage,
    description:
      "Felpa heavyweight in cotone, fit rilassato e grafica wedge minimale. Pensata per il paddock, costruita per la città.",
    sizes: ["XS", "S", "M", "L", "XL"],
  },
  {
    id: "wedge-tee",
    name: "Wedge Line Tee",
    category: "Apparel",
    collection: "LP400",
    price: 58,
    image: shopApparelImage,
    alternateImage: cultureImage,
    description:
      "T-shirt boxy in jersey compatto con stampa tecnica ispirata alle proporzioni radicali del design italiano.",
    sizes: ["XS", "S", "M", "L", "XL"],
  },
  {
    id: "qv-track-jacket",
    name: "QV Track Jacket",
    category: "Limited Editions",
    collection: "Quattrovalvole",
    price: 189,
    image: shopApparelImage,
    alternateImage: drivingImage,
    description:
      "Giacca racing leggera con dettagli rossi, costruzione tecnica e patch GEN C tono su tono.",
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: "paddock-cap",
    name: "Paddock Cap 01",
    category: "Accessories",
    collection: "LP400",
    price: 42,
    image: shopAccessoriesImage,
    alternateImage: meetImage,
    description:
      "Cap destrutturato con ricamo GEN C e accento giallo. Un essential quotidiano a tiratura demo limitata.",
  },
  {
    id: "utility-sling",
    name: "Pit Lane Utility Sling",
    category: "Accessories",
    collection: "Quattrovalvole",
    price: 76,
    image: shopAccessoriesImage,
    alternateImage: garageImage,
    description:
      "Borsa crossbody compatta con tasche modulari e dettagli ispirati all'equipaggiamento da pit lane.",
  },
  {
    id: "lp400-scale",
    name: "LP400 Design Study 1:18",
    category: "Collectibles",
    collection: "LP400",
    price: 145,
    image: shopCollectibleImage,
    alternateImage: carDesignImage,
    description:
      "Modello da collezione in scala con display case trasparente. Oggetto concept per questo prototipo universitario.",
  },
  {
    id: "speed-poster",
    name: "Speed Is a Style Poster",
    category: "Lifestyle",
    collection: "Quattrovalvole",
    price: 35,
    image: currentExhibitionImage,
    alternateImage: carDesignImage,
    description:
      "Poster editoriale numerato, stampato su carta materica. Grafica dedicata alla mostra Car Design.",
  },
  {
    id: "anniversary-bottle",
    name: "Anniversary Steel Bottle",
    category: "Lifestyle",
    collection: "Anniversary",
    price: 38,
    image: shopAccessoriesImage,
    alternateImage: membershipHeroImage,
    description:
      "Borraccia termica nera con marcature tecniche oro. Disegnata per accompagnare ogni partenza.",
  },
  {
    id: "anniversary-object",
    name: "Anniversary Object 01",
    category: "Limited Editions",
    collection: "Anniversary",
    price: 220,
    image: shopCollectibleImage,
    alternateImage: privateCollectionImage,
    description:
      "Oggetto da collezione premium con finitura oro e display dedicato. Concept edition, non disponibile alla vendita.",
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
          JOIN
        </button>
      </nav>
      <button className="header-cta" onClick={() => go("membership")}>
        JOIN <Arrow />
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
        <Button onClick={() => go("membership")}>Join GEN C</Button>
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

function ContestPage() {
  const [category, setCategory] = useState<"All" | ContestCategory>("All");
  const [detail, setDetail] = useState<Contest | null>(null);
  const [submissionOpen, setSubmissionOpen] = useState(false);
  const featured = contests[0];
  const visibleContests = useMemo(
    () =>
      contests.filter((contest) => category === "All" || contest.category === category),
    [category],
  );

  const openContest = (contest: Contest) => {
    setDetail(contest);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {!detail ? (
        <>
          <section className="contest-hero">
            <img src={contestPhotographyImage} alt="Young automotive photographer at work" />
            <div className="contest-hero-shade" />
            <div className="contest-hero-copy">
              <span>04 / CONTEST / CREATIVE PLATFORM</span>
              <h1>
                YOUR VISION.
                <br />
                YOUR CREATION.
                <br />
                <em>YOUR GENERATION.</em>
              </h1>
              <p>
                Discover, create and share your vision of automotive culture. Gen C gives a voice
                to the next generation of creative minds.
              </p>
            </div>
          </section>

          <section className="featured-contest">
            <img src={featured.image} alt="" />
            <div className="featured-contest-shade" />
            <div className="featured-contest-copy">
              <div className="featured-contest-meta">
                <span>FEATURED CONTEST / {featured.status}</span>
                <span>{featured.category}</span>
              </div>
              <h2>{featured.title}</h2>
              <p>{featured.description}</p>
              <div className="contest-deadline">
                <span>SUBMISSION DEADLINE</span>
                <b>TO BE ANNOUNCED / DEMO</b>
              </div>
              <div className="featured-contest-actions">
                <Button onClick={() => openContest(featured)}>Discover the contest</Button>
                <Button variant="outline" onClick={() => setSubmissionOpen(true)}>
                  Submit your project
                </Button>
              </div>
            </div>
          </section>

          <section className="all-contests">
            <div className="contest-section-heading">
              <span>ALL CONTESTS / OPEN CALLS</span>
              <h2>
                MAKE IT.
                <br />
                <em>MAKE IT YOURS.</em>
              </h2>
              <p>
                Photography, objects, film and graphic culture. Choose the format that best carries
                your point of view.
              </p>
            </div>
            <div className="contest-filters">
              {([
                "All",
                "Photography",
                "Design",
                "Graphic Design",
                "Video",
                "Fashion",
                "Creative Art",
              ] as const).map((item) => (
                <button
                  className={category === item ? "active" : ""}
                  onClick={() => setCategory(item)}
                  key={item}
                >
                  {item}
                </button>
              ))}
            </div>
            <div className="contest-grid">
              {visibleContests.map((contest, index) => (
                <article className="contest-card" key={contest.id}>
                  <button className="contest-card-image" onClick={() => openContest(contest)}>
                    <img src={contest.image} alt="" />
                    <span>0{index + 1}</span>
                    <b className={`status ${contest.status.toLowerCase().replace(" ", "-")}`}>
                      {contest.status}
                    </b>
                  </button>
                  <div>
                    <span>{contest.category}</span>
                    <h3>{contest.title}</h3>
                    <p>{contest.description}</p>
                    <button onClick={() => openContest(contest)}>
                      VIEW CONTEST <Arrow />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="contest-process">
            <div className="contest-section-heading">
              <span>HOW IT WORKS</span>
              <h2>
                FROM IDEA
                <br />
                <em>TO THE WALL.</em>
              </h2>
            </div>
            <div className="process-grid">
              {[
                ["01", "DISCOVER", "Find your creative challenge."],
                ["02", "CREATE", "Develop your project."],
                ["03", "SUBMIT", "Send your work to Gen C."],
                ["04", "GET FEATURED", "Selected projects are showcased by Gen C."],
              ].map((step) => (
                <article key={step[0]}>
                  <span>{step[0]}</span>
                  <h3>{step[1]}</h3>
                  <p>{step[2]}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="hall-of-fame">
            <div className="contest-section-heading">
              <span>HALL OF FAME / EDITORIAL ARCHIVE</span>
              <h2>
                SELECTED
                <br />
                <em>VOICES.</em>
              </h2>
              <p>Demo archive layout for previous winners and selected creative projects.</p>
            </div>
            <div className="hall-grid">
              {[
                {
                  image: contestDesignImage,
                  title: "FORM FOLLOWS SPEED",
                  author: "AUTHOR NAME / DEMO",
                  edition: "REDLINE POSTER / DEMO EDITION",
                },
                {
                  image: contestPhotographyImage,
                  title: "AFTER THE APEX",
                  author: "AUTHOR NAME / DEMO",
                  edition: "GEN C OPEN CALL / DEMO EDITION",
                },
                {
                  image: miniatureEventImage,
                  title: "SMALL SCALE, BIG PASSION",
                  author: "AUTHOR NAME / DEMO",
                  edition: "MINIATURE WORLDS / DEMO EDITION",
                },
                {
                  image: shopApparelImage,
                  title: "UNIFORM OF MOTION",
                  author: "AUTHOR NAME / DEMO",
                  edition: "DRIVE YOUR STYLE / DEMO EDITION",
                },
              ].map((project, index) => (
                <article className={`hall-project h${index + 1}`} key={project.title}>
                  <img src={project.image} alt="" />
                  <div>
                    <span>{project.edition}</span>
                    <h3>{project.title}</h3>
                    <p>{project.author}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </>
      ) : (
        <section className="contest-detail">
          <div className="contest-detail-nav">
            <button onClick={() => setDetail(null)}>← ALL CONTESTS</button>
            <span>
              {detail.status} / {detail.category}
            </span>
          </div>
          <div className="contest-detail-hero">
            <img src={detail.image} alt="" />
            <div>
              <span>GEN C CREATIVE PLATFORM</span>
              <h1>{detail.title}</h1>
              <p>{detail.description}</p>
            </div>
          </div>
          <div className="contest-brief">
            <aside>
              <span>CONTEST FILE / EDITABLE DEMO</span>
              <div>
                <small>DEADLINE</small>
                <b>TO BE ANNOUNCED</b>
              </div>
              <div>
                <small>STATUS</small>
                <b>{detail.status}</b>
              </div>
              <div>
                <small>CATEGORY</small>
                <b>{detail.category}</b>
              </div>
              <Button onClick={() => setSubmissionOpen(true)}>Submit your project</Button>
            </aside>
            <div className="brief-sections">
              {[
                {
                  label: "01 / INTRODUCTION",
                  title: "THE CHALLENGE",
                  copy: `${detail.description} This introduction is editable concept copy for the university prototype.`,
                },
                {
                  label: "02 / CREATIVE BRIEF",
                  title: "YOUR POINT OF VIEW",
                  copy: "Develop a personal response to the theme through the language of your chosen discipline. Final brief details are to be defined.",
                },
                {
                  label: "03 / THEME & OBJECTIVES",
                  title: "AUTOMOTIVE CULTURE, REFRAMED",
                  copy: "Explore how a new generation experiences movement, identity, design and community. Objectives shown here are demo placeholders.",
                },
                {
                  label: "04 / PARTICIPATION RULES",
                  title: "RULES / TBA",
                  copy: "Eligibility, usage rights and official participation rules have not been defined. This prototype does not accept real entries.",
                },
                {
                  label: "05 / SUBMISSION REQUIREMENTS",
                  title: "FORMAT / TBA",
                  copy: "Demo fields may include a project statement, media files and credits. Final file formats, dimensions and limits are to be announced.",
                },
                {
                  label: "06 / JURY & RECOGNITION",
                  title: "TO BE ANNOUNCED",
                  copy: "No judges, prizes or official recognition have been appointed. This area demonstrates the intended editorial structure only.",
                },
              ].map((section) => (
                <article key={section.label}>
                  <span>{section.label}</span>
                  <h2>{section.title}</h2>
                  <p>{section.copy}</p>
                </article>
              ))}
            </div>
          </div>
          <div className="contest-submit-band">
            <span>READY WHEN YOU ARE.</span>
            <h2>
              SHOW US
              <br />
              <em>WHAT'S NEXT.</em>
            </h2>
            <Button onClick={() => setSubmissionOpen(true)}>Submit your project</Button>
          </div>
        </section>
      )}

      {submissionOpen && (
        <div className="submission-modal" role="dialog" aria-modal="true">
          <button
            className="modal-backdrop"
            onClick={() => setSubmissionOpen(false)}
            aria-label="Close submission prototype"
          />
          <div>
            <button onClick={() => setSubmissionOpen(false)}>CLOSE ×</button>
            <span>SUBMISSION PROTOTYPE</span>
            <h2>
              YOUR IDEA
              <br />
              STARTS HERE.
            </h2>
            <p>
              This is a university design prototype. No files or personal data are collected.
              Submission requirements and dates are still to be defined.
            </p>
            <Button onClick={() => setSubmissionOpen(false)}>Return to contest</Button>
          </div>
        </div>
      )}
    </>
  );
}

function ProductCard({
  product,
  onOpen,
  onQuickView,
}: {
  product: Product;
  onOpen: (product: Product) => void;
  onQuickView: (product: Product) => void;
}) {
  return (
    <article className="product-card">
      <button
        className="product-card-image"
        onClick={() => onOpen(product)}
        aria-label={`View ${product.name}`}
      >
        <img src={product.image} alt={product.name} />
        <img src={product.alternateImage} alt="" />
        <span>{product.collection}</span>
      </button>
      <div className="product-card-info">
        <span>{product.category}</span>
        <button onClick={() => onOpen(product)}>{product.name}</button>
        <div>
          <b>€{product.price} — DEMO</b>
          {product.sizes && <span>{product.sizes.join(" / ")}</span>}
        </div>
      </div>
      <button className="quick-view-button" onClick={() => onQuickView(product)}>
        QUICK VIEW <Arrow />
      </button>
    </article>
  );
}

function ShopPage() {
  const [category, setCategory] = useState<"All" | ShopCategory>("All");
  const [sort, setSort] = useState("featured");
  const [detail, setDetail] = useState<Product | null>(null);
  const [quickView, setQuickView] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState<Record<string, number>>({});
  const [selectedSize, setSelectedSize] = useState("M");
  const [quantity, setQuantity] = useState(1);

  const visibleProducts = useMemo(() => {
    const filtered = shopProducts.filter(
      (product) => category === "All" || product.category === category,
    );
    if (sort === "low") return [...filtered].sort((a, b) => a.price - b.price);
    if (sort === "high") return [...filtered].sort((a, b) => b.price - a.price);
    return filtered;
  }, [category, sort]);

  const cartItems = shopProducts.filter((product) => cart[product.id]);
  const cartCount = Object.values(cart).reduce((total, itemQuantity) => total + itemQuantity, 0);
  const subtotal = cartItems.reduce(
    (total, product) => total + product.price * cart[product.id],
    0,
  );

  const addToCart = (product: Product, amount = 1) => {
    setCart((current) => ({
      ...current,
      [product.id]: (current[product.id] || 0) + amount,
    }));
    setCartOpen(true);
  };

  const updateCart = (product: Product, amount: number) => {
    setCart((current) => {
      const next = { ...current };
      if (amount <= 0) delete next[product.id];
      else next[product.id] = amount;
      return next;
    });
  };

  const openProduct = (product: Product) => {
    setDetail(product);
    setSelectedSize(product.sizes?.[2] || "");
    setQuantity(1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const relatedProducts = detail
    ? shopProducts.filter((product) => product.id !== detail.id).slice(0, 3)
    : [];

  return (
    <>
      {!detail ? (
        <>
          <section className="shop-hero">
            <img src={shopApparelImage} alt="GEN C motorsport-inspired apparel" />
            <div className="shop-hero-shade" />
            <div className="shop-hero-copy">
              <span>05 / SHOP / GEN C STORE</span>
              <h1>
                GEN C. GOODS FOR THE
                <br />
                <em>AUTOMOTIVE GENERATION.</em>
              </h1>
              <div>
                <p>WEAR THE PASSION. TAKE IT EVERYWHERE.</p>
                <button className="shop-cart-trigger" onClick={() => setCartOpen(true)}>
                  CART / {String(cartCount).padStart(2, "0")}
                </button>
              </div>
            </div>
          </section>

          <section className="shop-catalog">
            <div className="shop-section-heading catalog-heading">
              <span>ALL GOODS / DEMO CATALOGUE</span>
              <h2>
                BUILT TO
                <br />
                <em>MOVE.</em>
              </h2>
              <p>
                Concept products and editable demo prices. No items on this page are offered for
                commercial sale.
              </p>
            </div>
            <div className="shop-controls">
              <div className="shop-filters">
                {(
                  [
                    "All",
                    "Apparel",
                    "Accessories",
                    "Collectibles",
                    "Lifestyle",
                    "Limited Editions",
                  ] as const
                ).map((item) => (
                  <button
                    className={category === item ? "active" : ""}
                    onClick={() => setCategory(item)}
                    key={item}
                  >
                    {item}
                  </button>
                ))}
              </div>
              <label>
                SORT
                <select value={sort} onChange={(event) => setSort(event.target.value)}>
                  <option value="featured">Featured</option>
                  <option value="low">Price: low to high</option>
                  <option value="high">Price: high to low</option>
                </select>
              </label>
            </div>
            <div className="product-grid">
              {visibleProducts.map((product) => (
                <ProductCard
                  product={product}
                  onOpen={openProduct}
                  onQuickView={setQuickView}
                  key={product.id}
                />
              ))}
            </div>
          </section>
        </>
      ) : (
        <section className="product-detail">
          <div className="product-detail-nav">
            <button onClick={() => setDetail(null)}>← BACK TO SHOP</button>
            <button onClick={() => setCartOpen(true)}>
              CART / {String(cartCount).padStart(2, "0")}
            </button>
          </div>
          <div className="product-gallery">
            <img src={detail.image} alt={detail.name} />
            <img src={detail.alternateImage} alt={`${detail.name} detail`} />
          </div>
          <div className="product-detail-info">
            <span>
              {detail.category} / {detail.collection} COLLECTION
            </span>
            <h1>{detail.name}</h1>
            <b>€{detail.price} — DEMO PRICE</b>
            <p>{detail.description}</p>
            {detail.sizes && (
              <div className="size-selector">
                <span>SELECT SIZE</span>
                <div>
                  {detail.sizes.map((size) => (
                    <button
                      className={selectedSize === size ? "active" : ""}
                      onClick={() => setSelectedSize(size)}
                      key={size}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}
            <div className="product-buy-row">
              <div className="quantity-selector">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button>
                <span>{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)}>+</button>
              </div>
              <Button onClick={() => addToCart(detail, quantity)}>Add to cart</Button>
            </div>
            <small>University design prototype. No payment or order will be processed.</small>
          </div>
          <div className="related-products">
            <span>YOU MAY ALSO LIKE</span>
            <h2>RELATED GOODS.</h2>
            <div className="product-grid">
              {relatedProducts.map((product) => (
                <ProductCard
                  product={product}
                  onOpen={openProduct}
                  onQuickView={setQuickView}
                  key={product.id}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {quickView && (
        <div className="quick-view-overlay" role="dialog" aria-modal="true">
          <button
            className="modal-backdrop"
            onClick={() => setQuickView(null)}
            aria-label="Close quick view"
          />
          <div className="quick-view-panel">
            <button className="panel-close" onClick={() => setQuickView(null)}>
              CLOSE ×
            </button>
            <img src={quickView.image} alt={quickView.name} />
            <div>
              <span>
                {quickView.category} / {quickView.collection}
              </span>
              <h2>{quickView.name}</h2>
              <b>€{quickView.price} — DEMO</b>
              <p>{quickView.description}</p>
              <Button
                onClick={() => {
                  setQuickView(null);
                  openProduct(quickView);
                }}
              >
                View product
              </Button>
            </div>
          </div>
        </div>
      )}

      <aside className={`cart-drawer ${cartOpen ? "open" : ""}`} aria-hidden={!cartOpen}>
        <div className="cart-head">
          <div>
            <span>GEN C STORE</span>
            <h2>YOUR CART.</h2>
          </div>
          <button onClick={() => setCartOpen(false)}>CLOSE ×</button>
        </div>
        <div className="cart-items">
          {cartItems.length === 0 && (
            <div className="empty-cart">
              <span>00 ITEMS</span>
              <p>Your garage is empty.</p>
            </div>
          )}
          {cartItems.map((product) => (
            <article className="cart-item" key={product.id}>
              <img src={product.image} alt="" />
              <div>
                <span>{product.category}</span>
                <h3>{product.name}</h3>
                <b>€{product.price * cart[product.id]}</b>
                <div>
                  <button onClick={() => updateCart(product, cart[product.id] - 1)}>−</button>
                  <span>{cart[product.id]}</span>
                  <button onClick={() => updateCart(product, cart[product.id] + 1)}>+</button>
                  <button onClick={() => updateCart(product, 0)}>REMOVE</button>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="cart-footer">
          <div>
            <span>SUBTOTAL / DEMO</span>
            <b>€{subtotal}</b>
          </div>
          <button disabled={cartItems.length === 0}>
            CHECKOUT PROTOTYPE <Arrow />
          </button>
          <small>No real payment, inventory or commercial transaction.</small>
        </div>
      </aside>
      {cartOpen && (
        <button
          className="cart-backdrop"
          onClick={() => setCartOpen(false)}
          aria-label="Close cart"
        />
      )}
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
          <span>06 / MEMBERSHIP / ACI CLUB MILANO</span>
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
              <span>READY TO JOIN GEN C?</span>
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
            OF <em>GEN C.</em>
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
      const requested = (window.location.hash.replace("#/", "") || "home") as Page;
      const next = navItems.some((item) => item.id === requested) ? requested : "home";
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
        {page === "contest" && <ContestPage />}
        {page === "shop" && <ShopPage />}
        {page === "membership" && <MembershipPage />}
      </main>
      <Footer go={go} />
    </div>
  );
}
