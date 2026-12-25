import type { ReactNode } from "react";

/**
 * Wie Reveal, aber für das, was beim Öffnen der Seite zuoberst steht.
 *
 * Reveal macht seinen Inhalt unsichtbar, bis JavaScript geladen ist. Weiter
 * unten merkt das niemand; zuoberst schaut man auf einem langsamen Handy zwei
 * Sekunden auf eine leere Fläche, und Google misst genau das. Hier ist der
 * Text deshalb vom ersten Moment an lesbar und gleitet nur noch hoch. Die
 * Bewegung steht in globals.css (.reveal-now) und braucht kein JavaScript.
 */
export default function RevealNow({ children }: { children: ReactNode }) {
  return <div className="reveal-now">{children}</div>;
}
