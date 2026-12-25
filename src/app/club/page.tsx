import type { Metadata } from "next";
import Figure from "@/components/Figure";
import Gallery from "@/components/Gallery";
import Reveal from "@/components/Reveal";
import FitSection from "@/components/FitSection";
import ValueGrid from "@/components/ValueGrid";
import {
  ArrowLink,
  Container,
  OutlineButton,
  Section,
  SectionHeader,
} from "@/components/ui";
import { facts, founders, rhythm, trip, values } from "@/content/club";
import { galleryPhotos } from "@/lib/images";

export const metadata: Metadata = {
  title: "Wer wir sind: Männerclub aus Chur",
  description:
    "Wer hinter dem Männerclub aus Chur steckt, was bei uns im Kalender steht " +
    "und warum wir lieber Trüffel pflanzen als im Stuhlkreis sitzen.",
};

/**
 * Die Club-Seite.
 *
 *   Kopf          Kurz, wer wir sind und warum es uns gibt – direkt darunter
 *                 die harten Zahlen: wie klein und wie jung das Ganze ist
 *   01 Gründer    Bild und Vision der drei
 *   02 Rhythmus   Was fest im Kalender steht, darunter der letzte Ausflug
 *   03 Werte      Worauf wir uns verlassen
 *   04 Für wen    Passen wir zusammen?
 *   Schluss       Klingt nach dir?
 *
 * Bänder: Creme, Papier, Tiefdunkel, Creme, Papier, Espresso.
 */
export default function ClubPage() {
  return (
    <>
      {/* ── Kopf ─────────────────────────────────────────────────────────
          Ein kurzer Vorspann, dann die Zahlen. */}
      <Section band="cream" className="!pt-16 md:!pt-24">
        <Container>
          <SectionHeader
            as="h1"
            label="Der Club"
            heading="Hier muss keiner so tun, als ob."
            lede="Fast jeder hat Kollegen, mit denen er über alles redet, nur nicht über das, was ihn gerade beschäftigt. Das wollten wir ändern. Und weil wir nicht so die Typen für einen Stuhlkreis sind, pflanzen wir Trüffel."
          />

          <Reveal delay={220}>
            <dl className="mx-auto mt-14 flex max-w-3xl flex-wrap justify-center gap-x-24 gap-y-10 border-y border-line py-10 text-center">
              {facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="eyebrow">{fact.label}</dt>
                  <dd className="display-2 mt-2">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </Container>
      </Section>

      {/* ── Die Gründer ──────────────────────────────────────────────────── */}
      <Section band="paper">
        <Container>
          <SectionHeader
            number="01"
            label="Die Gründer"
            heading="Zu dritt angefangen"
          />

          <div className="mx-auto mt-12 max-w-4xl text-center">
            <Figure
              src={founders.image}
              alt={`${founders.names.join(", ")} – die Gründer des ViGORE Clubs`}
              ratio="3/2"
              sizes="(max-width: 1024px) 100vw, 56rem"
            />

            <Reveal delay={120}>
              <p className="eyebrow mt-6">{founders.names.join(" · ")}</p>
            </Reveal>
          </div>

          <div className="prose-club mx-auto mt-12 max-w-2xl text-center text-[1.0625rem] leading-relaxed">
            {founders.vision.map((paragraph, i) => (
              <Reveal key={i} delay={i * 70}>
                <p>{paragraph}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* ── Rhythmus ─────────────────────────────────────────────────────── */}
      <Section band="dark">
        <Container>
          <SectionHeader
            number="02"
            label="Rhythmus"
            heading="Was fest im Kalender steht"
          />

          <div className="mx-auto mt-14 max-w-2xl">
            {rhythm.map((entry, i) => (
              <Reveal key={entry.what} delay={i * 80}>
                <div className="border-b border-line py-8 text-center last:border-0">
                  <span className="text-[0.6875rem] uppercase tracking-[0.16em] text-accent">
                    {entry.when}
                  </span>
                  <h3 className="display-4 mt-2">{entry.what}</h3>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
                    {entry.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Der letzte Ausflug – schliesst an den Eintrag „Clubausflug" an,
              der in der Liste darüber zuunterst steht. */}
          <article className="mx-auto mt-6 max-w-4xl border-t border-line pt-14">
            <Reveal>
              <div className="text-center">
                <p className="eyebrow">{trip.label}</p>
                <h3 className="display-3 mt-3">{trip.title}</h3>
              </div>
              <div className="prose-club mx-auto mt-6 max-w-2xl text-center text-[1.0625rem] leading-relaxed text-muted">
                {trip.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <div className="mt-10">
              <Gallery photos={galleryPhotos(trip.images, trip.title)} />
            </div>

            <Reveal>
              <div className="mt-8 flex justify-center">
                <ArrowLink href={trip.link.href}>{trip.link.label}</ArrowLink>
              </div>
            </Reveal>
          </article>
        </Container>
      </Section>

      {/* ── Werte ────────────────────────────────────────────────────────── */}
      <Section band="cream">
        <Container>
          <SectionHeader
            number="03"
            label="Werte"
            heading="Worauf wir uns verlassen"
          />

          <ValueGrid values={values} />
        </Container>
      </Section>

      <FitSection number="04" />

      {/* ── Sei dabei · Ansprache ──────────────────────────────────────── */}
      <Section band="espresso">
        <Container>
          <SectionHeader
            label="Sei dabei!"
            heading="Klingt nach dir?"
            lede="Dann melde dich. Im schlimmsten Fall trinken wir zusammen etwas und merken, dass es nicht passt."
            action={
              <OutlineButton href="/kontakt/mitglied-werden" tone="light">
                Mitglied werden
              </OutlineButton>
            }
          />
        </Container>
      </Section>
    </>
  );
}
