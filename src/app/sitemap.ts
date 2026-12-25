import type { MetadataRoute } from "next";
import {
  hasPage,
  lastUpdatedAt,
  latestUpdate,
  projects,
} from "@/content/projects";
import { site } from "@/content/site";

/**
 * /sitemap.xml – die Seiten, die in der Suche erscheinen sollen.
 *
 * Projekte kommen von selbst dazu, samt dem Datum ihres letzten Updates. Die
 * Anmeldung sowie Impressum und Datenschutz stehen bewusst nicht drin: danach
 * sucht niemand. Eine neue Seite ausserhalb der Projekte hier ergänzen.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const newest = latestUpdate()?.date;

  return [
    { url: site.url, lastModified: newest },
    { url: `${site.url}/club` },
    { url: `${site.url}/projekte`, lastModified: newest },
    ...projects.filter(hasPage).map((project) => ({
      url: `${site.url}/projekte/${project.slug}`,
      lastModified: lastUpdatedAt(project) ?? undefined,
    })),
    { url: `${site.url}/kontakt` },
    { url: `${site.url}/kontakt/mitglied-werden` },
  ];
}
