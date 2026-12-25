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
    body: "Wer etwas anfängt, macht es fertig oder sagt rechtzeitig, dass er Hilfe braucht. Beides ist in Ordnung.",
  },
  {
    title: "Ehrlichkeit",
    body: "Wenn deine Idee nichts taugt, erfährst du es von uns. Nett verpackt, aber du erfährst es.",
  },
  {
    title: "Verlässlichkeit",
    body: "Zugesagt heisst gekommen. Auch wenn der Wecker unanständig früh geht.",
  },
  {
    title: "Mut",
    body: "Etwas anfangen, das man noch nie gemacht hat. Und es zugeben, wenn man nicht mehr weiterweiss.",
  },
  {
    title: "Brüderlichkeit",
    body: "Wir ziehen uns gern gegenseitig auf. Braucht einer Hilfe, stehen dieselben Leute vor seiner Tür.",
  },
  {
    title: "Wachstum",
    body: "Jedes Jahr etwas können, das vorher nicht ging. Most pressen zum Beispiel, oder beim Padel eine Rückhand, die übers Netz kommt.",
  },
];

/**
 * Der Rhythmus macht den Club greifbar: kein Programm, sondern ein Takt.
 */
export const rhythm: { when: string; what: string; body: string }[] = [
  {
    when: "Wöchentlich",
    what: "Padel",
    body: "Fixer Termin, jede Woche. Das Niveau schwankt, der Ehrgeiz leider nicht.",
  },
  {
    when: "Monatlich",
    what: "Clubabend",
    body: "Wir sitzen zusammen und nehmen uns ein Thema vor. Nach einer Stunde sind wir meistens bei einem anderen.",
  },
  {
    when: "Je nach Bedarf",
    what: "Projektarbeit",
    body: "Ruft die Plantage, gehen wir. Mal für einen Nachmittag, mal für ein ganzes Wochenende.",
  },
  {
    when: "Einmal im Jahr",
    what: "Clubausflug",
    body: "Ein paar Tage weg, alle zusammen. Lang genug für die Gespräche, für die sonst keiner Zeit hat.",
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
    "Einen Tag lang waren wir im Piemont mit einem Trüffelsucher und seinem Hund im Wald. Den Mann haben wir mit Fragen zu unserer Plantage gelöchert, der Hund hat in der Zwischenzeit gearbeitet. Seither wissen wir, worauf wir die nächsten Jahre warten.",
    "Danach gab es eine Weindegustation, viel Turin und einen Besuch im Stadion. War auch schön.",
  ],
  images: [
    {
      src: "/images/ausfluege/2026-turin-01.jpg",
      alt: "Trüffelsucher im Piemont belohnt im Wald seinen Hund",
      caption: "Der eine findet die Trüffel, der andere hat die Guetzli.",
    },
    {
      src: "/images/ausfluege/2026-turin-02.jpg",
      alt: "Ein schwarzer Trüffel auf einer offenen Hand, dahinter Waldboden",
      caption: "So ungefähr stellen wir uns das bei uns auch vor.",
    },
    {
      src: "/images/ausfluege/2026-turin-03.jpg",
      alt: "Ein Teller Pasta mit frisch gehobeltem Trüffel",
      caption: "Forschung am Endprodukt.",
    },
  ],
  link: { href: "/projekte/trueffelplantage", label: "Zu unserer Plantage" },
};

/**
 * Für wen der Club ist – und für wen eher nicht.
 *
 * Die Punkte stammen von Gianluca, im Ton an den Rest der Seite angeglichen.
 * Überschrift und Vorspann dazu stehen in src/components/FitSection.tsx.
 */
export const fit = {
  yes: {
    title: "Du passt zu uns, wenn …",
    items: [
      "du gern mitanpackst und Verantwortung übernimmst, auch wenn gerade niemand ein Foto macht.",
      "du zu deinem Wort stehst, auch wenn es am Samstagmorgen regnet.",
      "du sagst, wenn etwas nicht läuft, bevor man es dir ansieht.",
      "du dich für Trüffel und Most begeistern kannst, und für alles, was uns als Nächstes einfällt.",
      "du ehrliches Feedback verträgst und etwas daraus machst.",
    ],
  },
  no: {
    title: "… eher nicht, wenn …",
    items: [
      "du schnelle Lösungen suchst und hoffst, dass sie jemand anders umsetzt.",
      "du ein Programm erwartest, das dir jeden Schritt vorgibt. So weit voraus planen wir selbst nicht.",
      "du lieber am Rand stehst und Tipps gibst.",
      "du vor allem dein Netzwerk ausbauen willst. Visitenkarten werden bei uns nur dreckig.",
      "du jede Rückmeldung als Angriff verstehst.",
    ],
  },
};

/**
 * Die drei Schritte des Ansatzes – auf der Startseite mit grossen Ziffern.
 */
export const approach: { title: string; body: string }[] = [
  {
    title: "Anpacken",
    body: "Wir suchen uns Projekte, nach denen man duschen muss. Gesessen wird unter der Woche schon genug.",
  },
  {
    title: "Vertrauen",
    body: "Das kommt von selbst, wenn man zusammen Giesskannen einen Hang hochschleppt. Planen lässt es sich nicht.",
  },
  {
    title: "Rückhalt",
    body: "Läuft es bei einem gerade nicht, kann er das sagen. Dann wird zugehört, und die Sprüche kommen erst danach wieder.",
  },
];

export const quote = {
  text: "Diskutiere nicht länger, was ein guter Mann ist. Sei einer.",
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
    "Wir drei hatten immer genug Leute um uns herum. Aber kaum jemanden, mit dem man auch dann redet, wenn es gerade nicht läuft. Schuld ist daran keiner, es ergibt sich einfach nicht.",
    "Irgendwann hatten wir keine Lust mehr zu warten und haben in Chur einen Männerclub gegründet. Seither sehen wir uns jede Woche auf dem Padelplatz, diskutieren über Haselnusssträucher und fragen nach, wenn einer auffällig ruhig ist.",
  ],
};
