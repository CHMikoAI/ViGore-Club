import { initBotId } from "botid/client/core";

/**
 * Spam-Schutz der Formulare (Vercel BotID). Läuft unsichtbar: Beim Absenden
 * prüft der Browser im Hintergrund, ob ein Mensch davorsitzt. Geladen wird
 * dafür erst dann etwas, nicht schon beim Öffnen der Seite.
 *
 * Die Gegenprüfung steht in src/app/api/kontakt/route.ts. Beide Stellen
 * gehören zusammen – steht eine Adresse nur dort, gilt jede Anfrage als Bot.
 */
initBotId({
  protect: [{ path: "/api/kontakt", method: "POST" }],
});
