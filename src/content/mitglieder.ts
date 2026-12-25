/**
 * Inhalte des Mitgliederbereichs – genauer: seiner Tür unter /mitglieder.
 * Der geschützte Bereich dahinter kommt später; was hier steht, betrifft
 * die Anmeldung und die Bewerbung.
 */

/**
 * So läuft eine Bewerbung ab. Steht auf /mitglieder neben dem Login, damit
 * niemand ins Leere schreibt: Wer sich meldet, weiss vorher, was folgt.
 */
export const applicationSteps: { title: string; body: string }[] = [
  {
    title: "Du schreibst uns",
    body: "Wer du bist und was du gern anpacken würdest. Ein paar Sätze genügen, ein Lebenslauf macht uns eher nervös.",
  },
  {
    title: "Wir lernen uns kennen",
    body: "Am liebsten gleich bei einem Projekt. Zieh etwas an, das dreckig werden darf.",
  },
  {
    title: "Dann entscheiden beide",
    body: "Passt es, bist du dabei. Passt es nicht, sagen wir uns das wie Erwachsene.",
  },
];
