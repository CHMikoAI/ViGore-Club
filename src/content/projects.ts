/**
 * Die Projekte des Clubs – und alles, was dazugehört.
 *
 * Jedes Projekt hat zwei Teile:
 *
 *   about     Worum es geht – zwei Absätze, nicht mehr. Was das Projekt ist
 *             und warum wir es machen. KEINE Ereignisse, die gehören unten hin.
 *   updates   Was passiert ist, datiert, neueste zuerst. Hier steht die
 *             Geschichte, und hier hängen die Fotos.
 *
 * Diese Trennung ist der Grund, warum sich nichts wiederholt: ein Ereignis
 * steht genau einmal, als Update. Es gibt bewusst keine Galerie neben den
 * Updates – jedes Foto gehört zu einem Moment, und der Moment ist ein Update.
 *
 * ── Ein Update schreiben ───────────────────────────────────────────────────
 * Beim passenden Projekt oben in `updates` einen Eintrag ergänzen. Sortiert
 * wird automatisch nach Datum, das Neueste steht oben. Auf der Projektseite
 * erscheint es sofort, und die Projektkarte zeigt das Datum des letzten
 * Updates.
 *
 * ── Ein neues Projekt ──────────────────────────────────────────────────────
 * Einen Eintrag unten ergänzen. Es taucht automatisch auf /projekte, auf der
 * Startseite und unter /projekte/<slug> auf. Mit Status "coming-soon" nur
 * als Karte, ohne Seite.
 *
 * Padel ist bewusst KEIN Projekt – es ist ein Rhythmus und steht auf /club
 * unter „Was fest im Kalender steht" (src/content/club.ts).
 *
 * ── Bilder ─────────────────────────────────────────────────────────────────
 * Jedes Projekt hat seinen eigenen Ordner unter public/images/projekte/<slug>/:
 *   hero.jpg              Kopfbild (Karte und Detailseite)
 *   2026-09-06-01.jpg …   Bilder zu einem Update, mit dem Datum des Updates
 * Solange eine Datei fehlt, zeigt die Seite einen Platzhalter mit dem
 * erwarteten Pfad. Datei ablegen, neu laden, fertig.
 *
 * Ein Bild ist entweder nur ein Pfad oder ein Paar aus Pfad und Unterschrift:
 *   "/images/projekte/most/2026-09-05-01.jpg"
 *   { src: "/images/projekte/most/2026-09-05-01.jpg", caption: "Ganz oben." }
 * Die Unterschrift steht unter dem Bild und in der Vergrösserung.
 *
 * Dazu gehört ein `alt`: nüchtern beschreiben, was auf dem Bild zu sehen ist,
 * ohne Witz. Das liest Google für die Bildersuche und wer nicht sehen kann.
 *
 * ── Google ────────────────────────────────────────────────────────────────
 * `seo` ist der Eintrag im Suchresultat: ein Titel mit den Wörtern, nach denen
 * man sucht (höchstens 45 Zeichen, „– ViGORE Club" kommt dazu), und zwei Sätze
 * Beschreibung (höchstens 155 Zeichen). Auf der Seite selbst steht es nirgends.
 *
 * ── Ein Tag in Teilen ──────────────────────────────────────────────────────
 * Ein Update kann mit `parts` in Abschnitte gegliedert werden – etwa Vormittag
 * und Nachmittag. Jeder Teil hat Titel, Absätze und eigene Bilder; so stehen
 * die Fotos bei dem Moment, zu dem sie gehören, statt als Sammlung am Schluss.
 */

export type ProjectStatus = "laufend" | "erhaeltlich" | "bald" | "coming-soon";

export const STATUS_LABELS: Record<ProjectStatus, string> = {
  laufend: "Laufend",
  erhaeltlich: "Erhältlich",
  bald: "Bald erhältlich",
  "coming-soon": "In Planung",
};

/** Ein Bild – nur der Pfad, oder Pfad mit Unterschrift und Beschreibung. */
export type Photo = string | { src: string; caption?: string; alt?: string };

/** Bringt beide Schreibweisen eines Bildes auf dieselbe Form. */
export function photoOf(photo: Photo): Exclude<Photo, string> {
  return typeof photo === "string" ? { src: photo } : photo;
}

/** Ein Abschnitt innerhalb eines Updates, etwa der Vormittag eines Tages. */
export type UpdatePart = {
  title: string;
  body: string[];
  images: Photo[];
};

/** Ein datierter Eintrag zu einem Projekt – das, was früher das Journal war. */
export type Update = {
  /** ISO-Format YYYY-MM-DD. */
  date: string;
  title: string;
  body: string[];
  images: Photo[];
  /** Optional: der Eintrag in Teilen. Stehen nach body und images. */
  parts?: UpdatePart[];
};

export type Project = {
  slug: string;
  title: string;
  /** Eine Zeile unter dem Titel. Knapp, konkret, kein Werbetext. */
  tagline: string;
  status: ProjectStatus;
  /** Der Satz auf der Karte in der Übersicht. */
  summary: string;
  /** Titel und Beschreibung im Suchresultat. Fehlt es, gelten title und summary. */
  seo?: { title: string; description: string };
  /** Kopfbild. Fehlt es bei einem angeteaserten Projekt, zeigt die Karte `teaser`. */
  hero?: string;
  /** Was auf dem Kopfbild zu sehen ist. Fehlt es, gilt der Titel. */
  heroAlt?: string;
  /**
   * Das Kopfbild fertig auf 21:9 zugeschnitten, für die Projektseite. Freiwillig:
   * Fehlt es, wird `hero` genommen – dann lädt der Browser aber auch die Teile
   * mit, die gar nicht zu sehen sind.
   */
  heroWide?: string;
  /** Steht gross auf der Karte, solange es kein Kopfbild gibt – etwa ein Jahr. */
  teaser?: string;
  /** Ein Satz unter dem Titel der Detailseite. */
  intro: string;
  /** Worum es geht – zwei Absätze, keine Ereignisse. */
  about: string[];
  /**
   * Optional: eine Randnotiz zu „Worum es geht" – das Detail, das man am
   * Stammtisch erzählt. Steht in einem eigenen Kasten zwischen Absätzen und
   * Fakten.
   */
  aside?: { label: string; text: string };
  /** Kurze Faktenreihe am Ende von „Worum es geht". Leer lassen ist erlaubt. */
  facts: { label: string; value: string }[];
  /**
   * Nur, wenn es etwas zu bestellen gibt (der Most). Dann bekommt die Seite
   * einen Abschnitt mit Bestellformular; Gebinde, Preis und Lieferung stehen
   * darin als Reihe über dem Formular. Solange der Status "erhaeltlich" ist,
   * bekommt auch Google Produkt und Preis.
   */
  order?: {
    lede: string;
    pack: string;
    /** In Franken. */
    price: number;
    delivery: string;
  };
  /** Was seither passiert ist. Neueste zuerst – die Sortierung macht der Code. */
  updates: Update[];
};

export const projects: Project[] = [
  {
    // ENTWURF – Texte und Bildunterschriften bitte in eure Worte bringen.
    // Die Daten der Updates stammen aus den Kameradaten der Fotos.
    slug: "trueffelplantage",
    title: "Trüffelplantage",
    tagline: "Haselnusssträucher, mit Trüffel geimpft",
    status: "laufend",
    summary:
      "Wir haben Haselnusssträucher gepflanzt, an deren Wurzeln irgendwann " +
      "Trüffel wachsen sollen. Irgendwann heisst: in ein paar Jahren.",
    seo: {
      title: "Trüffelplantage in Graubünden",
      description:
        "Trüffel anbauen in Graubünden: Im April 2026 haben wir mit Trüffelpilz " +
        "geimpfte Haselnusssträucher gepflanzt. Hier steht, wie es seither läuft.",
    },
    hero: "/images/projekte/trueffelplantage/hero.jpg",
    heroAlt:
      "Trüffelplantage in Graubünden: junge Haselnusssträucher im weissen Schutzvlies auf einer Wiese",
    heroWide: "/images/projekte/trueffelplantage/hero-breit.jpg",
    intro: "Unser erstes Projekt, und gleich eines, bei dem jahrelang nichts passiert.",
    about: [
      "Für den Anfang hätte es auch etwas Einfacheres gegeben, ein Grillfest zum Beispiel. Wir haben uns für eine Trüffelplantage entschieden. Zwischen Pflanzen und Ernte liegen da mehrere Jahre, und hinfahren muss man trotzdem ständig. Aussteigen nach dem ersten Sommer gilt also nicht.",
      "Zu sehen sind vorerst nur Haselnusssträucher. Ihre Wurzeln sind mit dem Trüffelpilz geimpft, und wenn Boden und Wetter mitspielen, wachsen dort unten irgendwann Trüffel. Wann genau, kann einem niemand sagen. Wir haben gefragt.",
    ],
    aside: {
      label: "Nebenbei",
      text:
        "Am Pflanztag hat sich jeder einen Strauch ausgesucht, und seither gehört er ihm. Bei jedem Besuch wird verglichen, wer mehr Blätter hat. Der mit dem kleinsten Strauch sagt dann jeweils, es komme auf die Wurzeln an.",
    },
    facts: [
      { label: "Ort", value: "Graubünden" },
      { label: "Pflanzen", value: "Haselnuss, mit Trüffel geimpft" },
      { label: "Gepflanzt", value: "April 2026" },
      { label: "Ernte", value: "In ein paar Jahren, hoffentlich" },
    ],
    updates: [
      {
        date: "2026-10-10",
        title: "Bereit für den Winter",
        body: [
          "Bevor der Schnee kommt, sind wir nochmals hochgefahren. Gras und Unkraut sind weg, das Vlies ist gerichtet, und um den Stamm liegt jetzt eine Kokosscheibe. Die Sträucher haben damit wärmere Füsse als wir.",
          "Der erste Sommer ist geschafft, jetzt kommt der erste Winter. Wer den schönsten Strauch hat, klären wir im Frühling wieder.",
        ],
        images: [
          {
            src: "/images/projekte/trueffelplantage/2026-10-10-01.jpg",
            alt: "Junge Haselnusssträucher im weissen Schutzvlies auf einer Wiese im Herbst",
            caption: "Die Plantage im Oktober, kurz vor der Winterpause.",
          },
          {
            src: "/images/projekte/trueffelplantage/2026-10-10-02.jpg",
            alt: "Ein Mann im karierten Hemd jätet neben einem Haselnussstrauch im Vlies, ein zweiter arbeitet dahinter",
            caption: "Jäten geht auf den Rücken, der Strauch weiss es hoffentlich zu schätzen.",
          },
          {
            src: "/images/projekte/trueffelplantage/2026-10-10-03.jpg",
            alt: "Junger Haselnussstrauch zwischen Pfählen, um den Stamm liegt eine Kokosscheibe",
            caption: "Kokosscheibe drauf, fertig. Bis im Frühling.",
          },
        ],
      },
      {
        date: "2026-08-08",
        title: "Schon wieder giessen",
        body: [
          "Der Sommer hört nicht auf und das Gras ist braun, also wieder hoch mit der Kanne. Einer giesst, einer fotografiert, der Rest hatte sehr gute Ausreden.",
          "Den Sträuchern geht es gut. Der Wiese weniger.",
        ],
        images: [
          {
            src: "/images/projekte/trueffelplantage/2026-08-08-01.jpg",
            alt: "Ein Mann giesst einen Haselnussstrauch im Schutzvlies, die Wiese ist braun und trocken",
            caption: "Beim eigenen Strauch wird gern etwas grosszügiger gegossen.",
          },
        ],
      },
      {
        date: "2026-07-11",
        title: "Es ist heiss, also giessen wir",
        body: [
          "Ein Haselnussstrauch hat im ersten Jahr noch kaum Wurzeln, und seit Wochen ist es heiss. Also fahren wir immer wieder hoch, schleppen Wasser und schauen unters Vlies.",
          "Meistens sieht es gut aus. Manchmal ist ein Strauch auffällig nass und der daneben auffällig trocken. Es war dann natürlich keiner.",
        ],
        images: [
          {
            src: "/images/projekte/trueffelplantage/2026-07-11-01.jpg",
            alt: "Trüffelplantage im Sommer: Haselnusssträucher im Schutzvlies auf einer Wiese am Waldrand",
            caption: "Die Sträucher im Vlies, zwei von uns beim Nachschauen.",
          },
          {
            src: "/images/projekte/trueffelplantage/2026-07-11-02.jpg",
            alt: "Zwei Männer beugen sich mit der Giesskanne über einen Haselnussstrauch im Schutzvlies",
            caption: "Kurze Kontrolle, ob er noch lebt. Tut er.",
          },
        ],
      },
      {
        date: "2026-05-14",
        title: "Erster Kontrollgang",
        body: [
          "Sechs Wochen nach dem Pflanzen blüht die ganze Wiese, und jeder Strauch steht in seinem Vlies. Von weitem sieht das aus wie ein sehr kleiner Campingplatz.",
          "Unter dem Vlies ist es grün. Wir waren selbst ein bisschen überrascht.",
        ],
        images: [
          {
            src: "/images/projekte/trueffelplantage/2026-05-14-01.jpg",
            alt: "Blick ins weisse Vlies, darin die grünen Blätter eines jungen Haselnussstrauchs",
            caption: "Blick ins Zelt: Er treibt aus.",
          },
          {
            src: "/images/projekte/trueffelplantage/2026-05-14-02.jpg",
            alt: "Zwei Männer auf einer blühenden Hangwiese zwischen Haselnusssträuchern im Schutzvlies",
            caption: "Einer kontrolliert, einer pflückt Blumen.",
          },
        ],
      },
      {
        date: "2026-04-04",
        title: "Gepflanzt",
        body: [
          "Ein Samstag im April, auf den Bergen liegt noch Schnee. Wir haben junge Haselnusssträucher, Spaten und Pfähle dabei, und keiner von uns hat so etwas schon einmal gemacht.",
          "Loch graben, Strauch rein, Pfahl daneben, angiessen. Das geht einfacher als gedacht. Am Schluss hat sich jeder einen Strauch ausgesucht, und damit war es mit der Ruhe vorbei.",
          "Ernten können wir frühestens in ein paar Jahren. Bis dahin gibt es hier vor allem Fotos von Sträuchern.",
        ],
        images: [
          {
            src: "/images/projekte/trueffelplantage/2026-04-04-01.jpg",
            alt: "Spaten, Metallpfähle, Vlies und ein Korb mit Material liegen zum Pflanzen bereit",
            caption: "Alles dabei. Jetzt müssten wir nur noch wissen, wie es geht.",
          },
          {
            src: "/images/projekte/trueffelplantage/2026-04-04-02.jpg",
            alt: "Zwei Männer pflanzen einen jungen Haselnussstrauch",
            caption: "Einer gräbt, einer hält, einer fotografiert.",
          },
          {
            src: "/images/projekte/trueffelplantage/2026-04-04-03.jpg",
            alt: "Frisch gepflanzter Haselnussstrauch mit Etikett zwischen Metallpfählen",
            caption: "Der erste steht. Das Etikett haben wir vorsichtshalber drangelassen.",
          },
          {
            src: "/images/projekte/trueffelplantage/2026-04-04-04.jpg",
            alt: "Selfie von drei Clubmitgliedern nach dem Pflanzen, mit blauer Giesskanne",
            caption: "Geschafft. Die Giesskanne durfte mit aufs Bild.",
          },
          {
            src: "/images/projekte/trueffelplantage/2026-04-04-05.jpg",
            alt: "Frische grüne Blätter an einem jungen Haselnussstrauch",
            caption: "Die ersten Blätter. Wir nehmen das als Kompliment.",
          },
        ],
      },
    ],
  },
  {
    slug: "most",
    // Der Jahrgang im Titel: Der Most ist ein Produkt, und wenn es nächstes
    // Jahr wieder einen gibt, heisst er „Most 2027" – so bleibt die Reihe lesbar.
    title: "Most 2026",
    tagline: "Von Hand gepresst, nur noch wenige da",
    status: "erhaeltlich",
    summary:
      "Am Morgen Äpfel aufgelesen, am Nachmittag gepresst. Den Most kannst du " +
      "kaufen, das Geld geht in die Clubkasse.",
    seo: {
      title: "Most kaufen, von Hand gepresst",
      description:
        "Äpfel selber aufgelesen und in der Mosterei von Hand gepresst. Bestell " +
        "unseren Most im 5-Liter-Container, das Geld geht in die Clubkasse.",
    },
    hero: "/images/projekte/most/hero.jpg",
    heroAlt:
      "Clubmitglied in roter Schürze vor der grünen Obstpresse in der Mosterei",
    heroWide: "/images/projekte/most/hero-breit.jpg",
    intro:
      "Am Morgen noch am Baum, am Abend schon im Beutel.",
    about: [
      "Einen Samstag lang haben wir Äpfel aufgelesen und in einer Mosterei selber gepresst, an einer Presse, die deutlich mehr Erfahrung hat als wir.",
      "Was wir damit verdienen, geht in die Clubkasse und von dort ins nächste Projekt. Wer unseren Most trinkt, ist also mitschuldig an allem, was uns noch einfällt.",
    ],
    facts: [
      { label: "Machart", value: "Von Hand gepresst" },
      { label: "Erlös", value: "Geht in die Clubkasse" },
    ],
    // Preis und Gebinde stehen nur hier – ändert sich etwas, dann an dieser
    // Stelle. Das Formular und die E-Mail rechnen nichts nach.
    order: {
      lede:
        "Es hat nur noch wenige. Sag uns, wie viele du willst, und wir melden " +
        "uns bei dir. Vorauszahlen musst du nichts.",
      pack: "5-Liter-Container",
      price: 20,
      delivery: "Nach Hause, wenn du in der Nähe wohnst",
    },
    updates: [
      {
        date: "2026-12-25",
        title: "Nur noch wenige übrig",
        body: [
          "Danke an alle Mostliebhaber für die Unterstützung! Was ihr bezahlt habt, liegt in der Clubkasse und wartet aufs nächste Projekt.",
          "Ein paar 5-Liter-Container haben wir noch. Wenn du unseren Most magst, bestell ihn jetzt oben auf dieser Seite. Danach trinken wir alle wieder Wasser.",
        ],
        images: [],
      },
      {
        // ENTWURF – bitte in eure Worte bringen. Das Bild ist das Original.
        date: "2026-09-08",
        title: "Abgefüllt",
        body: [
          "Etikett drauf, Kisten ins Auto und zurück über die Kantonsgrenze. Der Most ist da.",
          "Ab sofort kannst du ihn oben auf dieser Seite bestellen.",
        ],
        images: [
          {
            src: "/images/projekte/most/2026-09-08-01.jpg",
            alt: "Drei Kartons Most neben einem Bündner Steinbock aus Metall im Pflasterboden",
            caption: "Der Steinbock passt auf die Kisten auf.",
          },
        ],
      },
      {
        // Datum aus den Kameradaten der Fotos: Samstag, 5. September.
        // ENTWURF – Texte und Bildunterschriften bitte in eure Worte bringen.
        // Von den neun Fotos des Tages sind sechs hier; 04, 05 und 08 liegen
        // weiterhin im Ordner, falls ihr tauschen wollt.
        date: "2026-09-05",
        title: "Ein Tag in der Mosterei",
        body: [
          "Ein Samstag im September, der für alle etwas zu früh angefangen hat.",
        ],
        images: [],
        parts: [
          {
            title: "Vormittag: Äpfel auflesen",
            body: [
              "Äpfel auflesen klingt gemütlich. Nach zwei Stunden bücken, aufheben und Kisten schleppen war es ein richtiger Krampf. Lustig hatten wir es trotzdem, vor allem unter der Leiter, wo die guten Ratschläge herkamen.",
            ],
            images: [
              {
                src: "/images/projekte/most/2026-09-05-01.jpg",
                alt: "Ein Mann pflückt auf der Leiter Äpfel, zwei schauen von unten zu",
                caption: "Einer pflückt, zwei wissen es besser.",
              },
              {
                src: "/images/projekte/most/2026-09-05-02.jpg",
                alt: "Apfelbaum mit Leitern auf einer Wiese, dahinter Häuser und bewaldete Hügel",
                caption: "Arbeitsplatz mit Aussicht.",
              },
              {
                src: "/images/projekte/most/2026-09-05-03.jpg",
                alt: "Holzkisten voller roter und gelber Mostäpfel",
                caption: "Schön sein mussten die Äpfel zum Glück nicht.",
              },
            ],
          },
          {
            title: "Nachmittag: an der Presse",
            body: [
              "Dann alles in den Kofferraum und ab in die Mosterei. Dort werden die Äpfel gewaschen, gemahlen und in Tücher gepackt, und dann drückt die Presse. Unten läuft erstaunlich viel Saft heraus.",
              "Am Abend standen wir vor Kisten voller Most und waren ziemlich stolz.",
              "Danke an die Mosterei für die Presse, den Platz und vor allem für die Geduld mit uns.",
            ],
            images: [
              {
                src: "/images/projekte/most/2026-09-05-06.jpg",
                alt: "Grüne Obstpresse mit Schwungrad in der Mosterei",
                caption: "Die Presse, bevor wir drankamen.",
              },
              {
                src: "/images/projekte/most/2026-09-05-07.jpg",
                alt: "Gemahlene Äpfel werden in der Mosterei zum Pressen in ein Tuch gepackt",
                caption: "Die gemahlenen Äpfel kommen ins Tuch. Handschuhe empfohlen.",
              },
              {
                src: "/images/projekte/most/2026-09-05-09.jpg",
                alt: "Holzkisten voller Beutel mit frisch gepresstem Most",
                caption: "Fertig. Und ja, wir haben schon probiert.",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    // Nur angeteasert: Status "coming-soon" heisst Karte ohne eigene Seite.
    // Sobald das Projekt feststeht: slug, Titel und Texte ausformulieren,
    // hero ergänzen, teaser löschen und den Status ändern.
    slug: "projekt-2027",
    title: "Das nächste Projekt",
    tagline: "Kommt 2027",
    status: "coming-soon",
    summary:
      "Ideen haben wir schon viele, einige davon sind sogar gut. Welche es " +
      "wird, sagen wir dir, sobald wir uns geeinigt haben.",
    teaser: "2027",
    intro: "",
    about: [],
    facts: [],
    updates: [],
  },
];

/**
 * Projekte im Status "coming-soon" werden nur angeteasert: Karte in der
 * Übersicht, aber keine eigene Seite. Sobald das Projekt läuft, den Status
 * umstellen – die Seite erscheint dann von selbst.
 */
export function hasPage(project: Project): boolean {
  return project.status !== "coming-soon";
}

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/** Updates eines Projekts, neueste zuerst. */
export function sortedUpdates(project: Project): Update[] {
  return [...project.updates].sort((a, b) => b.date.localeCompare(a.date));
}

/** Datum des jüngsten Updates – für die Projektkarte. Null, wenn es keins gibt. */
export function lastUpdatedAt(project: Project): string | null {
  return sortedUpdates(project)[0]?.date ?? null;
}

/** Alle Bilder eines Projekts, Kopfbild zuerst – für die Sitemap. */
export function allPhotos(project: Project): string[] {
  const photos = sortedUpdates(project).flatMap((update) => [
    ...update.images,
    ...(update.parts ?? []).flatMap((part) => part.images),
  ]);
  return [
    ...(project.hero ? [project.hero] : []),
    ...photos.map((photo) => photoOf(photo).src),
  ];
}

/** „6. September 2026" – wie man ein Datum auf Deutsch schreibt. */
export function formatDate(iso: string): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("de-CH", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** Ein Update samt dem Projekt, zu dem es gehört. */
export type UpdateWithProject = Update & { project: Project };

/**
 * Das neueste Update über alle Projekte hinweg – für „Aktuelles" auf der
 * Startseite und der Projektübersicht. Genau eines: Was zuletzt passiert
 * ist, bekommt die ganze Bühne. Null, solange es noch kein Update gibt.
 */
export function latestUpdate(): UpdateWithProject | null {
  return (
    projects
      .flatMap((project) =>
        project.updates.map((update) => ({ ...update, project })),
      )
      .sort((a, b) => b.date.localeCompare(a.date))[0] ?? null
  );
}

/**
 * Woran wir neue Ideen messen. Nicht jede wird ein Projekt – damit eine
 * durchkommt, muss sie zu dem passen, worauf wir uns verlassen, und zu dem,
 * was uns Freude macht.
 */
export const criteria: { title: string; body: string }[] = [
  {
    title: "Sinnvoll",
    body: "Am Schluss soll etwas da sein, das jemand brauchen kann. Oder wenigstens trinken.",
  },
  {
    title: "Nachhaltig",
    body: "Wir denken lieber in Jahren als in Wochenenden. Und wo wir waren, soll es nachher nicht schlechter aussehen als vorher.",
  },
  {
    title: "Macht Freude",
    body: "Wir machen das nach Feierabend und verdienen nichts daran. Dann soll es wenigstens Spass machen.",
  },
  {
    title: "Mit Leidenschaft",
    body: "Mindestens einer muss Feuer und Flamme sein. Er zieht die anderen mit, wenn im Hochsommer keiner mehr giessen will.",
  },
  {
    title: "Etwas Neues",
    body: "Es muss etwas dabei sein, das noch keiner von uns kann. Das war bis jetzt nie ein Problem.",
  },
  {
    title: "Weg vom Alltag",
    body: "Nach Muskelkater darf es sich anfühlen, nach Büro nicht.",
  },
];
