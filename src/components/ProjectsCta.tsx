import { Container, OutlineButton, Section, SectionHeader } from "./ui";

/**
 * Der Schlussabschnitt der Projektübersicht und jeder einzelnen Projektseite –
 * wortgleich, deshalb hier einmal statt mehrfach.
 *
 * Bewusst breiter als „Mitglied werden": hier darf sich auch melden, wer nur
 * eine Idee hat und noch gar nicht dabei ist. Deshalb „Melde dich".
 */
export default function ProjectsCta() {
  return (
    <Section band="espresso">
      <Container>
        <SectionHeader
          label="Sei dabei!"
          heading="Mithelfen oder selbst eine Idee?"
          lede="Du willst mitanpacken oder hast einen Vorschlag, der uns den nächsten Sommer kostet? Beides willkommen."
          action={
            <OutlineButton href="/kontakt" tone="light">
              Melde dich
            </OutlineButton>
          }
        />
      </Container>
    </Section>
  );
}
