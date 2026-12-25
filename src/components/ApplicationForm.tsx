"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import {
  ErrorNotice,
  FIELD,
  HandoffNotice,
  Honeypot,
  LABEL,
  Optional,
  SentNotice,
  SubmitButton,
  mailtoFor,
  submitToKontakt,
  type FormState,
} from "./forms";

/**
 * Die Bewerbung um eine Mitgliedschaft. Steht auf /mitglieder.
 *
 * Bewusst kurz: Name, Kontakt, Wohnort – und ein Feld für das, was zählt.
 * Alles Weitere klärt sich beim Treffen. Die Bestätigung „gelesen, für wen
 * der Club ist“ ist kein Formalismus, sondern die erste kleine Hürde: Wer
 * sie nimmt, hat sich mit uns beschäftigt.
 *
 * Geht denselben Weg wie das Kontaktformular (/api/kontakt, Thema
 * „bewerbung“), mit derselben Ausweichlösung über das Mailprogramm.
 *
 * Die IDs sind mit „bewerbung-“ vorangestellt, weil auf derselben Seite das
 * Login steht und „email“ sonst zweimal vorkäme.
 */
export default function ApplicationForm() {
  const [state, setState] = useState<FormState>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    setState("sending");
    const next = await submitToKontakt(
      { ...data, topic: "bewerbung" },
      mailtoFor("Bewerbung ViGORE Club", [
        `Name: ${data.name ?? ""}`,
        `E-Mail: ${data.email ?? ""}`,
        data.phone ? `Telefon: ${data.phone}` : null,
        `Wohnort: ${data.place ?? ""}`,
        "",
        "Warum ich dabei sein will:",
        data.message ?? "",
        data.source ? "" : null,
        data.source ? `Auf euch gekommen über: ${data.source}` : null,
      ]),
    );

    if (next === "sent") form.reset();
    setState(next);
  }

  if (state === "sent") {
    return (
      <SentNotice title="Angekommen.">
        Danke für deine Bewerbung! Wir lesen sie alle und melden uns persönlich
        bei dir. Gib uns ein paar Tage.
      </SentNotice>
    );
  }

  if (state === "handoff") return <HandoffNotice />;

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <Honeypot />

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="bewerbung-name" className={LABEL}>
            Name
          </label>
          <input
            id="bewerbung-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            maxLength={120}
            className={`${FIELD} mt-2`}
          />
        </div>

        <div>
          <label htmlFor="bewerbung-email" className={LABEL}>
            E-Mail
          </label>
          <input
            id="bewerbung-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            maxLength={200}
            className={`${FIELD} mt-2`}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="bewerbung-phone" className={LABEL}>
            Telefon <Optional />
          </label>
          <input
            id="bewerbung-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            maxLength={40}
            className={`${FIELD} mt-2`}
          />
        </div>

        <div>
          <label htmlFor="bewerbung-place" className={LABEL}>
            Wohnort
          </label>
          <input
            id="bewerbung-place"
            name="place"
            type="text"
            required
            autoComplete="address-level2"
            maxLength={120}
            placeholder="z. B. Chur"
            className={`${FIELD} mt-2`}
          />
        </div>
      </div>

      <div>
        <label htmlFor="bewerbung-message" className={LABEL}>
          Warum willst du dabei sein?
        </label>
        <textarea
          id="bewerbung-message"
          name="message"
          rows={6}
          required
          maxLength={4000}
          placeholder="Wer bist du, was packst du gern an und warum gerade bei uns?"
          className={`${FIELD} mt-2 resize-y`}
        />
      </div>

      <div>
        <label htmlFor="bewerbung-source" className={LABEL}>
          Wie bist du auf uns gekommen? <Optional />
        </label>
        <input
          id="bewerbung-source"
          name="source"
          type="text"
          maxLength={200}
          placeholder="Empfehlung, Instagram, Zufall …"
          className={`${FIELD} mt-2`}
        />
      </div>

      {/* Die Bestätigung. accent-brass färbt das native Kästchen in der
          Akzentfarbe – ohne eigenes Widget, das auf jedem Gerät nachgebaut
          werden müsste. */}
      <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-muted">
        <input
          type="checkbox"
          name="gelesen"
          required
          className="mt-0.5 h-5 w-5 shrink-0 accent-brass"
        />
        <span>
          Ich habe gelesen,{" "}
          {/* Kein link-quiet: Der Link läuft auf dem Handy über zwei Zeilen,
              und die gezeichnete Linie sässe nur unter der letzten. */}
          <Link
            href="/club#fuer-wen"
            className="text-on-surface underline decoration-current/30 underline-offset-4 transition-colors duration-200 hover:decoration-current"
          >
            für wen der Club passt und für wen eher nicht
          </Link>
          .
        </span>
      </label>

      {state === "error" ? <ErrorNotice /> : null}

      <SubmitButton sending={state === "sending"}>
        Bewerbung absenden
      </SubmitButton>

      <p className="mx-auto max-w-md text-center text-xs leading-relaxed text-muted">
        Mit dem Absenden bist du einverstanden, dass wir deine Angaben für die
        Bearbeitung deiner Bewerbung verwenden. Mehr dazu in der{" "}
        <Link href="/datenschutz" className="link-quiet">
          Datenschutzerklärung
        </Link>
        .
      </p>
    </form>
  );
}
