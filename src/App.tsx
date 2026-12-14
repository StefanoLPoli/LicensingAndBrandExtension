import { useEffect, useMemo, useState } from "react";
import calendarHeroImage from "@/imports/calendar-pitlane-2027.png";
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
import homeCountachImage from "@/imports/home-countach-editorial.png";
import membershipHeroImage from "@/imports/membership-countach.png";
import miniatureEventImage from "@/imports/miniature.jpg";
import motorbikeImage from "@/imports/motociclette.jpg";
import meetImage from "@/imports/raduno.jpg";
import openCallImage from "@/imports/open_call.jpg";
import pitLaneImage from "@/imports/pitlane.jpg";
import privateCollectionImage from "@/imports/privatecoll.jpg";
import safeDrivingImage from "@/imports/safedriving-1.jpg";
import shopAccessoriesImage from "@/imports/shop-accessories.png";
import shopApparelFlatlayImage from "@/imports/shop-apparel-flatlay.png";
import shopApparelImage from "@/imports/shop-apparel.png";
import shopCollectibleImage from "@/imports/shop-collectible.png";
import shopCollectiblesDisplayImage from "@/imports/shop-collectibles-display.png";
import shopGarageHeroImage from "@/imports/shop-garage-hero.png";
import simRacingImage from "@/imports/simracing.jpg";
import talksImage from "@/imports/talks-1.jpg";

type Page = "home" | "calendar" | "news" | "archive" | "contest" | "shop" | "membership";
type Level = 1 | 2 | 3;
type ShopCategory = "Apparel" | "Accessories" | "Collectibles" | "Limited Editions";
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
  price: number;
  image: string;
  alternateImage: string;
  description: string;
  sizes?: string[];
  colors?: string[];
  badge?: "NEW DROP" | "LIMITED EDITION" | "CREW ONLY" | "BEST SELLER";
  crewLevel?: Level;
};

type ArchiveCategory =
  | "Events"
  | "Exhibitions"
  | "Garage Sessions"
  | "Collectors Talks"
  | "Community";

type ArchiveEntry = {
  id: string;
  title: string;
  date: string;
  category: ArchiveCategory;
  location: string;
  summary: string;
  description: string;
  image: string;
  gallery: string[];
  featured?: boolean;
};

const navItems: { id: Page; label: string }[] = [
  { id: "calendar", label: "Calendar" },
  { id: "news", label: "News" },
  { id: "archive", label: "Archive" },
  { id: "contest", label: "Contest" },
  { id: "shop", label: "Shop" },
];

const levelInfo = {
  1: { name: "COMMON", type: "Common", claim: "BE PART OF IT.", color: "yellow" },
  2: { name: "SPECIAL", type: "Special", claim: "GET CLOSER.", color: "red" },
  3: { name: "EXCLUSIVE", type: "Exclusive", claim: "GO BEYOND.", color: "gold" },
};

type CalendarEvent = {
  title: string;
  level: Level;
  category: string;
  image: string;
  start: string;
  end?: string;
  date: string;
  location: string;
  registrationOpen?: boolean;
};

const events: CalendarEvent[] = [
  {
    title: "Gen C Opening Party",
    level: 1,
    category: "Community",
    image: meetImage,
    start: "2027-01-15",
    date: "VENERDÌ 15 GENNAIO 2027",
    location: "MILANO / IT",
  },
  {
    title: "Exhibition Space: Lamborghini — The Icon",
    level: 1,
    category: "Culture",
    image: carDesignImage,
    start: "2027-01-16",
    end: "2027-02-07",
    date: "16 GENNAIO — 7 FEBBRAIO 2027",
    location: "SALA GEN C / MILANO",
  },
  {
    title: "Visita guidata: Lamborghini — The Icon",
    level: 2,
    category: "Culture",
    image: guidedTourImage,
    start: "2027-01-16",
    end: "2027-02-07",
    date: "16 GENNAIO — 7 FEBBRAIO 2027",
    location: "SALA GEN C / MILANO",
  },
  {
    title: "Sim Racing Day #01",
    level: 1,
    category: "Motorsport",
    image: simRacingImage,
    start: "2027-01-23",
    date: "SABATO 23 GENNAIO 2027",
    location: "MILANO / IT",
  },
  {
    title: "Sim Racing Day #02",
    level: 1,
    category: "Motorsport",
    image: simRacingImage,
    start: "2027-02-13",
    date: "SABATO 13 FEBBRAIO 2027",
    location: "MILANO / IT",
  },
  {
    title: "Gen C Day Meet #01",
    level: 1,
    category: "Community",
    image: meetImage,
    start: "2027-02-27",
    date: "SABATO 27 FEBBRAIO 2027",
    location: "MILANO / IT",
  },
  {
    title: "Garage Session #01",
    level: 2,
    category: "Experiences",
    image: garageImage,
    start: "2027-03-06",
    date: "SABATO 6 MARZO 2027",
    location: "MILANO / IT",
  },
  {
    title: "Sim Racing Day #03",
    level: 1,
    category: "Motorsport",
    image: simRacingImage,
    start: "2027-03-20",
    date: "SABATO 20 MARZO 2027",
    location: "MILANO / IT",
  },
  {
    title: "Exhibition Space: From Sketch to Supercar",
    level: 1,
    category: "Culture",
    image: miniatureEventImage,
    start: "2027-04-01",
    end: "2027-04-30",
    date: "1 — 30 APRILE 2027",
    location: "SALA GEN C / MILANO",
  },
  {
    title: "Visita guidata: From Sketch to Supercar",
    level: 2,
    category: "Culture",
    image: guidedTourImage,
    start: "2027-04-01",
    end: "2027-04-30",
    date: "1 — 30 APRILE 2027",
    location: "SALA GEN C / MILANO",
  },
  {
    title: "Gen C Cinema #01",
    level: 2,
    category: "Culture",
    image: cinemaImage,
    start: "2027-04-09",
    date: "VENERDÌ 9 APRILE 2027",
    location: "MILANO / IT",
  },
  {
    title: "ACM x PolimiRun al Circuito di Monza",
    level: 1,
    category: "Community",
    image: pitLaneImage,
    start: "2027-04-11",
    date: "DOMENICA 11 APRILE 2027",
    location: "MONZA / IT",
  },
  {
    title: "Sim Racing Day #04",
    level: 1,
    category: "Motorsport",
    image: simRacingImage,
    start: "2027-04-17",
    date: "SABATO 17 APRILE 2027",
    location: "MILANO / IT",
  },
  {
    title: "Design Lab #01",
    level: 2,
    category: "Design",
    image: designLabImage,
    start: "2027-04-24",
    date: "SABATO 24 APRILE 2027",
    location: "MILANO / IT",
  },
  {
    title: "Sim Racing Day #05",
    level: 1,
    category: "Motorsport",
    image: simRacingImage,
    start: "2027-05-15",
    date: "SABATO 15 MAGGIO 2027",
    location: "MILANO / IT",
  },
  {
    title: "Private Collection Tour",
    level: 3,
    category: "Experiences",
    image: privateCollectionImage,
    start: "2027-05-29",
    date: "SABATO 29 MAGGIO 2027",
    location: "LOCATION TBA",
  },
  {
    title: "Exhibition Space: Speed Is a Style",
    level: 1,
    category: "Culture",
    image: currentExhibitionImage,
    start: "2027-06-01",
    end: "2027-06-30",
    date: "1 — 30 GIUGNO 2027",
    location: "SALA GEN C / MILANO",
  },
  {
    title: "Visita guidata: Speed Is a Style",
    level: 2,
    category: "Culture",
    image: guidedTourImage,
    start: "2027-06-01",
    end: "2027-06-30",
    date: "1 — 30 GIUGNO 2027",
    location: "SALA GEN C / MILANO",
  },
  {
    title: "Gen C Day/Night Meet #02",
    level: 1,
    category: "Community",
    image: meetImage,
    start: "2027-06-12",
    date: "SABATO 12 GIUGNO 2027",
    location: "MILANO / IT",
  },
  {
    title: "Miniature Club / Mostra di modellismo",
    level: 1,
    category: "Creative Art",
    image: miniatureEventImage,
    start: "2027-06-19",
    end: "2027-06-20",
    date: "19 — 20 GIUGNO 2027",
    location: "MILANO / IT",
  },
  {
    title: "Collectors Talk #01",
    level: 2,
    category: "Culture",
    image: collectorsTalkImage,
    start: "2027-06-25",
    date: "VENERDÌ 25 GIUGNO 2027",
    location: "MILANO / IT",
  },
  {
    title: "Driving & Hot Lap Experience",
    level: 3,
    category: "Motorsport",
    image: drivingImage,
    start: "2027-06-26",
    date: "SABATO 26 GIUGNO 2027",
    location: "MONZA / IT",
  },
  {
    title: "Gen C Motorbike Summer Meet",
    level: 1,
    category: "Community",
    image: motorbikeImage,
    start: "2027-07-03",
    date: "SABATO 3 LUGLIO 2027",
    location: "MILANO / IT",
  },
  {
    title: "Exhibition Space: Monza — Temple of Speed",
    level: 1,
    category: "Culture",
    image: carDesignImage,
    start: "2027-09-01",
    end: "2027-09-30",
    date: "1 — 30 SETTEMBRE 2027",
    location: "SALA GEN C / MILANO",
  },
  {
    title: "Visita guidata: Monza — Temple of Speed",
    level: 2,
    category: "Culture",
    image: guidedTourImage,
    start: "2027-09-01",
    end: "2027-09-30",
    date: "1 — 30 SETTEMBRE 2027",
    location: "SALA GEN C / MILANO",
  },
  {
    title: "F1 Pit Lane Experience",
    level: 3,
    category: "Motorsport",
    image: pitLaneImage,
    start: "2027-09-03",
    end: "2027-09-05",
    date: "3 — 5 SETTEMBRE 2027",
    location: "MONZA / IT",
  },
  {
    title: "Gen C Cinema #02",
    level: 2,
    category: "Culture",
    image: cinemaImage,
    start: "2027-09-10",
    date: "VENERDÌ 10 SETTEMBRE 2027",
    location: "MILANO / IT",
  },
  {
    title: "Sim Racing Day #06",
    level: 1,
    category: "Motorsport",
    image: simRacingImage,
    start: "2027-09-18",
    date: "SABATO 18 SETTEMBRE 2027",
    location: "MILANO / IT",
  },
  {
    title: "Garage Session #02",
    level: 2,
    category: "Experiences",
    image: garageImage,
    start: "2027-09-25",
    date: "SABATO 25 SETTEMBRE 2027",
    location: "MILANO / IT",
  },
  {
    title: "Gen C Day/Night Meet #03",
    level: 1,
    category: "Community",
    image: meetImage,
    start: "2027-10-09",
    date: "SABATO 9 OTTOBRE 2027",
    location: "MILANO / IT",
  },
  {
    title: "ACI Racing Weekend Pit Lane Experience",
    level: 3,
    category: "Motorsport",
    image: pitLaneImage,
    start: "2027-10-16",
    end: "2027-10-17",
    date: "16 — 17 OTTOBRE 2027",
    location: "LOCATION TBA",
  },
  {
    title: "Sim Racing Day #07",
    level: 1,
    category: "Motorsport",
    image: simRacingImage,
    start: "2027-10-23",
    date: "SABATO 23 OTTOBRE 2027",
    location: "MILANO / IT",
  },
  {
    title: "Gen C Open Call",
    level: 1,
    category: "Design",
    image: openCallImage,
    start: "2027-10-30",
    date: "SABATO 30 OTTOBRE 2027",
    location: "MILANO / IT",
  },
  {
    title: "Guida Sicura",
    level: 2,
    category: "Motorsport",
    image: safeDrivingImage,
    start: "2027-11-06",
    date: "SABATO 6 NOVEMBRE 2027",
    location: "LOCATION TBA",
  },
  {
    title: "Collectors Talk #02",
    level: 2,
    category: "Culture",
    image: collectorsTalkImage,
    start: "2027-11-12",
    date: "VENERDÌ 12 NOVEMBRE 2027",
    location: "MILANO / IT",
  },
  {
    title: "Sim Racing Day #08",
    level: 1,
    category: "Motorsport",
    image: simRacingImage,
    start: "2027-11-20",
    date: "SABATO 20 NOVEMBRE 2027",
    location: "MILANO / IT",
  },
  {
    title: "Design Lab #02",
    level: 2,
    category: "Design",
    image: designLabImage,
    start: "2027-11-27",
    date: "SABATO 27 NOVEMBRE 2027",
    location: "MILANO / IT",
  },
  {
    title: "Exhibition Space: Gen C Open Call — The Exhibition",
    level: 1,
    category: "Culture",
    image: openCallImage,
    start: "2027-12-01",
    end: "2027-12-31",
    date: "1 — 31 DICEMBRE 2027",
    location: "SALA GEN C / MILANO",
  },
  {
    title: "Visita guidata: Gen C Open Call — The Exhibition",
    level: 2,
    category: "Culture",
    image: guidedTourImage,
    start: "2027-12-01",
    end: "2027-12-31",
    date: "1 — 31 DICEMBRE 2027",
    location: "SALA GEN C / MILANO",
  },
  {
    title: "Factory Experience",
    level: 3,
    category: "Experiences",
    image: factoryImage,
    start: "2027-12-11",
    date: "SABATO 11 DICEMBRE 2027",
    location: "LOCATION TBA",
  },
  {
    title: "Sim Racing Day #09",
    level: 1,
    category: "Motorsport",
    image: simRacingImage,
    start: "2027-12-18",
    date: "SABATO 18 DICEMBRE 2027",
    location: "MILANO / IT",
  },
  {
    title: "Gen C Closing Party",
    level: 1,
    category: "Community",
    image: meetImage,
    start: "2027-12-19",
    date: "DOMENICA 19 DICEMBRE 2027",
    location: "MILANO / IT",
  },
];

const archiveEntries: ArchiveEntry[] = [
  {
    id: "closing-party-2027",
    title: "THE CLOSING SESSION",
    date: "2027-12-19",
    category: "Community",
    location: "MILANO / IT",
    summary: "The crew comes together for the final gathering of Season One.",
    description:
      "A final evening dedicated to the people, cars and shared experiences that shaped the first GEN C season.",
    image: meetImage,
    gallery: [meetImage, cultureImage, homeCountachImage],
    featured: true,
  },
  {
    id: "factory-experience-2027",
    title: "INSIDE THE FACTORY",
    date: "2027-12-11",
    category: "Events",
    location: "LOCATION TBA",
    summary: "A close look at the craft, process and people behind an icon.",
    description:
      "From raw materials to final assembly, this private session explored the precision and human knowledge behind automotive production.",
    image: factoryImage,
    gallery: [factoryImage, carDesignImage, guidedTourImage],
  },
  {
    id: "open-call-exhibition-2027",
    title: "GEN C OPEN CALL",
    date: "2027-12-01",
    category: "Exhibitions",
    location: "SALA GEN C / MILANO",
    summary: "The community's view of contemporary automotive culture.",
    description:
      "A collective exhibition bringing together selected photography, graphic design and moving image from the GEN C Open Call.",
    image: openCallImage,
    gallery: [openCallImage, contestPhotographyImage, contestDesignImage],
    featured: true,
  },
  {
    id: "collectors-talk-02",
    title: "THE COLLECTOR'S EYE",
    date: "2027-10-23",
    category: "Collectors Talks",
    location: "MILANO / IT",
    summary: "A conversation about provenance, emotion and living with machines.",
    description:
      "Collectors and designers discuss the personal decisions, research and memories that give a significant car its meaning.",
    image: collectorsTalkImage,
    gallery: [collectorsTalkImage, privateCollectionImage, talksImage],
  },
  {
    id: "garage-session-02",
    title: "GARAGE SESSION 02",
    date: "2027-07-17",
    category: "Garage Sessions",
    location: "MILANO / IT",
    summary: "An open workshop around maintenance, detail and mechanical culture.",
    description:
      "A practical community session where owners, technicians and enthusiasts shared knowledge around preservation and use.",
    image: garageImage,
    gallery: [garageImage, shopAccessoriesImage, privateCollectionImage],
  },
  {
    id: "monza-temple-of-speed",
    title: "MONZA — TEMPLE OF SPEED",
    date: "2027-07-01",
    category: "Exhibitions",
    location: "SALA GEN C / MILANO",
    summary: "The people, machines and visual language of Italy's fastest circuit.",
    description:
      "An editorial exhibition tracing the enduring relationship between Monza, Italian design and the pursuit of speed.",
    image: pitLaneImage,
    gallery: [pitLaneImage, calendarHeroImage, drivingImage],
  },
  {
    id: "day-night-meet-02",
    title: "DAY / NIGHT MEET 02",
    date: "2027-05-29",
    category: "Community",
    location: "MILANO / IT",
    summary: "Cars and conversations from daylight into the Milan night.",
    description:
      "A relaxed gathering built around the ritual of arrival, the exchange of stories and a shared drive after dark.",
    image: meetImage,
    gallery: [meetImage, drivingImage, cultureImage],
  },
  {
    id: "speed-is-a-style",
    title: "SPEED IS A STYLE",
    date: "2027-05-01",
    category: "Exhibitions",
    location: "SALA GEN C / MILANO",
    summary: "How velocity became a language across design, image and culture.",
    description:
      "A visual study of speed as an aesthetic code, bringing together automotive form, photography and graphic communication.",
    image: currentExhibitionImage,
    gallery: [currentExhibitionImage, carDesignImage, cultureImage],
  },
  {
    id: "private-collection-2026",
    title: "A PRIVATE COLLECTION",
    date: "2026-11-14",
    category: "Collectors Talks",
    location: "MILANO / IT",
    summary: "Objects, stories and the instinct behind a personal collection.",
    description:
      "An intimate conversation about collecting as a long-term relationship with design, history and personal memory.",
    image: privateCollectionImage,
    gallery: [privateCollectionImage, collectorsTalkImage, miniatureEventImage],
  },
  {
    id: "garage-session-01",
    title: "GARAGE SESSION 01",
    date: "2026-09-19",
    category: "Garage Sessions",
    location: "MILANO / IT",
    summary: "The first GEN C workshop dedicated to the culture of the garage.",
    description:
      "Owners and specialists opened a practical dialogue around tools, care and the everyday rituals that keep cars alive.",
    image: garageImage,
    gallery: [garageImage, shopApparelFlatlayImage, shopAccessoriesImage],
  },
  {
    id: "countach-origin-story",
    title: "COUNTACH: ORIGIN STORY",
    date: "2026-06-06",
    category: "Exhibitions",
    location: "SALA GEN C / MILANO",
    summary: "A focused study of the shape that changed the supercar.",
    description:
      "Drawings, details and archival imagery reveal how an uncompromising idea became a lasting cultural symbol.",
    image: homeCountachImage,
    gallery: [homeCountachImage, carDesignImage, miniatureEventImage],
  },
  {
    id: "first-gathering-2026",
    title: "THE FIRST GATHERING",
    date: "2026-03-21",
    category: "Community",
    location: "MILANO / IT",
    summary: "The first meeting of the community that became GEN C.",
    description:
      "A morning of introductions, unexpected cars and conversations that established the open spirit of the crew.",
    image: cultureImage,
    gallery: [cultureImage, meetImage, drivingImage],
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
    description: "Trasforma velocità, suono e tensione meccanica in un manifesto grafico radicale.",
    image: cultureImage,
  },
  {
    id: "60-seconds-of-speed",
    title: "60 SECONDS OF SPEED",
    category: "Video",
    status: "COMING SOON",
    description: "Un minuto per costruire un racconto di ritmo, strada e cultura del movimento.",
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
    id: "racing-tee",
    name: "Racing T-Shirt",
    category: "Apparel",
    price: 58,
    image: shopApparelFlatlayImage,
    alternateImage: shopApparelImage,
    description: "Heavyweight racing tee with a relaxed paddock fit and archival GEN C graphics.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["OFF-WHITE", "BLACK"],
    badge: "BEST SELLER",
  },
  {
    id: "racing-jacket",
    name: "Racing Jacket",
    category: "Apparel",
    price: 189,
    image: shopApparelFlatlayImage,
    alternateImage: shopApparelImage,
    description: "A technical black racing jacket shaped by vintage team uniforms and modern streetwear.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["BLACK / RED"],
    badge: "CREW ONLY",
    crewLevel: 2,
  },
  {
    id: "crewneck",
    name: "Crewneck",
    category: "Apparel",
    price: 98,
    image: shopApparelFlatlayImage,
    alternateImage: membershipHeroImage,
    description: "Compact heavyweight crewneck with minimal workshop markings and an oversized fit.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["CHARCOAL", "BLACK"],
    badge: "NEW DROP",
  },
  {
    id: "racing-cap",
    name: "Racing Cap",
    category: "Apparel",
    price: 42,
    image: shopAccessoriesImage,
    alternateImage: meetImage,
    description: "Low-profile paddock cap with subtle GEN C embroidery and an acid-yellow detail.",
    colors: ["BLACK", "STONE"],
  },
  {
    id: "long-sleeve",
    name: "Long Sleeve",
    category: "Apparel",
    price: 72,
    image: shopApparelFlatlayImage,
    alternateImage: drivingImage,
    description: "Long sleeve jersey with technical sleeve graphics inspired by racing telemetry.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["BLACK", "OFF-WHITE"],
  },
  {
    id: "racing-keychain",
    name: "Racing Keychain",
    category: "Accessories",
    price: 24,
    image: shopAccessoriesImage,
    alternateImage: shopGarageHeroImage,
    description: "Metal and webbing keychain referencing pit-lane hardware and vintage race credentials.",
    colors: ["BLACK / YELLOW"],
    badge: "CREW ONLY",
    crewLevel: 1,
  },
  {
    id: "driving-gloves",
    name: "Driving Gloves",
    category: "Accessories",
    price: 86,
    image: shopAccessoriesImage,
    alternateImage: drivingImage,
    description: "Concept driving gloves with a close fit, contrast stitching and tactile palms.",
    sizes: ["S", "M", "L"],
    colors: ["BLACK", "BLACK / RED"],
  },
  {
    id: "racing-socks",
    name: "Racing Socks",
    category: "Accessories",
    price: 22,
    image: shopApparelFlatlayImage,
    alternateImage: shopAccessoriesImage,
    description: "Ribbed crew socks with graphic racing stripes and a small GEN C signature.",
    sizes: ["S/M", "L/XL"],
    colors: ["BLACK", "OFF-WHITE"],
    crewLevel: 1,
  },
  {
    id: "track-bag",
    name: "Track Bag",
    category: "Accessories",
    price: 112,
    image: shopAccessoriesImage,
    alternateImage: garageImage,
    description: "A compact utility bag designed around paddock days, road trips and everyday carry.",
    colors: ["BLACK"],
    badge: "CREW ONLY",
    crewLevel: 2,
  },
  {
    id: "sticker-pack",
    name: "Sticker Pack",
    category: "Accessories",
    price: 16,
    image: shopCollectiblesDisplayImage,
    alternateImage: shopAccessoriesImage,
    description: "A graphic set of GEN C racing marks, numbers and technical labels.",
    colors: ["MULTICOLOR"],
  },
  {
    id: "driver-cards",
    name: "Driver Cards",
    category: "Collectibles",
    price: 28,
    image: shopCollectiblesDisplayImage,
    alternateImage: contestPhotographyImage,
    description: "A collectible card series celebrating people, cars and moments from GEN C culture.",
    badge: "NEW DROP",
  },
  {
    id: "racing-posters",
    name: "Racing Posters",
    category: "Collectibles",
    price: 35,
    image: shopCollectiblesDisplayImage,
    alternateImage: currentExhibitionImage,
    description: "Large-format editorial prints built from speed, type and racing photography.",
  },
  {
    id: "paddock-pass",
    name: "Paddock Pass",
    category: "Collectibles",
    price: 26,
    image: shopCollectiblesDisplayImage,
    alternateImage: pitLaneImage,
    description: "A concept collector object inspired by historic credentials and race-weekend access.",
    badge: "CREW ONLY",
    crewLevel: 2,
  },
  {
    id: "collectible-pins",
    name: "Collectible Pins",
    category: "Collectibles",
    price: 32,
    image: shopCollectiblesDisplayImage,
    alternateImage: shopCollectibleImage,
    description: "Enamel pins based on iconic automotive forms and GEN C graphic codes.",
    badge: "CREW ONLY",
    crewLevel: 3,
  },
  {
    id: "miniature-collection",
    name: "Miniature Collection",
    category: "Collectibles",
    price: 145,
    image: shopCollectibleImage,
    alternateImage: miniatureEventImage,
    description: "A display-ready miniature study for collectors of radical automotive design.",
    badge: "LIMITED EDITION",
    crewLevel: 3,
  },
  {
    id: "countach-edition",
    name: "COUNTACH EDITION",
    category: "Limited Editions",
    price: 220,
    image: shopGarageHeroImage,
    alternateImage: homeCountachImage,
    description: "A limited concept capsule dedicated to the car that started the GEN C language.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["BLACK / YELLOW"],
    badge: "LIMITED EDITION",
    crewLevel: 3,
  },
  {
    id: "monza-edition",
    name: "MONZA EDITION",
    category: "Limited Editions",
    price: 175,
    image: pitLaneImage,
    alternateImage: calendarHeroImage,
    description: "Track-inspired apparel and objects shaped by Monza, speed and Italian racing culture.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["RACING RED", "BLACK"],
    badge: "NEW DROP",
  },
  {
    id: "pit-lane-edition",
    name: "PIT LANE EDITION",
    category: "Limited Editions",
    price: 198,
    image: calendarHeroImage,
    alternateImage: shopAccessoriesImage,
    description: "A technical capsule inspired by mechanics, team uniforms and restricted-access spaces.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["CHARCOAL / YELLOW"],
    badge: "CREW ONLY",
    crewLevel: 3,
  },
];

//per le news
type NewsCategory =
  | "AUTOMOTIVE"
  | "MOTORSPORT"
  | "EVENTS"
  | "DESIGN"
  | "CULTURE"
  | "GEN C UPDATES";

type NewsArticle = {
  id: string;
  title: string;
  category: NewsCategory;
  date: string; // YYYY-MM-DD
  excerpt: string;
  content: string[];
  image: string;
  gallery: string[];
  featured?: boolean;
  isDemo?: boolean;
};

const newsCategories: NewsCategory[] = [
  "AUTOMOTIVE",
  "MOTORSPORT",
  "EVENTS",
  "DESIGN",
  "CULTURE",
  "GEN C UPDATES",
];

const initialNewsArticles: NewsArticle[] = [
  {
    id: "monza-pit-lane-season-2027",
    title: "PIT LANE ACCESS & SEASON 2027 CALENDAR REVEAL",
    category: "GEN C UPDATES",
    date: "2027-02-10",
    excerpt:
      "Annunciate le prime date della stagione 2027 a Milano e Monza, con priorità di prenotazione per i livelli Crew.",
    content: [
      "La stagione 2027 di GEN C entra nel vivo con un calendario costruito attorno a tre direttrici: cultura visiva in Sala Gen C, sessioni in pista e incontri ravvicinati con progettisti e collezionisti.",
      "I membri dei livelli LP400, Quattrovalvole e Anniversary avranno finestre dedicate per le sessioni in garage, le visite guidate alle mostre e le esperienze pit lane.",
    ],
    image: calendarHeroImage,
    gallery: [calendarHeroImage, pitLaneImage, meetImage],
    featured: true,
    isDemo: true,
  },
  {
    id: "v12-analogue-era-editorial",
    title: "WHY ANALOGUE DRIVETRAINS STILL SET THE PULSE",
    category: "AUTOMOTIVE",
    date: "2027-01-28",
    excerpt:
      "Uno sguardo tecnico ed editoriale su aspirazione naturale, risposta dell'acceleratore e peso percepito.",
    content: [
      "Nell'era dell'elettrificazione spinta, il fascino delle architetture termiche più pure non nasce dalla nostalgia ma dalla linearità del rapporto tra input umano e risposta meccanica.",
      "Dalle curve di coppia fino all'acustica in abitacolo, analizziamo cosa rende un'auto memorabile su strada aperta e in circuito.",
    ],
    image: homeCountachImage,
    gallery: [homeCountachImage, carDesignImage, drivingImage],
    isDemo: true,
  },
  {
    id: "monza-telemetry-and-aero",
    title: "HIGH SPEED IN MONZA: AERO BALANCE & BRAKING ZONES",
    category: "MOTORSPORT",
    date: "2027-01-19",
    excerpt:
      "Dalla Variante del Rettifilo all'Ascari: come cambiano assetti, carichi aerodinamici e staccate sul tempio della velocità.",
    content: [
      "Monza resta il banco di prova più severo per efficienza aerodinamica e stabilità in frenata ad alta velocità.",
      "Approfondiamo il lavoro su ali, flussi nel sottoscocca e gestione termica durante i weekend di gara.",
    ],
    image: pitLaneImage,
    gallery: [pitLaneImage, drivingImage, simRacingImage],
    isDemo: true,
  },
  {
    id: "sketch-to-supercar-proportions",
    title: "FROM SKETCH TO SUPERCAR: PROPORTIONS & STANCE",
    category: "DESIGN",
    date: "2027-01-12",
    excerpt:
      "Come una singola linea di cintura e uno sbalzo ridotto definiscono la presenza scenica prima ancora dei dettagli.",
    content: [
      "Il design automobilistico inizia spesso con un tratto rapido su carta o tavoletta per fissare baricentro visivo, passo e rapporto tra superfici tese e volumi.",
      "Nella nostra rubrica dedicata al design esploriamo come i concetti passano dal tratto iniziale al modello in scala.",
    ],
    image: carDesignImage,
    gallery: [carDesignImage, designLabImage, miniatureEventImage],
    isDemo: true,
  },
  {
    id: "milan-night-meet-and-cinema",
    title: "NIGHT DRIVES & OPEN GARAGE: MILAN COMMUNITY NOTES",
    category: "EVENTS",
    date: "2026-12-22",
    excerpt:
      "Resoconto del format serale tra raduni urbani, proiezioni a tema automotive e chiacchiere tra appassionati.",
    content: [
      "Le serate GEN C nascono per unire fotografia, suono dei motori e conversazioni informali senza il formalismo dei grandi saloni.",
      "Ecco cosa aspettarsi dai prossimi appuntamenti in programma a Milano.",
    ],
    image: meetImage,
    gallery: [meetImage, cinemaImage, cultureImage],
    isDemo: true,
  },
  {
    id: "print-zines-and-automotive-culture",
    title: "ZINES, POSTERS & GRAPHIC CODES OF CAR CULTURE",
    category: "CULTURE",
    date: "2026-12-05",
    excerpt:
      "Tipografia condensata, stampe d'archivio e estetica underground tra motorsport e cultura visuale.",
    content: [
      "Dalle fanzine indipendenti ai manifesti da officina, la grafica ha sempre amplificato l'identità delle sottoculture legate ai motori.",
      "Un viaggio tra estetica editoriale, collezionismo cartaceo e linguaggi visivi contemporanei.",
    ],
    image: openCallImage,
    gallery: [openCallImage, contestDesignImage, contestPhotographyImage],
    isDemo: true,
  },
];

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h13M13 6l6 6-6 6" />
    </svg>
  );
}

function Pin() {
  return (
    <svg className="pin-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 21s7-6.2 7-13a7 7 0 1 0-14 0c0 6.8 7 13 7 13Z" />
      <circle cx="12" cy="8" r="2.5" />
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
  const stories = [
    {
      title: "CULTURE.",
      copy: "Design, fotografia e storie che definiscono l’immaginario automotive.",
      image: cultureImage,
    },
    {
      title: "EXPERIENCE.",
      copy: "La pista, il garage e la strada vissuti da una prospettiva nuova.",
      image: drivingImage,
    },
    {
      title: "COMMUNITY.",
      copy: "Persone diverse, unite dalla stessa energia.",
      image: meetImage,
    },
  ];
  const upcoming = [
    { title: "Collectors Talk #01", date: "04.07.27", location: "MILANO", level: 2 },
    { title: "Driving & Hot Lap", date: "11.09.27", location: "MONZA", level: 3 },
    { title: "Motorbike Summer Meet", date: "19.06.27", location: "MILANO", level: 1 },
  ];

  return (
    <>
      <section className="refined-home-hero">
        <img src={homeCountachImage} alt="Countach at night" />
        <div className="refined-hero-shade" />
        <div className="refined-home-copy">
          <h1 style={{ "margin-top": "-0.5rem" }}>
            ACI MILANO
            <br />
            JUNIOR <em>CLUB</em>
          </h1>
          <div>
            <p>Una nuova generazione. Una nuova cultura automobilistica.</p>
            <Button onClick={() => go("news")}>Discover GEN C</Button>
          </div>
        </div>
      </section>

      <section className="refined-stories">
        {stories.map((story, index) => (
          <article className={index % 2 ? "reverse" : ""} key={story.title}>
            <img src={story.image} alt="" />
            <div>
              <span>0{index + 1}</span>
              <h2>{story.title}</h2>
              <p>{story.copy}</p>
            </div>
          </article>
        ))}
      </section>

      <section className="refined-upcoming">
        <div>
          <span>NEXT / GEN C</span>
          <h2>UPCOMING.</h2>
        </div>
        <div className="refined-event-list">
          {upcoming.map((event) => (
            <button onClick={() => go("calendar")} key={event.title}>
              <LevelTag level={event.level as Level} />
              <h3>{event.title}</h3>
              <span>{event.date}</span>
              <span>{event.location}</span>
              <Arrow />
            </button>
          ))}
        </div>
        <Button variant="outline" onClick={() => go("calendar")}>
          View calendar
        </Button>
      </section>

      <section className="refined-join">
        <span>GEN C / MILANO</span>
        <h2>
          DON'T JUST
          <br />
          WATCH IT. <em>LIVE IT.</em>
        </h2>
        <Button onClick={() => go("membership")}>Join GEN C</Button>
      </section>
    </>
  );
}

function CalendarPage() {
  const [level, setLevel] = useState(0);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState<CalendarEvent | null>(null);
  const today = useMemo(() => {
    const date = new Date();
    date.setHours(0, 0, 0, 0);
    return date;
  }, []);
  const chronologicalEvents = useMemo(
    () =>
      [...events]
        .filter((event) => new Date(`${event.end || event.start}T23:59:59`) >= today)
        .sort((a, b) => a.start.localeCompare(b.start)),
    [today],
  );
  const getCategory = (event: CalendarEvent) => {
    if (event.title.includes("Sim Racing")) return "SIM RACING";
    if (event.title.includes("Meet")) return "MEET";
    if (event.title.includes("Exhibition")) return "EXHIBITION";
    if (event.title.includes("Design Lab") || event.title.includes("Garage")) return "WORKSHOP";
    if (
      event.title.includes("Pit Lane") ||
      event.title.includes("Hot Lap") ||
      event.title.includes("Guida Sicura")
    )
      return "TRACK EXPERIENCE";
    if (event.title.includes("Party") || event.title.includes("PolimiRun")) return "COMMUNITY";
    return event.category.toUpperCase();
  };

  const getDescription = (event: CalendarEvent) => {
    const category = getCategory(event);
    if (category === "SIM RACING")
      return "Una sessione competitiva dedicata alla nuova generazione del motorsport digitale.";
    if (category === "EXHIBITION")
      return "Automotive culture, design e storia raccontati attraverso una mostra GEN C.";
    if (category === "TRACK EXPERIENCE")
      return "Accesso ravvicinato alla pista, alla performance e alla cultura racing.";
    if (category === "MEET")
      return "Auto, persone e nuove connessioni: il punto d'incontro della community GEN C.";
    return "Un'esperienza GEN C costruita per condividere cultura, creatività e passione automotive.";
  };

  const categories = Array.from(new Set(chronologicalEvents.map(getCategory))).sort();
  const normalizedQuery = query.trim().toLowerCase();
  const filtered = chronologicalEvents.filter((event) => {
    const eventCategory = getCategory(event);
    return (
      (!level || event.level === level) &&
      (category === "All" || eventCategory === category) &&
      (!normalizedQuery ||
        `${event.title} ${eventCategory} ${event.location} ${getDescription(event)}`
          .toLowerCase()
          .includes(normalizedQuery))
    );
  });
  const monthKeys = Array.from(new Set(filtered.map((event) => event.start.slice(0, 7))));

  if (selected) {
    return (
      <main className="archive-detail calendar-detail-minimal">
        <button className="archive-back" onClick={() => setSelected(null)}>
          ← BACK TO CALENDAR
        </button>
        <header className="archive-detail-header">
          <div>
            <div className="calendar-detail-labels">
              <span>{getCategory(selected)}</span>
              <LevelTag level={selected.level} />
            </div>
            <h1>{selected.title}</h1>
          </div>
          <dl>
            <div>
              <dt>DATE / TIME</dt>
              <dd>{selected.date} · TIME TBA</dd>
            </div>
            <div>
              <dt>LOCATION</dt>
              <dd>{selected.location}</dd>
            </div>
          </dl>
        </header>

        <figure className="archive-detail-lead">
          <img src={selected.image} alt={selected.title} />
        </figure>

        <section className="archive-detail-intro calendar-detail-intro">
          <span>THE SESSION</span>
          <p>{getDescription(selected)}</p>
        </section>

        <section className="calendar-detail-access">
          <div>
            <span>ACCESS LEVEL</span>
            <LevelTag level={selected.level} />
            <p>
              LEVEL 0{selected.level} · {levelInfo[selected.level].name}
            </p>
          </div>
          <div>
            <span>BOOKING STATUS</span>
            {selected.registrationOpen ? (
              <Button>Book your spot</Button>
            ) : (
              <button className="event-booking-disabled" disabled>
                BOOKING TBA
              </button>
            )}
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="archive-page calendar-page-minimal">
      <section className="archive-intro calendar-intro">
        <div>
          <span>GEN C / SEASON 2027</span>
          <h1>THE CALENDAR.</h1>
          <h2>EVERY EVENT. EVERY EXPERIENCE. ONE SEASON.</h2>
          <p>Explore the complete GEN C programme and find your next session with the crew.</p>
        </div>
        <img src={calendarHeroImage} alt="" />
      </section>

      <section className="archive-tools calendar-tools" aria-label="Calendar search and filters">
        <div className="archive-search">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="11" cy="11" r="6.5" />
            <path d="m16 16 4 4" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search events, experiences or locations..."
            aria-label="Search the calendar"
          />
          {query && <button onClick={() => setQuery("")}>CLEAR</button>}
        </div>
        <div className="archive-filter-row">
          <div className="archive-category-filters calendar-level-filters-minimal">
            {[0, 1, 2, 3].map((item) => (
              <button
                className={level === item ? "active" : ""}
                onClick={() => setLevel(item)}
                key={item}
              >
                {item === 0 ? "ALL LEVELS" : `LEVEL 0${item}`}
              </button>
            ))}
          </div>
          <label>
            <span>CATEGORY</span>
            <select value={category} onChange={(event) => setCategory(event.target.value)}>
              <option value="All">ALL CATEGORIES</option>
              {categories.map((item) => (
                <option value={item} key={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
        </div>
      </section>

      <section className="archive-index calendar-index">
        {monthKeys.length === 0 ? (
          <div className="archive-empty">
            <h2>NO SESSIONS FOUND.</h2>
            <p>Try a different search, level or category.</p>
            <button
              onClick={() => {
                setQuery("");
                setLevel(0);
                setCategory("All");
              }}
            >
              RESET FILTERS
            </button>
          </div>
        ) : (
          monthKeys.map((monthKey) => {
            const monthLabel = new Intl.DateTimeFormat("en", { month: "long" })
              .format(new Date(`${monthKey}-01T12:00:00`))
              .toUpperCase();
            const monthEvents = filtered.filter((event) => event.start.startsWith(monthKey));
            return (
              <section className="archive-year calendar-month-minimal" key={monthKey}>
                <header>
                  <h2>{monthLabel}</h2>
                  <span>{monthKey.replace("-", " / ")}</span>
                  <b>{String(monthEvents.length).padStart(2, "0")} SESSIONS</b>
                </header>
                <div className="calendar-card-grid">
                  {monthEvents.map((event) => (
                    <button
                      className={`calendar-archive-card l${event.level}`}
                      key={`${event.start}-${event.level}-${event.title}`}
                      onClick={() => setSelected(event)}
                    >
                      <img src={event.image} alt="" />
                      <div>
                        <div className="calendar-card-meta">
                          <span>{getCategory(event)}</span>
                          <LevelTag level={event.level} />
                        </div>
                        <span className="calendar-card-date">{event.date}</span>
                        <h3>{event.title}</h3>
                        <p className="calendar-card-description">{getDescription(event)}</p>
                        <p className="calendar-card-location">
                          <Pin /> {event.location}
                        </p>
                        <b>
                          {event.registrationOpen ? "BOOK YOUR SPOT" : "VIEW EVENT"} <Arrow />
                        </b>
                      </div>
                    </button>
                  ))}
                </div>
              </section>
            );
          })
        )}
      </section>

      <footer className="archive-footer calendar-footer-minimal">
        <h2>FIND YOUR DRIVE. JOIN THE CREW.</h2>
        <span>GEN C · ACM MILANO</span>
      </footer>
    </main>
  );
}

function NewsPage() {
  const [articles, setArticles] = useState<NewsArticle[]>(initialNewsArticles);
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"ALL NEWS" | NewsCategory>("ALL NEWS");
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);
  const [adminOpen, setAdminOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [formTitle, setFormTitle] = useState("");
  const [formCategory, setFormCategory] = useState<NewsCategory>("AUTOMOTIVE");
  const [formDate, setFormDate] = useState("2027-02-15");
  const [formExcerpt, setFormExcerpt] = useState("");
  const [formContent, setFormContent] = useState("");
  const [formImage, setFormImage] = useState<string>(homeCountachImage);
  const [formFeatured, setFormFeatured] = useState(false);

  const sortedArticles = useMemo(
    () => [...articles].sort((a, b) => b.date.localeCompare(a.date)),
    [articles],
  );

  const genCUpdates = useMemo(
    () => sortedArticles.filter((item) => item.category === "GEN C UPDATES"),
    [sortedArticles],
  );

  const normalizedQuery = query.trim().toLowerCase();

  const filteredArticles = useMemo(
    () =>
      sortedArticles.filter((article) => {
        const matchesCategory =
          selectedCategory === "ALL NEWS" || article.category === selectedCategory;
        const matchesQuery =
          !normalizedQuery ||
          `${article.title} ${article.category} ${article.excerpt} ${article.content.join(" ")}`
            .toLowerCase()
            .includes(normalizedQuery);
        return matchesCategory && matchesQuery;
      }),
    [normalizedQuery, selectedCategory, sortedArticles],
  );

  const formatNewsDate = (date: string) =>
    new Intl.DateTimeFormat("en", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    })
      .format(new Date(`${date}T12:00:00`))
      .toUpperCase();

  const resetForm = () => {
    setEditingId(null);
    setFormTitle("");
    setFormCategory("AUTOMOTIVE");
    setFormDate("2027-02-15");
    setFormExcerpt("");
    setFormContent("");
    setFormImage(homeCountachImage);
    setFormFeatured(false);
  };

  const openCreateForm = () => {
    resetForm();
    setAdminOpen(true);
  };

  const openEditForm = (article: NewsArticle) => {
    setEditingId(article.id);
    setFormTitle(article.title);
    setFormCategory(article.category);
    setFormDate(article.date);
    setFormExcerpt(article.excerpt);
    setFormContent(article.content.join("\n\n"));
    setFormImage(article.image);
    setFormFeatured(Boolean(article.featured));
    setAdminOpen(true);
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setFormImage(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveArticle = (event: React.FormEvent) => {
    event.preventDefault();
    if (!formTitle.trim()) return;

    const paragraphs = formContent
      .split(/\n\s*\n/)
      .map((paragraph) => paragraph.trim())
      .filter(Boolean);

    const payload: NewsArticle = {
      id: editingId || `${formTitle.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now()}`,
      title: formTitle.trim().toUpperCase(),
      category: formCategory,
      date: formDate || "2027-01-01",
      excerpt:
        formExcerpt.trim() ||
        paragraphs[0] ||
        "Demo editorial story for the GEN C digital magazine.",
      content:
        paragraphs.length > 0
          ? paragraphs
          : [
              formExcerpt.trim() ||
                "Demo editorial story created in the GEN C News prototype manager.",
            ],
      image: formImage || homeCountachImage,
      gallery: [formImage || homeCountachImage, carDesignImage, meetImage],
      featured: formFeatured,
      isDemo: !editingId,
    };

    setArticles((prev) => {
      const updatedBase = formFeatured
        ? prev.map((item) => ({ ...item, featured: false }))
        : prev;

      if (editingId) {
        return updatedBase.map((item) => (item.id === editingId ? payload : item));
      }
      return [payload, ...updatedBase];
    });

    if (selectedArticle?.id === editingId) {
      setSelectedArticle(payload);
    }

    setAdminOpen(false);
    resetForm();
  };

  const handleDeleteArticle = (id: string) => {
    setArticles((prev) => prev.filter((item) => item.id !== id));
    if (selectedArticle?.id === id) {
      setSelectedArticle(null);
    }
    if (editingId === id) {
      resetForm();
    }
  };

  if (selectedArticle) {
    const related = sortedArticles
      .filter((item) => item.id !== selectedArticle.id)
      .slice(0, 3);

    return (
      <main className="archive-detail news-detail-aligned">
        <button className="archive-back" onClick={() => setSelectedArticle(null)}>
          ← BACK TO NEWS
        </button>

        <header className="archive-detail-header">
          <div>
            <span>
              {selectedArticle.category}
              {selectedArticle.isDemo ? " · DEMO STORY" : ""}
            </span>
            <h1>{selectedArticle.title}</h1>
          </div>
          <dl>
            <div>
              <dt>PUBLISHED</dt>
              <dd>{formatNewsDate(selectedArticle.date)}</dd>
            </div>
            <div>
              <dt>SECTION</dt>
              <dd>GEN C MAGAZINE · {selectedArticle.category}</dd>
            </div>
          </dl>
        </header>

        <figure className="archive-detail-lead">
          <img src={selectedArticle.image} alt={selectedArticle.title} />
        </figure>

        <section className="archive-detail-intro">
          <span>LEAD</span>
          <p>{selectedArticle.excerpt}</p>
        </section>

        <section className="news-detail-body">
          {selectedArticle.content.map((paragraph, index) => (
            <p key={`${selectedArticle.id}-p-${index}`}>{paragraph}</p>
          ))}
        </section>

        {selectedArticle.gallery.length > 0 && (
          <section className="archive-gallery">
            <div className="archive-section-label">
              <span>ADDITIONAL PHOTOGRAPHS</span>
              <b>{String(selectedArticle.gallery.length).padStart(2, "0")} FRAMES</b>
            </div>
            <div>
              {selectedArticle.gallery.map((photo, index) => (
                <figure key={`${selectedArticle.id}-g-${index}`}>
                  <img src={photo} alt={`${selectedArticle.title}, frame ${index + 1}`} />
                </figure>
              ))}
            </div>
          </section>
        )}

        {related.length > 0 && (
          <section className="archive-related">
            <div className="archive-section-label">
              <span>RELATED ARTICLES</span>
              <b>LATEST DISPATCHES</b>
            </div>
            <div>
              {related.map((item) => (
                <button key={item.id} onClick={() => setSelectedArticle(item)}>
                  <img src={item.image} alt="" />
                  <span>
                    {item.category} / {formatNewsDate(item.date)}
                  </span>
                  <h3>{item.title}</h3>
                </button>
              ))}
            </div>
          </section>
        )}
      </main>
    );
  }

  return (
    <main className="archive-page news-page-aligned">
      <section className="archive-intro">
        <div>
          <span>GEN C / MAGAZINE</span>
          <h1>THE NEWS.</h1>
          <h2>AUTOMOTIVE CULTURE · MOTORSPORT · STORIES.</h2>
          <p>
            New cars, motorsport dispatches, design notes and updates from the GEN C community.
          </p>
        </div>
        <img src={homeCountachImage} alt="GEN C editorial cover" />
      </section>

      <section className="archive-tools calendar-tools" aria-label="News search and category filters">
        <div className="archive-search">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="11" cy="11" r="6.5" />
            <path d="m16 16 4 4" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search news by title, topic or editorial content..."
            aria-label="Search news"
          />
          {query && <button onClick={() => setQuery("")}>CLEAR</button>}
          <button
            type="button"
            className="news-search-manage"
            onClick={() => (adminOpen ? setAdminOpen(false) : openCreateForm())}
          >
            {adminOpen ? "CLOSE EDITOR" : "+ NEW ARTICLE"}
          </button>
        </div>

        <div className="archive-filter-row">
          <div className="archive-category-filters calendar-level-filters-minimal">
            {(["ALL NEWS", ...newsCategories] as const).map((cat) => (
              <button
                className={selectedCategory === cat ? "active" : ""}
                onClick={() => setSelectedCategory(cat)}
                key={cat}
              >
                {cat}
              </button>
            ))}
          </div>
          <label>
            <span>NEWEST FIRST</span>
          </label>
        </div>
      </section>

      {adminOpen && (
        <section className="news-admin-panel" aria-label="News article manager">
          <div className="archive-section-label">
            <span>{editingId ? "EDIT ARTICLE" : "CREATE NEW ARTICLE"}</span>
            <b>LOCAL DEMO EDITOR</b>
          </div>

          <form className="news-admin-form" onSubmit={handleSaveArticle}>
            <div className="news-form-grid">
              <label>
                HEADLINE
                <input
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  placeholder="Enter article headline..."
                  required
                />
              </label>

              <label>
                CATEGORY
                <select
                  value={formCategory}
                  onChange={(e) => setFormCategory(e.target.value as NewsCategory)}
                >
                  {newsCategories.map((cat) => (
                    <option value={cat} key={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                PUBLICATION DATE
                <input
                  type="date"
                  value={formDate}
                  onChange={(e) => setFormDate(e.target.value)}
                  required
                />
              </label>

              <label>
                COVER IMAGE UPLOAD
                <input type="file" accept="image/*" onChange={handleImageUpload} />
              </label>

              <label className="full">
                SHORT SUMMARY / EXCERPT
                <input
                  value={formExcerpt}
                  onChange={(e) => setFormExcerpt(e.target.value)}
                  placeholder="Short introductory text..."
                />
              </label>

              <label className="full">
                EDITORIAL BODY (SEPARATE PARAGRAPHS WITH A BLANK LINE)
                <textarea
                  value={formContent}
                  onChange={(e) => setFormContent(e.target.value)}
                  placeholder="Write the main editorial article content..."
                />
              </label>
            </div>

            <div className="news-form-footer">
              <label className="news-featured-check">
                <input
                  type="checkbox"
                  checked={formFeatured}
                  onChange={(e) => setFormFeatured(e.target.checked)}
                />
                <span>HIGHLIGHT ARTICLE</span>
              </label>

              <div className="news-form-buttons">
                <button
                  type="button"
                  className="news-secondary-btn"
                  onClick={() => {
                    resetForm();
                    setAdminOpen(false);
                  }}
                >
                  CANCEL
                </button>
                <Button type="submit">{editingId ? "Save changes" : "Publish article"}</Button>
              </div>
            </div>
          </form>

          <div className="news-admin-list">
            {sortedArticles.map((item) => (
              <div className="news-admin-row" key={item.id}>
                <div>
                  <span>
                    {item.category} · {formatNewsDate(item.date)}
                  </span>
                  <strong>{item.title}</strong>
                </div>
                <div className="news-admin-row-actions">
                  <button type="button" onClick={() => openEditForm(item)}>
                    EDIT
                  </button>
                  <button
                    type="button"
                    className="danger"
                    onClick={() => handleDeleteArticle(item.id)}
                  >
                    DELETE
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="archive-index calendar-index">
        {filteredArticles.length === 0 ? (
          <div className="archive-empty">
            <h2>NO STORIES FOUND.</h2>
            <p>Try a different search query or category filter.</p>
            <button
              onClick={() => {
                setQuery("");
                setSelectedCategory("ALL NEWS");
              }}
            >
              RESET FILTERS
            </button>
          </div>
        ) : (
          <section className="archive-year">
            <header>
              <h2>LATEST NEWS</h2>
              <span>{selectedCategory} · CHRONOLOGICAL</span>
              <b>{String(filteredArticles.length).padStart(2, "0")} ARTICLES</b>
            </header>

            <div className="calendar-card-grid">
              {filteredArticles.map((article) => (
                <article className="calendar-archive-card news-aligned-card" key={article.id}>
                  <img src={article.image} alt={article.title} />
                  <div>
                    <div className="calendar-card-meta">
                      <span>{article.category}</span>
                      <span>{article.isDemo ? "DEMO" : "EDITORIAL"}</span>
                    </div>
                    <span className="calendar-card-date">{formatNewsDate(article.date)}</span>
                    <h3>{article.title}</h3>
                    <p className="news-card-summary">{article.excerpt}</p>
                    <button
                      type="button"
                      className="news-card-cta"
                      onClick={() => setSelectedArticle(article)}
                    >
                      <span>LEGGI DI PIÙ</span>
                      <Arrow />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {genCUpdates.length > 0 && (
          <section className="archive-year news-updates-section">
            <header>
              <h2>GEN C UPDATES</h2>
              <span>COMMUNITY · BOOKING · DROPS · MEMBERSHIP</span>
              <b>{String(genCUpdates.length).padStart(2, "0")} UPDATES</b>
            </header>

            <div className="calendar-card-grid">
              {genCUpdates.map((update) => (
                <article className="calendar-archive-card news-aligned-card" key={`upd-${update.id}`}>
                  <img src={update.image} alt={update.title} />
                  <div>
                    <div className="calendar-card-meta">
                      <span>{update.category}</span>
                      <span>UPDATE</span>
                    </div>
                    <span className="calendar-card-date">{formatNewsDate(update.date)}</span>
                    <h3>{update.title}</h3>
                    <p className="news-card-summary">{update.excerpt}</p>
                    <button
                      type="button"
                      className="news-card-cta"
                      onClick={() => setSelectedArticle(update)}
                    >
                      <span>LEGGI DI PIÙ</span>
                      <Arrow />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </section>

      <footer className="archive-footer">
        <h2>GEN C MAGAZINE · GENERAZIONE COUNTACH.</h2>
        <span>GEN C · ACM MILANO</span>
      </footer>
    </main>
  );
}

function ExhibitionPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<ArchiveCategory | "All">("All");
  const [year, setYear] = useState("All");
  const [selected, setSelected] = useState<ArchiveEntry | null>(null);
  const categoryFilters: (ArchiveCategory | "All")[] = [
    "All",
    "Events",
    "Exhibitions",
    "Garage Sessions",
    "Collectors Talks",
    "Community",
  ];

  const filteredEntries = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return [...archiveEntries]
      .filter((entry) => category === "All" || entry.category === category)
      .filter((entry) => year === "All" || entry.date.startsWith(year))
      .filter(
        (entry) =>
          !normalizedQuery ||
          `${entry.title} ${entry.summary} ${entry.description} ${entry.category} ${entry.location}`
            .toLowerCase()
            .includes(normalizedQuery),
      )
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [category, query, year]);

  const formatArchiveDate = (date: string) =>
    new Intl.DateTimeFormat("en", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    })
      .format(new Date(`${date}T12:00:00`))
      .toUpperCase();

  if (selected) {
    const related = archiveEntries
      .filter(
        (entry) =>
          entry.id !== selected.id &&
          (entry.category === selected.category ||
            entry.date.slice(0, 4) === selected.date.slice(0, 4)),
      )
      .slice(0, 3);

    return (
      <main className="archive-detail">
        <button className="archive-back" onClick={() => setSelected(null)}>
          ← BACK TO ARCHIVE
        </button>
        <header className="archive-detail-header">
          <div>
            <span>{selected.category}</span>
            <h1>{selected.title}</h1>
          </div>
          <dl>
            <div>
              <dt>DATE</dt>
              <dd>{formatArchiveDate(selected.date)}</dd>
            </div>
            <div>
              <dt>LOCATION</dt>
              <dd>{selected.location}</dd>
            </div>
          </dl>
        </header>

        <figure className="archive-detail-lead">
          <img src={selected.image} alt={selected.title} />
        </figure>

        <section className="archive-detail-intro">
          <span>THE STORY</span>
          <p>{selected.description}</p>
        </section>

        <section className="archive-gallery">
          <div className="archive-section-label">
            <span>GALLERY</span>
            <b>{String(selected.gallery.length).padStart(2, "0")} IMAGES</b>
          </div>
          <div>
            {selected.gallery.map((image, index) => (
              <figure key={`${selected.id}-${index}`}>
                <img src={image} alt={`${selected.title}, archive image ${index + 1}`} />
              </figure>
            ))}
          </div>
        </section>

        {related.length > 0 && (
          <section className="archive-related">
            <div className="archive-section-label">
              <span>RELATED STORIES</span>
            </div>
            <div>
              {related.map((entry) => (
                <button key={entry.id} onClick={() => setSelected(entry)}>
                  <img src={entry.image} alt="" />
                  <span>{entry.category}</span>
                  <h3>{entry.title}</h3>
                </button>
              ))}
            </div>
          </section>
        )}
      </main>
    );
  }

  return (
    <main className="archive-page">
      <section className="archive-intro">
        <div>
          <span>GEN C / DIGITAL MEMORY</span>
          <h1>THE ARCHIVE.</h1>
          <h2>EVERY SESSION. EVERY STORY. EVERY MOMENT.</h2>
          <p>Explore the moments, experiences and stories that define the GEN C community.</p>
        </div>
        <img src={homeCountachImage} alt="" />
      </section>

      <section className="archive-tools" aria-label="Archive search and filters">
        <div className="archive-search">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="11" cy="11" r="6.5" />
            <path d="m16 16 4 4" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search events, collections, cars or moments..."
            aria-label="Search the archive"
          />
          {query && <button onClick={() => setQuery("")}>CLEAR</button>}
        </div>
        <div className="archive-filter-row">
          <div className="archive-category-filters">
            {categoryFilters.map((item) => (
              <button
                className={category === item ? "active" : ""}
                onClick={() => setCategory(item)}
                key={item}
              >
                {item.toUpperCase()}
              </button>
            ))}
          </div>
          <label>
            <span>SEASON</span>
            <select value={year} onChange={(event) => setYear(event.target.value)}>
              <option value="All">ALL YEARS</option>
              <option value="2027">2027</option>
              <option value="2026">2026</option>
            </select>
          </label>
        </div>
      </section>

      {query === "" && category === "All" && year === "All" && (
        <section className="archive-featured">
          <div className="archive-section-label">
            <span>FROM THE ARCHIVE</span>
            <b>SELECTED STORIES</b>
          </div>
          <div>
            {archiveEntries
              .filter((entry) => entry.featured)
              .map((entry) => (
                <button key={entry.id} onClick={() => setSelected(entry)}>
                  <img src={entry.image} alt="" />
                  <div>
                    <span>
                      {entry.category} / {formatArchiveDate(entry.date)}
                    </span>
                    <h3>{entry.title}</h3>
                    <p>{entry.summary}</p>
                  </div>
                </button>
              ))}
          </div>
        </section>
      )}

      <section className="archive-index">
        {filteredEntries.length === 0 ? (
          <div className="archive-empty">
            <h2>NO STORIES FOUND.</h2>
            <p>Try a different search, category or season.</p>
            <button
              onClick={() => {
                setQuery("");
                setCategory("All");
                setYear("All");
              }}
            >
              RESET FILTERS
            </button>
          </div>
        ) : (
          ["2027", "2026"].map((entryYear) => {
            const yearEntries = filteredEntries.filter((entry) =>
              entry.date.startsWith(entryYear),
            );
            if (yearEntries.length === 0) return null;

            return (
              <section className="archive-year" key={entryYear}>
                <header>
                  <h2>{entryYear}</h2>
                  <span>{entryYear === "2027" ? "SEASON ONE" : "PREVIOUS SEASONS"}</span>
                  <b>{String(yearEntries.length).padStart(2, "0")} STORIES</b>
                </header>
                <div className="archive-grid">
                  {yearEntries.map((entry) => (
                    <button
                      className="archive-card"
                      key={entry.id}
                      onClick={() => setSelected(entry)}
                    >
                      <img src={entry.image} alt="" />
                      <div>
                        <span>
                          {entry.category} / {formatArchiveDate(entry.date)}
                        </span>
                        <h3>{entry.title}</h3>
                        <p>{entry.summary}</p>
                        <b>
                          VIEW STORY <Arrow />
                        </b>
                      </div>
                    </button>
                  ))}
                </div>
              </section>
            );
          })
        )}
      </section>

      <footer className="archive-footer">
        <h2>THE MOMENTS THAT MAKE THE CREW.</h2>
        <span>GEN C · ACM MILANO</span>
      </footer>
    </main>
  );
}

function ContestPage() {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"ALL" | Contest["status"]>("ALL");
  const [categoryFilter, setCategoryFilter] = useState<"All" | ContestCategory>("All");
  const [detail, setDetail] = useState<Contest | null>(null);
  const [submissionOpen, setSubmissionOpen] = useState(false);

  const categories = useMemo(
    () => Array.from(new Set(contests.map((item) => item.category))).sort(),
    [],
  );

  const normalizedQuery = query.trim().toLowerCase();
  const filteredContests = useMemo(
    () =>
      contests.filter((contest) => {
        const matchesStatus = statusFilter === "ALL" || contest.status === statusFilter;
        const matchesCategory = categoryFilter === "All" || contest.category === categoryFilter;
        const matchesQuery =
          !normalizedQuery ||
          `${contest.title} ${contest.category} ${contest.status} ${contest.description}`
            .toLowerCase()
            .includes(normalizedQuery);
        return matchesStatus && matchesCategory && matchesQuery;
      }),
    [categoryFilter, normalizedQuery, statusFilter],
  );

  const featuredContests = useMemo(
    () => contests.filter((contest) => contest.status === "OPEN").slice(0, 2),
    [],
  );

  if (detail) {
    const related = contests
      .filter((item) => item.id !== detail.id)
      .slice(0, 3);

    return (
      <>
        <main className="archive-detail contest-detail-aligned">
          <button
            className="archive-back"
            onClick={() => {
              setDetail(null);
              setSubmissionOpen(false);
            }}
          >
            ← ALL CONTESTS
          </button>

          <header className="archive-detail-header">
            <div>
              <span>
                {detail.status} / {detail.category}
              </span>
              <h1>{detail.title}</h1>
            </div>
            <dl>
              <div>
                <dt>DEADLINE</dt>
                <dd>TO BE ANNOUNCED / DEMO</dd>
              </div>
              <div>
                <dt>BRIEF & JURY</dt>
                <dd>PROTOTYPE BRIEF · JURY TBA</dd>
              </div>
            </dl>
          </header>

          <figure className="archive-detail-lead">
            <img src={detail.image} alt={detail.title} />
          </figure>

          <section className="archive-detail-intro">
            <span>THE BRIEF</span>
            <p>{detail.description}</p>
          </section>

          <section className="calendar-detail-access">
            <div>
              <span>SUBMISSION STATUS</span>
              <p>{detail.status} · {detail.category.toUpperCase()}</p>
            </div>
            <div>
              <span>PARTICIPATION</span>
              <Button onClick={() => setSubmissionOpen(true)}>Submit your project</Button>
            </div>
          </section>

          {related.length > 0 && (
            <section className="archive-related">
              <div className="archive-section-label">
                <span>OTHER OPEN CALLS</span>
                <b>{String(related.length).padStart(2, "0")} CONTESTS</b>
              </div>
              <div>
                {related.map((item) => (
                  <button key={item.id} onClick={() => setDetail(item)}>
                    <img src={item.image} alt="" />
                    <span>
                      {item.category} / {item.status}
                    </span>
                    <h3>{item.title}</h3>
                  </button>
                ))}
              </div>
            </section>
          )}
        </main>
        {submissionOpen && <SubmissionNotice onClose={() => setSubmissionOpen(false)} />}
      </>
    );
  }

  return (
    <>
      <main className="archive-page contest-page-aligned">
        <section className="archive-intro">
          <div>
            <span>GEN C / OPEN CALLS</span>
            <h1>THE CONTESTS.</h1>
            <h2>YOUR VISION. YOUR GENERATION.</h2>
            <p>
              Gen C gives a voice to the next generation of creative minds across photography,
              design, video and visual culture.
            </p>
          </div>
          <img src={contestPhotographyImage} alt="Automotive photographer at work" />
        </section>

        <section className="archive-tools" aria-label="Contest search and filters">
          <div className="archive-search">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="11" cy="11" r="6.5" />
              <path d="m16 16 4 4" />
            </svg>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search contests, disciplines or briefs..."
              aria-label="Search contests"
            />
            {query && <button onClick={() => setQuery("")}>CLEAR</button>}
          </div>

          <div className="archive-filter-row">
            <div className="archive-category-filters">
              {(["ALL", "OPEN", "COMING SOON", "CLOSED"] as const).map((status) => (
                <button
                  className={statusFilter === status ? "active" : ""}
                  onClick={() => setStatusFilter(status)}
                  key={status}
                >
                  {status === "ALL" ? "ALL STATUS" : status}
                </button>
              ))}
            </div>
            <label>
              <span>CATEGORY</span>
              <select
                value={categoryFilter}
                onChange={(event) => setCategoryFilter(event.target.value as "All" | ContestCategory)}
              >
                <option value="All">ALL CATEGORIES</option>
                {categories.map((item) => (
                  <option value={item} key={item}>
                    {item.toUpperCase()}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </section>



        <section className="archive-index">
          {filteredContests.length === 0 ? (
            <div className="archive-empty">
              <h2>NO CONTESTS FOUND.</h2>
              <p>Try a different search, status or category.</p>
              <button
                onClick={() => {
                  setQuery("");
                  setStatusFilter("ALL");
                  setCategoryFilter("All");
                }}
              >
                RESET FILTERS
              </button>
            </div>
          ) : (
            <section className="archive-year">
              <header>
                <h2>OPEN CALLS</h2>
                <span>SEASON 2027</span>
                <b>{String(filteredContests.length).padStart(2, "0")} CONTESTS</b>
              </header>
              <div className="archive-grid">
                {filteredContests.map((contest) => (
                  <button
                    className={`archive-card contest-aligned-card status-${contest.status
                      .toLowerCase()
                      .replace(/\s+/g, "-")}`}
                    key={contest.id}
                    onClick={() => setDetail(contest)}
                  >
                    <img src={contest.image} alt="" />
                    <div>
                      <span className="contest-card-top-meta">
                        {contest.category} · <strong>{contest.status}</strong>
                      </span>
                      <h3>{contest.title}</h3>
                      <p>{contest.description}</p>
                      <b>
                        VIEW CONTEST <Arrow />
                      </b>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          )}
        </section>

        <footer className="archive-footer">
          <h2>SUBMIT YOUR VISION. SHAPE THE CREW.</h2>
          <span>GEN C · ACM MILANO</span>
        </footer>
      </main>
      {submissionOpen && <SubmissionNotice onClose={() => setSubmissionOpen(false)} />}
    </>
  );
}

function SubmissionNotice({ onClose }: { onClose: () => void }) {
  return (
    <div className="submission-modal" role="dialog" aria-modal="true">
      <button
        className="modal-backdrop"
        onClick={onClose}
        aria-label="Close submission prototype"
      />
      <div>
        <button onClick={onClose}>CLOSE ×</button>
        <span>SUBMISSION PROTOTYPE</span>
        <h2>YOUR IDEA STARTS HERE.</h2>
        <p>No files or personal data are collected. Final brief and deadline are still TBA.</p>
        <Button onClick={onClose}>Return to contest</Button>
      </div>
    </div>
  );
}

function GarageProductCard({
  product,
  onOpen,
}: {
  product: Product;
  onOpen: (product: Product) => void;
}) {
  return (
    <article
      className={`garage-product-card ${product.category === "Limited Editions" ? "limited" : ""}`}
    >
      <button onClick={() => onOpen(product)} aria-label={`View ${product.name}`}>
        <img src={product.image} alt={product.name} />
        <img src={product.alternateImage} alt="" />
        <div className="garage-product-shade" />
        <div className="garage-product-top">
          <span>{product.category}</span>
          {product.badge && <b>{product.badge}</b>}
        </div>
        <div className="garage-product-copy">
          <div>
            <h3>{product.name}</h3>
            <p>€{product.price}</p>
          </div>
          <span aria-hidden="true">
            <Arrow />
          </span>
        </div>
      </button>
    </article>
  );
}

function ShopPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"All" | ShopCategory>("All");
  const [crewFilter, setCrewFilter] = useState<0 | Level>(0);
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc">("featured");
  const [detail, setDetail] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState<Record<string, number>>({});
  const [selectedSize, setSelectedSize] = useState("M");
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);

  const normalizedQuery = query.trim().toLowerCase();

  const visibleProducts = useMemo(() => {
    const base = shopProducts.filter((product) => {
      const matchesCategory = category === "All" || product.category === category;
      const matchesCrew = !crewFilter || product.crewLevel === crewFilter;
      const matchesQuery =
        !normalizedQuery ||
        `${product.name} ${product.category} ${product.description} ${product.badge || ""}`
          .toLowerCase()
          .includes(normalizedQuery);
      return matchesCategory && matchesCrew && matchesQuery;
    });

    if (sortBy === "price-asc") return [...base].sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") return [...base].sort((a, b) => b.price - a.price);
    return base;
  }, [category, crewFilter, normalizedQuery, sortBy]);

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
    setSelectedSize(product.sizes?.[2] || product.sizes?.[0] || "");
    setSelectedColor(product.colors?.[0] || "");
    setQuantity(1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const relatedProducts = detail
    ? shopProducts
        .filter((product) => product.id !== detail.id && product.category === detail.category)
        .slice(0, 3)
    : [];

  const isDefaultFilterState =
    query === "" && category === "All" && crewFilter === 0 && sortBy === "featured";

  return (
    <>
      {!detail ? (
        <main className="archive-page shop-page-aligned">
          <section className="archive-intro">
            <div>
              <span>GEN C / OFFICIAL COLLECTION</span>
              <h1>THE GARAGE.</h1>
              <h2>GEAR UP. REPRESENT THE CREW.</h2>
              <p>
                Explore official apparel, pit-lane accessories, collectibles and limited concept
                editions built around GEN C culture.
              </p>
            </div>
            <img src={shopGarageHeroImage} alt="GEN C motorsport apparel in a dark pit garage" />
          </section>

          <section className="archive-tools shop-tools-aligned" aria-label="Shop search and filters">
            <div className="archive-search">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="11" cy="11" r="6.5" />
                <path d="m16 16 4 4" />
              </svg>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search pieces, editions, accessories or collectibles..."
                aria-label="Search the shop"
              />
              {query && <button onClick={() => setQuery("")}>CLEAR</button>}
            </div>

            <div className="archive-filter-row">
              <div className="archive-category-filters">
                {(["All", "Apparel", "Accessories", "Collectibles", "Limited Editions"] as const).map(
                  (item) => (
                    <button
                      className={category === item ? "active" : ""}
                      onClick={() => setCategory(item)}
                      key={item}
                    >
                      {item === "All" ? "ALL PRODUCTS" : item.toUpperCase()}
                    </button>
                  ),
                )}
              </div>

              <div className="shop-filter-selects">
                <label>
                  <span>CREW LEVEL</span>
                  <select
                    value={crewFilter}
                    onChange={(event) => setCrewFilter(Number(event.target.value) as 0 | Level)}
                  >
                    <option value={0}>ALL LEVELS</option>
                    <option value={1}>LEVEL 01</option>
                    <option value={2}>LEVEL 02</option>
                    <option value={3}>LEVEL 03</option>
                  </select>
                </label>

                <label>
                  <span>SORT</span>
                  <select
                    value={sortBy}
                    onChange={(event) =>
                      setSortBy(event.target.value as "featured" | "price-asc" | "price-desc")
                    }
                  >
                    <option value="featured">FEATURED</option>
                    <option value="price-asc">PRICE: LOW TO HIGH</option>
                    <option value="price-desc">PRICE: HIGH TO LOW</option>
                  </select>
                </label>

                <button className="garage-cart-trigger" onClick={() => setCartOpen(true)}>
                  CART / {String(cartCount).padStart(2, "0")}
                </button>
              </div>
            </div>
          </section>

          <section className="archive-index shop-index-aligned" id="garage-collection">
            {visibleProducts.length === 0 ? (
              <div className="archive-empty">
                <h2>NO PIECES FOUND.</h2>
                <p>Try a different search, category or crew level filter.</p>
                <button
                  onClick={() => {
                    setQuery("");
                    setCategory("All");
                    setCrewFilter(0);
                    setSortBy("featured");
                  }}
                >
                  RESET FILTERS
                </button>
              </div>
            ) : (
              <section className="archive-year">
                <header>
                  <h2>
                    {category === "All"
                      ? "COLLECTION"
                      : category.toUpperCase()}
                  </h2>
                  <span>SEASON 2027 · CONCEPT STORE</span>
                  <b>{String(visibleProducts.length).padStart(2, "0")} ITEMS</b>
                </header>
                <div className="garage-product-grid shop-aligned-grid">
                  {visibleProducts.map((product) => (
                    <GarageProductCard product={product} onOpen={openProduct} key={product.id} />
                  ))}
                </div>
              </section>
            )}
          </section>

          {isDefaultFilterState && (
            <section className="crew-only shop-crew-aligned">
              <div className="garage-section-heading">
                <span>MEMBERSHIP EXCLUSIVES</span>
                <h2>
                  CREW
                  <br />
                  <em>ONLY.</em>
                </h2>
                <p>Objects reserved for those who choose to get closer.</p>
              </div>
              <div className="crew-only-grid">
                {(
                  [
                    { level: 1 as Level, name: "LP400", image: shopAccessoriesImage },
                    { level: 2 as Level, name: "QUATTROVALVOLE", image: shopApparelFlatlayImage },
                    { level: 3 as Level, name: "ANNIVERSARY", image: shopCollectiblesDisplayImage },
                  ] as const
                ).map((group) => {
                  const levelProducts = shopProducts.filter(
                    (product) => product.crewLevel === group.level,
                  );
                  return (
                    <article className={`crew-only-card l${group.level}`} key={group.level}>
                      <img src={group.image} alt="" />
                      <div className="crew-only-shade" />
                      <div>
                        <span>LEVEL 0{group.level}</span>
                        <h3>{group.name}</h3>
                        <ul>
                          {levelProducts.map((product) => (
                            <li key={product.id}>{product.name}</li>
                          ))}
                        </ul>
                        {levelProducts[0] && (
                          <button onClick={() => openProduct(levelProducts[0])}>
                            VIEW CREW GOODS <Arrow />
                          </button>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          <footer className="archive-footer">
            <h2>WEAR THE PASSION. REPRESENT THE CREW.</h2>
            <span>GEN C · ACM MILANO</span>
          </footer>
        </main>
      ) : (
        <section className="garage-product-detail">
          <div className="garage-detail-nav">
            <button onClick={() => setDetail(null)}>← BACK TO THE GARAGE</button>
            <button onClick={() => setCartOpen(true)}>
              CART / {String(cartCount).padStart(2, "0")}
            </button>
          </div>
          <div className="garage-detail-gallery">
            <img src={detail.image} alt={detail.name} />
            <img src={detail.alternateImage} alt={`${detail.name} detail`} />
          </div>
          <div className="garage-detail-info">
            <div className="garage-detail-labels">
              <span>{detail.category}</span>
              {detail.badge && <b>{detail.badge}</b>}
            </div>
            <h1>{detail.name}</h1>
            <strong>€{detail.price}</strong>
            <p>{detail.description}</p>
            {detail.sizes && (
              <div className="garage-option-selector">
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
            {detail.colors && (
              <div className="garage-option-selector color-selector">
                <span>SELECT COLOR</span>
                <div>
                  {detail.colors.map((color) => (
                    <button
                      className={selectedColor === color ? "active" : ""}
                      onClick={() => setSelectedColor(color)}
                      key={color}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}
            <div className="garage-availability">
              <span>AVAILABILITY</span>
              <b>CONCEPT PRODUCT · STATUS TBA</b>
            </div>
            <div className="garage-buy-row">
              <div className="quantity-selector">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button>
                <span>{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)}>+</button>
              </div>
              <Button onClick={() => addToCart(detail, quantity)}>Add to cart</Button>
            </div>
            <small>University design prototype. No payment, stock or order is processed.</small>
          </div>
          {relatedProducts.length > 0 && (
            <div className="garage-related">
              <span>MORE FROM THE GARAGE</span>
              <div className="garage-product-grid">
                {relatedProducts.map((product) => (
                  <GarageProductCard product={product} onOpen={openProduct} key={product.id} />
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      <aside className={`cart-drawer ${cartOpen ? "open" : ""}`} aria-hidden={!cartOpen}>
        <div className="cart-head">
          <div>
            <span>GEN C GARAGE</span>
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
            <span>SUBTOTAL</span>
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
    { image: string; name: string; claim: string; description: string; highlights: string[] }
  > = {
    1: {
      image: meetImage,
      name: "LP400",
      claim: "BE PART OF IT.",
      description: "Community access, Common events and Sala Gen C.",
      highlights: ["Sala Gen C", "Common events", "Community"],
    },
    2: {
      image: drivingImage,
      name: "QUATTROVALVOLE",
      claim: "GET CLOSER.",
      description: "Priority, Special events and closer access.",
      highlights: ["Special events", "Priority booking", "GEN C goods"],
    },
    3: {
      image: membershipHeroImage,
      name: "ANNIVERSARY",
      claim: "GO BEYOND.",
      description: "Private experiences and limited opportunities.",
      highlights: ["Exclusive experiences", "Limited access", "Racing suit"],
    },
  };

  if (step > 1) {
    return (
      <main className="archive-page membership-page-aligned">
        <Registration selected={selected} setSelected={setSelected} step={step} setStep={setStep} />
      </main>
    );
  }

  return (
    <main className="archive-page membership-page-aligned">
      <section className="archive-intro">
        <div>
          <span>GEN C / MEMBERSHIP</span>
          <h1>THE MEMBERSHIP.</h1>
          <h2>JOIN THE GENERATION.</h2>
          <p>Three levels. One culture. Choose how close you want to get to the crew.</p>
        </div>
        <img src={membershipHeroImage} alt="Supercar in a gold-lit gallery" />
      </section>

      <section className="archive-index calendar-index">
        <section className="archive-year">
          <header>
            <h2>SELECT LEVEL</h2>
            <span>SEASON 2027 · CREW ACCESS</span>
            <b>ACTIVE: LEVEL 0{selected}</b>
          </header>

          <div className="calendar-card-grid">
            {([1, 2, 3] as Level[]).map((level) => {
              const tier = membershipTiers[level];
              const isSelected = selected === level;
              return (
                <button
                  className={`calendar-archive-card membership-aligned-card l${level} ${
                    isSelected ? "selected" : ""
                  }`}
                  onClick={() => setSelected(level)}
                  aria-pressed={isSelected}
                  key={level}
                >
                  <img src={tier.image} alt={tier.name} />
                  <div>
                    <div className="calendar-card-meta">
                      <span>{isSelected ? "SELECTED TIER" : "CLICK TO SELECT"}</span>
                      <LevelTag level={level} />
                    </div>
                    <span className="calendar-card-date">{tier.claim}</span>
                    <h3>{tier.name}</h3>
                    <p className="calendar-card-description">{tier.description}</p>
                    <ul className="aligned-tier-list">
                      {tier.highlights.map((benefit) => (
                        <li key={benefit}>{benefit}</li>
                      ))}
                    </ul>
                    <b>
                      {isSelected ? "SELECTED LEVEL" : `SELECT LEVEL 0${level}`} <Arrow />
                    </b>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        <section className="membership-aligned-confirm">
          <div>
            <span>YOUR SELECTED LEVEL</span>
            <h2>
              LEVEL 0{selected} · {membershipTiers[selected].name}
            </h2>
            <p>{membershipTiers[selected].description}</p>
          </div>
          <Button onClick={() => setStep(2)}>Join the crew</Button>
        </section>
      </section>

      <footer className="archive-footer">
        <h2>ONE CULTURE. THREE WAYS IN.</h2>
        <span>GEN C · ACM MILANO</span>
      </footer>
    </main>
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
    <section className="registration registration-aligned">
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
    navItems.some((x) => x.id === initial) || initial === "home" || initial === "membership"
      ? initial
      : "home",
  );
  const go = (next: Page) => {
    setPage(next);
    window.location.hash = `/${next}`;
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  useEffect(() => {
    const handler = () => {
      const requested = (window.location.hash.replace("#/", "") || "home") as Page;
      const next =
        navItems.some((item) => item.id === requested) ||
        requested === "home" ||
        requested === "membership"
          ? requested
          : "home";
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
        {page === "news" && <NewsPage />}
        {page === "archive" && <ExhibitionPage />}
        {page === "contest" && <ContestPage />}
        {page === "shop" && <ShopPage />}
        {page === "membership" && <MembershipPage />}
      </main>
      <Footer go={go} />
    </div>
  );
}
