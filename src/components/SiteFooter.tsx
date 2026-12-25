import Link from "next/link";
import { InstagramIcon, LinkedinIcon } from "./icons";
import Wordmark from "./Wordmark";
import { legalLinks, site, socials } from "@/content/site";

/**
 * Der Footer der bisherigen Website: Kontakt und Rechtliches links, Social
 * und Copyright rechts – darunter der grosse ViGORE-Schriftzug.
 *
 * Social-Icons erscheinen nur für Kanäle mit Adresse (src/content/site.ts).
 * Der rechte Block sitzt unten, damit das Copyright auch ohne Icons auf einer
 * Linie mit dem letzten Link links steht.
 *
 * Bewusst NICHT mittig, obwohl der Rest der Seite auf der Achse sitzt: die
 * zwei Blöcke links und rechts geben dem Fuss eine Breite, die ein mittiger
 * Stapel nicht hat, und der Schriftzug darunter spannt ohnehin über alles.
 */

const ICONS = {
  instagram: InstagramIcon,
  linkedin: LinkedinIcon,
} as const;

export default function SiteFooter() {
  const channels = socials.filter((social) => social.href);

  return (
    <footer className="relative overflow-hidden border-t border-line bg-cream">
      <div className="mx-auto max-w-[1400px] px-5 pt-10 md:px-8">
        <div className="flex flex-wrap items-start justify-between gap-10 text-sm">
          <div className="space-y-3 md:space-y-6">
            {/* Auf dem Handy sind die Links 44px hoch, damit der Daumen sie
                trifft; ab Tablet stehen sie so dicht wie der Text. */}
            <div className="md:space-y-1">
              <a
                href={`mailto:${site.email}`}
                className="flex min-h-11 items-center text-accent md:min-h-0"
              >
                <span className="link-quiet w-full">{site.email}</span>
              </a>
              <p className="text-muted">{site.location}</p>
            </div>

            <div className="md:space-y-2">
              {legalLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="flex min-h-11 items-center font-medium md:min-h-0"
                >
                  <span className="link-quiet w-full">{link.label}</span>
                </Link>
              ))}
            </div>
          </div>

          <div className="ml-auto flex flex-col items-end gap-6 self-end">
            {channels.length > 0 ? (
              <div className="flex items-center gap-3">
                {channels.map((social) => {
                  const Icon = ICONS[social.name];

                  return (
                    <a
                      key={social.name}
                      href={social.href ?? undefined}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={social.label}
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-espresso text-cream transition-colors duration-200 hover:bg-brass"
                    >
                      <Icon className="h-[1.15rem] w-[1.15rem]" aria-hidden />
                    </a>
                  );
                })}
              </div>
            ) : null}

            <p className="w-full text-right text-xs text-muted">
              © {new Date().getFullYear()} {site.name}. Alle Rechte vorbehalten.
            </p>
          </div>
        </div>
      </div>

      {/*
        Der Schriftzug sitzt in derselben Spalte wie der Inhalt darüber – er
        ist also genau so breit wie die Seite, nicht wie das Fenster, und
        schliesst links und rechts bündig mit dem Text ab.

        .wordmark-band misst dazu seine eigene Breite; .wordmark rechnet daraus
        die Schriftgrösse, die das Wort exakt füllen lässt (siehe globals.css).
        Er steht im normalen Fluss, bringt seine Höhe also selbst mit.
      */}
      <div className="mx-auto max-w-[1400px] px-5 pt-10 md:px-8">
        <div className="wordmark-band">
          <Wordmark />
        </div>
      </div>
    </footer>
  );
}
