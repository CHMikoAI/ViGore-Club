import type { Metadata } from "next";
import ApplicationForm from "@/components/ApplicationForm";

export const metadata: Metadata = {
  title: "Mitglied werden im Männerclub",
  description:
    "Du suchst einen Männerclub in Graubünden? Bewirb dich beim ViGORE Club in " +
    "Chur. Ein paar Sätze genügen, wir melden uns persönlich.",
};

/**
 * Mitglied werden – die Bewerbung. Kopf, Reiter und Rahmen kommen aus
 * ../layout.tsx; hier steht nur, was in den Kasten gehört.
 *
 * Alle „Mitglied werden"-Knöpfe der Seite führen hierher, nicht auf /kontakt:
 * Wer sich bewerben will, soll nicht erst den Reiter suchen müssen.
 */
export default function ApplyPage() {
  return (
    <>
      <p className="mb-8 text-sm leading-relaxed text-muted">
        Schreib so, wie du auch reden würdest. Wir melden uns, und dann lernen
        wir uns zuerst einmal kennen.
      </p>
      <ApplicationForm />
    </>
  );
}
