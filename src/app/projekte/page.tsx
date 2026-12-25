import type { Metadata } from "next";
import LatestUpdate from "@/components/LatestUpdate";
import ProjectCard from "@/components/ProjectCard";
import ProjectsCta from "@/components/ProjectsCta";
import ValueGrid from "@/components/ValueGrid";
import {
  Container,
  PageHeader,
  Section,
  SectionHeader,
} from "@/components/ui";
import { criteria, projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Projekte: Trüffelplantage und Most",
  description:
    "Eine Trüffelplantage in Graubünden, selbst gepresster Most und viele " +
    "Ideen für 2027: woran unser Männerclub gerade ist.",
};

/**
 * Die Projektübersicht – der Ort, an dem man sieht, was der Club tut.
 *
 *   Kopf          Kurz, warum gemeinsame Projekte unsere Identität sind –
 *                 mehr Erklärung braucht es hier nicht, die Projekte selbst
 *                 erklären es besser
 *   01 Aktuelles  Das neueste Update über alle Projekte hinweg (LatestUpdate,
 *                 wortgleich mit der Startseite)
 *   02 Projekte   Alle Vorhaben als Karten
 *   03 Kriterien  Was ein Projekt können muss
 *   Schluss       Dabei sein – oder selbst etwas anstossen
 *
 * Bänder: Creme, Tiefdunkel, Creme, Papier, Espresso.
 */
export default function ProjectsPage() {
  return (
    <>
      {/* ── Kopf ─────────────────────────────────────────────────────────── */}
      <PageHeader
        eyebrow="Projekte"
        title="Ohne Projekte wären wir ein Stammtisch."
        lede="Nichts gegen Stammtische. Aber beim Arbeiten lernt man sich besser kennen, und am Schluss hat man erst noch etwas in der Hand. Meistens Erde."
      />

      {/* ── Aktuelles ────────────────────────────────────────────────── */}
      <LatestUpdate number="01" />

      {/* ── Alle Projekte ────────────────────────────────────────────────── */}
      <Section band="cream">
        <Container>
          <SectionHeader
            number="02"
            label="Alle Projekte"
            heading="Woran wir gerade sind"
            lede="Bei jedem Projekt steht der ganze Verlauf, vom ersten Loch bis zur neusten Ausrede."
          />

          <div className="mx-auto mt-14 grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, i) => (
              <ProjectCard
                key={project.slug}
                project={project}
                delay={i * 80}
              />
            ))}
          </div>
        </Container>
      </Section>

      {/* ── Kriterien ────────────────────────────────────────────────────
          Dasselbe Raster wie die Werte – die Kriterien sind im Grunde die
          Werte, angewandt auf die Frage, ob eine Idee ein Projekt wird. */}
      <Section band="paper">
        <Container>
          <SectionHeader
            number="03"
            label="Kriterien"
            heading="Was ein Projekt können muss"
            lede="Ideen haben wir mehr als freie Wochenenden. Darum muss jede zuerst hier durch."
          />

          <ValueGrid values={criteria} />
        </Container>
      </Section>

      <ProjectsCta />
    </>
  );
}
