import { hasPage, type Project } from "@/content/projects";
import { site, socials } from "@/content/site";

/**
 * Angaben für Suchmaschinen (JSON-LD), für Besucher unsichtbar.
 *
 * Alles kommt aus den Inhaltsdateien, hier steht nichts Eigenes: Google
 * verlangt, dass diese Angaben mit dem übereinstimmen, was auf der Seite zu
 * lesen ist. Eingebaut werden sie mit src/components/StructuredData.tsx.
 */

const clubId = `${site.url}/#club`;

/** Wer wir sind und wo – für die Startseite. Name, Logo und Ort des Clubs. */
export function clubData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": clubId,
        name: site.name,
        url: site.url,
        logo: `${site.url}/icon.png`,
        image: `${site.url}/images/allgemein/gruender.jpg`,
        description: site.description,
        email: site.email,
        foundingDate: "2026",
        address: { "@type": "PostalAddress", ...site.address },
        sameAs: socials.flatMap((social) => social.href ?? []),
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        name: site.name,
        alternateName: "ViGORE",
        url: site.url,
        inLanguage: "de-CH",
        publisher: { "@id": clubId },
      },
    ],
  };
}

/**
 * Für eine Projektseite: der Pfad dorthin (steht bei Google über dem Titel)
 * und, solange es etwas zu kaufen gibt, das Produkt mit Preis.
 */
export function projectData(project: Project) {
  const url = `${site.url}/projekte/${project.slug}`;

  const path = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { name: site.name, item: site.url },
      { name: "Projekte", item: `${site.url}/projekte` },
      { name: project.title, item: url },
    ].map((step, i) => ({ "@type": "ListItem", position: i + 1, ...step })),
  };

  const product =
    project.order && hasPage(project) && project.status === "erhaeltlich"
      ? {
          "@type": "Product",
          "@id": `${url}#produkt`,
          name: `${project.title}, ${project.order.pack}`,
          description: project.seo?.description ?? project.summary,
          image: project.hero ? `${site.url}${project.hero}` : undefined,
          brand: { "@type": "Brand", name: site.name },
          offers: {
            "@type": "Offer",
            url: `${url}#bestellen`,
            price: project.order.price,
            priceCurrency: "CHF",
            availability: "https://schema.org/InStock",
            seller: { "@type": "Organization", "@id": clubId, name: site.name },
          },
        }
      : null;

  return {
    "@context": "https://schema.org",
    "@graph": product ? [path, product] : [path],
  };
}
