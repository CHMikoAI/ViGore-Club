/**
 * Globale Angaben zur Seite – Kontakt, Navigation, Social Media.
 * Alles, was an mehreren Stellen auftaucht, steht hier genau einmal.
 */

export const site = {
  name: "ViGORE Club",
  /* Wird als <title>-Zusatz und in der Suchmaschine verwendet. */
  tagline: "Männerclub in Chur, Graubünden",
  description:
    "Männerclub in Chur, Graubünden. Wir pflanzen Trüffel, pressen Most und lernen " +
    "uns dabei besser kennen als an jedem Stammtisch.",
  /* Ohne www – so ist die Domain auf Vercel als Hauptadresse eingetragen;
     www leitet dorthin um, sobald es dort ebenfalls hinzugefügt ist. */
  url: "https://vigore-club.ch",
  email: "hallo@vigore-club.ch",
  location: "7000 Chur, Graubünden",
  /* Derselbe Ort, aufgeteilt für Suchmaschinen (StructuredData.tsx). */
  address: {
    postalCode: "7000",
    addressLocality: "Chur",
    addressRegion: "GR",
    addressCountry: "CH",
  },
} as const;

/**
 * Social Media. `href: null` heisst: Das Icon ist ausgeblendet. Sobald ein
 * Kanal steht, hier einfach die URL eintragen – dann erscheint es im Footer
 * von selbst.
 */
export const socials: { name: "instagram" | "linkedin"; label: string; href: string | null }[] = [
  { name: "instagram", label: "Instagram", href: null },
  { name: "linkedin", label: "LinkedIn", href: null },
];

/**
 * Hauptnavigation. Steht links im Header, das Logo in der Mitte – auf dem
 * Handy als Vollflächen-Menü.
 */
export const navigation = [
  { href: "/club", label: "Der Club" },
  { href: "/projekte", label: "Projekte" },
  { href: "/kontakt", label: "Kontakt" },
] as const;

/**
 * Die Tür zum Mitgliederbereich – rechts im Header, als Knopf abgesetzt von
 * der Navigation. Dahinter liegt die Anmeldung für Mitglieder und die
 * Bewerbung für alle, die es werden wollen. Der geschützte Bereich selbst
 * kommt später unter derselben Adresse dazu.
 */
export const memberArea = {
  href: "/mitglieder",
  label: "Mitgliederbereich",
} as const;

export const legalLinks = [
  { href: "/impressum", label: "Impressum" },
  { href: "/datenschutz", label: "Datenschutz" },
] as const;
