/**
 * Höchstens so viele Nachrichten pro Absender und Zeitfenster.
 *
 * Gemerkt wird nur im Arbeitsspeicher des Servers. Das ist eine Bremse, keine
 * Mauer: Startet Vercel einen zweiten Server, zählt der von vorn. Die
 * eigentliche Abwehr ist BotID; hier geht es darum, dass niemand von Hand
 * oder mit einem Skript das Postfach füllt.
 */
const MAX_MESSAGES = 5;
const WINDOW_MS = 10 * 60 * 1000;

const seen = new Map<string, number[]>();

export function tooMany(sender: string, now = Date.now()): boolean {
  // Abgelaufenes wegräumen, damit der Speicher nicht wächst.
  for (const [key, times] of seen) {
    if (times.every((time) => now - time >= WINDOW_MS)) seen.delete(key);
  }

  const recent = (seen.get(sender) ?? []).filter(
    (time) => now - time < WINDOW_MS,
  );
  if (recent.length >= MAX_MESSAGES) return true;

  seen.set(sender, [...recent, now]);
  return false;
}
