import type { MetadataRoute } from "next";
import { founders, trip } from "@/content/club";
import {
  allPhotos,
  hasPage,
  lastUpdatedAt,
  latestUpdate,
  photoOf,
  projects,
} from "@/content/projects";
import { site } from "@/content/site";

/**
 * /sitemap.xml – die Seiten, die in der Suche erscheinen sollen.
 *
 * Projekte kommen von selbst dazu, samt dem Datum ihres letzten Updates und
 * ihren Fotos für die Bildersuche. Die Anmeldung sowie Impressum und
 * Datenschutz stehen bewusst nicht drin: danach sucht niemand. Eine neue Seite
 * ausserhalb der Projekte hier ergänzen.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const newest = latestUpdate()?.date;
  const full = (src: string) => `${site.url}${src}`;

  return [
    { url: site.url, lastModified: newest },
    {
      url: `${site.url}/club`,
      images: [founders.image, ...trip.images.map((p) => photoOf(p).src)].map(full),
    },
    { url: `${site.url}/projekte`, lastModified: newest },
    ...projects.filter(hasPage).map((project) => ({
      url: `${site.url}/projekte/${project.slug}`,
      lastModified: lastUpdatedAt(project) ?? undefined,
      images: allPhotos(project).map(full),
    })),
    { url: `${site.url}/kontakt` },
    { url: `${site.url}/kontakt/mitglied-werden` },
  ];
}
