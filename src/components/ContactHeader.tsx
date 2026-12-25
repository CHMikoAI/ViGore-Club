"use client";

import { usePathname } from "next/navigation";
import { SectionHeader } from "./ui";

/**
 * Der Kopf der Kontaktseite. Jeder Reiter hat seine eigene Überschrift, weil
 * jeder eine eigene Seite ist – auch für Google. Beide sind eine Zeile lang
 * und der Vorspann bleibt gleich, damit beim Wechsel nichts springt.
 */
export default function ContactHeader() {
  const applying = usePathname() === "/kontakt/mitglied-werden";

  return (
    <SectionHeader
      as="h1"
      label="Kontakt"
      heading={applying ? "Mitglied werden" : "Schreib uns."}
      lede="Du willst mitmachen, hast eine Frage oder findest, wir machen das mit den Trüffeln falsch? Hier bist du richtig."
    />
  );
}
