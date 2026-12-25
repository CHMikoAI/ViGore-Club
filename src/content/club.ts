/**
 * Inhalte rund um den Club selbst – Werte, Rhythmus, Haltung.
 * Wird auf der Startseite (Auszug) und auf /club (vollständig) verwendet.
 */

import type { Photo } from "./projects";

export type Value = {
  title: string;
  body: string;
};

export const values: Value[] = [
  {
    title: "Verantwortung",
    body: "Für das eigene Leben, die eigenen Entscheidungen, die eigenen Ergebnisse. Auch dann, wenn es unbequem wird.",
  },
  {
    title: "Ehrlichkeit",
    body: "Wir sagen, was ist. Freundlich im Ton, klar in der Sache – auch wenn Schweigen einfacher wäre.",
  },
  {
    title: "Verlässlichkeit",
    body: "Zugesagt heisst gekommen. Ein Club steht und fällt damit, dass man sich aufeinander verlassen kann.",
  },
  {
    title: "Mut",
    body: "Sich dem stellen, was Mühe macht. Und zugeben dürfen, dass es Mühe macht.",
  },
  {
    title: "Brüderlichkeit",
    body: "Ehrliches Feedback, wenn es nötig ist. Und jemand, der mitanpackt, wenn es nötig ist.",
  },
  {
    title: "Wachstum",
    body: "Nicht in allem und nicht sofort. Aber stetig, und so, dass man es nach einem Jahr sieht.",
  },
];

/**
 * Der Rhythmus macht den Club greifbar: kein Programm, sondern ein Takt.
 */
export const rhythm: { when: string; what: string; body: string }[] = [
  {
    when: "Wöchentlich",
    what: "Padel",
    body: "Fixer Termin auf dem Platz. Kein Anlass nötig, keine Anmeldung, keine Agenda.",
  },
  {
    when: "Monatlich",
    what: "Clubabend",
    body: "Wir setzen uns zusammen. Es gibt ein Thema – und keinen Zwang, etwas vorzuweisen.",
  },
  {
    when: "Je nach Bedarf",
    what: "Projektarbeit",
    body: "Wenn ein Projekt etwas braucht, wird angepackt. Mal ein Nachmittag, mal ein ganzes Wochenende – der Kern des Ganzen.",
  },
  {
    when: "Einmal im Jahr",
    what: "Clubausflug",
    body: "Mindestens einmal jährlich mehrere Tage weg. Genug Zeit, dass die Gespräche über den Small Talk hinauskommen.",
  },
];

/**
 * Der letzte Clubausflug. Steht auf /club unter dem Rhythmus, als Beleg, dass
 * der Eintrag „Einmal im Jahr" ernst gemeint ist. Immer nur der jüngste – beim
 * nächsten Ausflug hier Text und Bilder ersetzen.
 *
 * Bilder: public/images/ausfluege/, benannt nach Jahr und Ort. Am besten drei,
 * hochkant.
 */
export const trip: {
  label: string;
  title: string;
  body: string[];
  images: Photo[];
  link: { href: string; label: string };
} = {
  label: "Clubausflug 2026",
  title: "Vier Tage Turin, ein Tag Trüffel",
  body: [
    "Das Herzstück war ein Tag im Piemont, wo man von Trüffeln wirklich etwas versteht. Wir waren mit einem Trüffelsucher und seinem Hund im Wald und haben ihn alles gefragt, was wir für unsere eigene Plantage wissen wollten. Seither wissen wir ziemlich genau, worauf wir da warten.",
    "Danach ging es zur Weindegustation. Die übrigen Tage gehörten Turin, samt Besuch im Stadion.",
  ],
  images: [
    {
      src: "/images/ausfluege/2026-turin-01.jpg",
      caption: "Der eigentliche Experte hat vier Pfoten.",
    },
    {
      src: "/images/ausfluege/2026-turin-02.jpg",
      caption: "Gefunden. So soll es bei uns auch einmal aussehen.",
    },
    {
      src: "/images/ausfluege/2026-turin-03.jpg",
      caption: "Und dafür der ganze Aufwand.",
    },
  ],
  link: { href: "/projekte/trueffelplantage", label: "Zu unserer Plantage" },
};

/**
 * Für wen der Club ist – und für wen eher nicht.
 *
 * Die Fassung stammt von Gianluca. Überschrift und Vorspann dazu stehen in
 * src/components/FitSection.tsx.
 */
export const fit = {
  yes: {
    title: "Du passt zu uns, wenn …",
    items: [
      "du gerne mitanpackst und Verantwortung übernimmst, auch wenn niemand zuschaut.",
      "du zu deinem Wort stehst und Verlässlichkeit für dich selbstverständlich ist.",
      "du offen kommunizierst, auch wenn einmal nicht alles nach Plan läuft.",
      "du Freude an Trüffeln, Most und allem hast, was als Nächstes kommt, und dich dafür begeistern kannst.",
      "du ehrliches Feedback schätzt und bereit bist, dich weiterzuentwickeln.",
    ],
  },
  no: {
    title: "… eher nicht, wenn …",
    items: [
      "du schnelle Lösungen erwartest, ohne selbst aktiv zu werden.",
      "du nach einem starren Programm suchst, das dir jeden Schritt vorgibt.",
      "du lieber beobachtest, statt selbst etwas zu bewegen.",
      "du vor allem Kontakte knüpfen möchtest, ohne echtes Interesse am Club und der Gemeinschaft.",
      "du konstruktive Rückmeldungen grundsätzlich als Kritik an deiner Person verstehst.",
    ],
  },
};

/**
 * Die drei Schritte des Ansatzes – auf der Startseite mit grossen Ziffern.
 */
export const approach: { title: string; body: string }[] = [
  {
    title: "Anpacken",
    body: "Projekte, die man anfassen kann. Die Zeit kosten, dreckig machen und ohne uns nicht entstehen würden.",
  },
  {
    title: "Vertrauen",
    body: "Wer stundenlang nebeneinander arbeitet, redet irgendwann anders miteinander. Nicht, weil es jemand vorgibt.",
  },
  {
    title: "Rückhalt",
    body: "Und dann ist da ein Kreis, in dem man auch sagen kann, dass es gerade nicht läuft. Darum geht es am Ende.",
  },
];

export const quote = {
  text: "Waste no more time arguing what a good man should be. Be one.",
  author: "Marcus Aurelius",
  role: "Römischer Kaiser",
};

/**
 * Die harten Zahlen. Bewusst knapp – vier Mitglieder sind keine Schwäche,
 * sondern genau die Aussage, die der Club treffen will.
 *
 * Bitte aktuell halten: die Mitgliederzahl ist das Erste, was auffällt, wenn
 * sie nicht mehr stimmt.
 */
export const facts: { label: string; value: string }[] = [
  { label: "Mitglieder", value: "4" },
  { label: "Gegründet", value: "2026" },
  { label: "Region", value: "Graubünden" },
];

/**
 * Die Gründer. Bild und Text stehen auf /club.
 */
export const founders = {
  /* In der Reihenfolge auf dem Bild, von links nach rechts. */
  names: ["Mirko", "Leonardo", "Gianluca"],
  image: "/images/allgemein/gruender.jpg",
  vision: [
    "Wir drei kannten dasselbe Gefühl: viele Leute um sich herum – und trotzdem niemanden, mit dem man über das redet, was einen wirklich beschäftigt. Nicht aus bösem Willen. Es ergibt sich einfach nicht.",
    "Irgendwann haben wir aufgehört, darauf zu warten, dass es sich ergibt. Der ViGORE Club ist das, was daraus geworden ist: ein fester Kreis, in dem man sich kennt, weil man miteinander arbeitet – und in dem gefragt wird, wie es einem geht, auch wenn die Antwort länger dauert als ein Satz.",
  ],
};
