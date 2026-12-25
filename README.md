# ViGORE Club – Website

Next.js 16 (App Router), React 19, Tailwind v4. Deutsch, mehrseitig, ohne CMS –
Inhalte stehen als TypeScript-Dateien unter `src/content/` und werden im Code
gepflegt.

## Loslegen

```bash
npm install
npm run dev
```

Dann im Browser **http://localhost:3100** öffnen.

Der Port ist bewusst auf 3100 festgelegt und nicht auf dem üblichen 3000:
auf diesem Rechner läuft dort ein anderes Projekt. So kommen sich die beiden
nie in die Quere.

Zum Beenden im Terminal `Strg + C`.

---

## Die vier Dinge, die du am häufigsten machen wirst

### 1. Ein Bild einfügen

Auf jedem Platzhalter steht der Pfad, der dort erwartet wird – zum Beispiel
`images/projekte/most/hero.jpg`. Leg die Datei unter `public/` genau so ab
(also `public/images/projekte/most/hero.jpg`) und lade die Seite neu.

Die Ordner sind angelegt: `allgemein/` für alles, was zu keinem Projekt
gehört, und unter `projekte/` ein Ordner pro Projekt. Details, die
vollständige Liste und Hinweise zu Format und Grösse:
[`public/images/README.md`](public/images/README.md)

### 2. Ein Update schreiben

Es gibt keinen getrennten Journal-Bereich. Was passiert, steht direkt beim
Projekt. In `src/content/projects.ts` beim passenden Projekt oben in `updates`
einen Eintrag ergänzen:

```ts
{
  date: "2026-11-14",            // YYYY-MM-DD, sortiert sich von selbst
  title: "Der erste Frost",
  body: ["Erster Absatz.", "Zweiter Absatz."],
  images: [
    "/images/projekte/trueffelplantage/2026-11-14-01.jpg",
    { src: "/images/projekte/trueffelplantage/2026-11-14-02.jpg",
      caption: "Die Bildunterschrift.",               // steht unter dem Bild
      alt: "Was auf dem Bild zu sehen ist" },         // für Google und Blinde
  ],
}
```

Es erscheint sofort auf der Projektseite, und die Projektkarte zeigt das Datum
als Lebenszeichen an. Bilder lassen sich anklicken und gross anschauen; die
Bildunterschrift steht darunter und in der Vergrösserung.

Ein langer Tag lässt sich mit `parts` in Teile gliedern – etwa Vormittag und
Nachmittag, jeder mit eigenem Text und eigenen Bildern. Wie das aussieht,
zeigt der Mosttag in `projects.ts`.

### 3. Ein Projekt ergänzen oder ändern

Ebenfalls `src/content/projects.ts`. Jedes Projekt bekommt automatisch eine
eigene Seite unter `/projekte/<slug>`.

Status-Möglichkeiten: `"laufend"`, `"erhaeltlich"`, `"bald"`, `"coming-soon"`.
Mit `"coming-soon"` erscheint nur eine Karte, keine Seite. Gibt es noch kein
Bild, steht darauf gross das Wort aus `teaser` – so kündigt die Karte «2027»
das nächste Projekt an.

### 4. Etwas an der Gestaltung ändern

Farben, Schriftgrössen und Animationen stehen alle in `src/app/globals.css`,
ganz oben im `@theme`-Block. Das ist der eine Ort dafür.

Die Schriften – Cormorant Garamond für Überschriften, Inter für den Fliesstext –
werden in `src/lib/fonts.ts` geladen. Wenn dort je eine andere Schrift kommt,
muss auch `--wordmark-ratio` in `globals.css` neu gemessen werden: daraus
rechnet der grosse ViGORE-Schriftzug im Footer seine Grösse, damit er exakt so
breit ist wie der Inhalt.

---

## Wo was liegt

```
src/
├─ app/                    Die Seiten (eine Datei = eine Adresse)
│  ├─ page.tsx             Startseite
│  ├─ club/                /club
│  ├─ projekte/            /projekte und /projekte/<slug>
│  ├─ kontakt/             /kontakt (Club kontaktieren) und
│  │                       /kontakt/mitglied-werden (Bewerbung)
│  ├─ mitglieder/          /mitglieder – Anmeldung, darunter der Weg hinein
│  ├─ api/kontakt/         nimmt die Formulare entgegen
│  └─ globals.css          ← Farben, Schriftgrössen, Animationen
│
├─ content/                ← die Inhalte, ohne Code
│  ├─ site.ts              E-Mail, Adresse, Navigation, Social Media
│  ├─ projects.ts          Projekte samt ihren Updates
│  ├─ club.ts              Werte, Rhythmus, letzter Ausflug, Zitat
│  └─ mitglieder.ts        Ablauf der Bewerbung
│
├─ components/             Bausteine (Header, Footer, Karten, Formulare)
└─ lib/fonts.ts            ← Schriftwahl
```

---

## Mitgliederbereich und Bewerbung

Der Knopf rechts im Header führt auf `/mitglieder`: zuerst die Anmeldung,
darunter «Mitglied werden» mit dem Ablauf in drei Schritten
(`src/content/mitglieder.ts`) und dem Knopf zur Bewerbung.

- **Bewerbung** liegt auf der Kontaktseite: `/kontakt/mitglied-werden`. Dort
  wählt man über zwei Reiter zwischen «Mitglied werden» (Bewerbung) und «Club
  kontaktieren» (Nachricht). Alle «Mitglied werden»-Knöpfe der Seite führen
  direkt auf den Bewerbungs-Reiter. Die Bewerbung geht denselben Weg wie das
  Kontaktformular (siehe unten) und landet als E-Mail mit Betreff
  «Bewerbung: Name» bei euch.
- **Anmeldung** ist vorbereitet, aber noch ohne Funktion – wer sie abschickt,
  sieht einen Hinweis, dass der Bereich im Aufbau ist. Der eigentliche
  Mitgliederbereich kommt später unter `/mitglieder/…` dazu; das Formular in
  `src/components/LoginForm.tsx` muss dann nur noch an die Anmeldung
  angeschlossen werden.

**Farben ändern:** `src/app/globals.css`, ganz oben im `@theme`-Block. Von dort
kommt alles – Creme, Espresso, das Messing des Akzents, die dunklen Bänder.

---

## So schreiben wir

Damit neue Texte gleich klingen wie die alten:

- **Erzählen, was passiert ist.** «Nach zwei Stunden bücken war es ein richtiger
  Krampf» sagt mehr als «Zusammenhalt entsteht durch gemeinsame Arbeit».
- **Trocken statt lustig.** Der Humor geht auf unsere eigenen Kosten, nie auf die
  des Lesers. Ein Spruch pro Absatz genügt, Wortspiele lassen wir bleiben.
- **Ernst, wo es ernst ist.** Wenn es jemandem nicht gut geht, kommt kein Witz.
- **So schreiben, wie man redet.** Du und wir, normale Sätze, ruhig ein
  Helvetismus. Kein Gedankenstrich in jedem zweiten Satz, kein bedeutungsvoller
  Schlusssatz.
- **Nicht verwenden:** exklusiv, Gemeinschaft, Mindset, persönliche Entwicklung,
  authentisch, «mehr als nur ein Club». Einzige Ausnahme ist der Einstieg auf der
  Startseite, der bleibt bewusst, wie er war.

---

## Social Media verlinken

In `src/content/site.ts` steht bei Instagram und LinkedIn aktuell `href: null`.
Solange das so ist, sind die Icons im Footer ausgeblendet. Sobald ein Kanal
steht, einfach die URL eintragen – das Icon erscheint von selbst.

---

## Vorschaubild beim Teilen

Wer einen Link in WhatsApp, iMessage oder LinkedIn teilt, sieht
`src/app/opengraph-image.jpg`. Zum Austauschen die Datei ersetzen: JPG, genau
1200 × 630 Pixel, unter 300 KB (WhatsApp lässt grosse Bilder weg). Der
Alternativtext steht daneben in `opengraph-image.alt.txt`.

Titel und Beschreibung der Vorschau kommen von der jeweiligen Seite. WhatsApp
und Co. merken sich eine Vorschau eine Weile – nach einer Änderung zeigt ein
früher geteilter Link deshalb noch das alte Bild.

---

## Formulare: E-Mail-Versand einschalten

Ohne Konfiguration funktionieren Kontakt-, Bestell- und Bewerbungsformular
bereits: sie öffnen das Mailprogramm mit fertig ausgefülltem Text. Es geht
also nichts verloren.

Für echten Versand direkt vom Server ein Konto bei [Resend](https://resend.com)
anlegen, die Domain `vigore-club.ch` verifizieren und zwei Umgebungsvariablen
setzen (lokal in `.env.local`, auf Vercel unter Settings → Environment
Variables):

```
RESEND_API_KEY=re_...
CONTACT_FROM=website@vigore-club.ch
```

Mehr ist nicht nötig. Details in `src/app/api/kontakt/route.ts`.

**Spam-Schutz:** Beim Absenden prüft Vercel BotID unsichtbar, ob ein Mensch
davorsitzt (`src/instrumentation-client.ts`), und pro Absender gehen höchstens
fünf Nachrichten in zehn Minuten durch. Lokal ist die Prüfung ausgeschaltet. Wer
fälschlich hängen bleibt, sieht die Fehlermeldung mit eurer Mailadresse.

---

## Bei Google gefunden werden

`/sitemap.xml` und `/robots.txt` entstehen von selbst aus `src/app/sitemap.ts`
und `src/app/robots.ts`; neue Projekte kommen automatisch dazu. Die Angaben zum
Club (Name, Logo, Ort) sowie Preis und Produkt beim Most liefert
`src/lib/structuredData.ts` aus den Inhaltsdateien.

Wenn ihr etwas Neues schreibt, helfen drei Dinge:

- **Titel und Beschreibung** im Suchresultat: beim Projekt unter `seo`, bei den
  übrigen Seiten oben in der `page.tsx`. Jede Seite braucht eigene, mit den
  Wörtern, nach denen man sucht. Der Witz darf auf der Seite stehen.
- **Bilder beschreiben:** `alt` sagt nüchtern, was zu sehen ist, die
  Unterschrift darf frech sein.
- **Updates schreiben.** Das ist das Wirksamste: Google merkt, ob eine Seite
  lebt.

Einmal von Hand nötig: in der [Google Search
Console](https://search.google.com/search-console) unter «Sitemaps» die Adresse
`https://vigore-club.ch/sitemap.xml` einreichen.

---

## Veröffentlichen (Vercel)

Der Code liegt auf GitHub: https://github.com/CHMikoAI/ViGore-Club

1. Auf [vercel.com](https://vercel.com) mit GitHub anmelden und das
   Repository `CHMikoAI/ViGore-Club` importieren – Next.js wird automatisch
   erkannt, es sind keine Einstellungen nötig.
2. Unter Settings → Domains `vigore-club.ch` **und** `www.vigore-club.ch`
   hinzufügen und die DNS-Einträge beim Domain-Anbieter anpassen. Beide!
   Fehlt `www`, gibt es dafür kein Zertifikat, und wer die Seite mit `www.`
   aufruft, sieht «Your connection is not private». Die Hauptadresse ist die
   ohne www (`src/content/site.ts`); `www` leitet dorthin um.
3. Falls Mailversand gewünscht: die beiden Variablen von oben eintragen.

Danach baut Vercel bei jedem Push auf `main` automatisch neu. Vor dem Push
lokal einmal `npm run build` laufen lassen – das findet Fehler, bevor es
jemand anderes tut.

---

## Noch zu erledigen

- [x] Echte Fotos eingesetzt (siehe `public/images/README.md`)
- [ ] Alle Texte gegenlesen – die Entwürfe in `src/content/` stammen von mir
      und sollten in eure eigene Sprache
- [ ] `src/app/datenschutz/page.tsx`: Hosting steht jetzt auf Vercel und der
      Formular-Abschnitt beschreibt das neue Formular statt Google Forms.
      Bitte vor dem Livegang prüfen.
- [ ] Instagram- und LinkedIn-Links eintragen
- [ ] Entscheiden, ob Mitglieder mit Namen und Gesicht auftauchen
- [ ] Mitgliederbereich bauen: Anmeldung anschliessen (`LoginForm.tsx`),
      geschützte Seiten unter `/mitglieder/…`
- [x] Schrift gesetzt: Cormorant Garamond wie auf der bisherigen Website
