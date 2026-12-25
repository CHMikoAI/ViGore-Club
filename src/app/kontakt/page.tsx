import type { Metadata } from "next";
import InquiryForm from "@/components/InquiryForm";

export const metadata: Metadata = {
  title: "Kontakt",
  description:
    "Interesse am ViGORE Club in Chur, eine Frage zu einem Projekt oder ein " +
    "Trüffeltipp? Schreib uns, wir lesen alles selbst.",
};

/**
 * Club kontaktieren – das allgemeine Formular. Kopf, Reiter und Rahmen kommen
 * aus layout.tsx; hier steht nur, was in den Kasten gehört.
 */
export default function ContactPage() {
  return (
    <>
      <p className="mb-8 text-sm leading-relaxed text-muted">
        Frage, Idee, Trüffeltipp: Schreib einfach drauflos.
      </p>
      <InquiryForm topic="club" />
    </>
  );
}
