import { site, socials } from "@/content/site";

/**
 * Angaben für Suchmaschinen (JSON-LD): Wer wir sind und wo. Unsichtbar für
 * Besucher, steht nur auf der Startseite. Google liest daraus den Namen der
 * Website, das Logo und den Ort.
 */
export default function StructuredData() {
  const id = `${site.url}/#club`;

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": id,
        name: site.name,
        url: site.url,
        logo: `${site.url}/images/allgemein/ViGORE_Favicon.png`,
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
        url: site.url,
        inLanguage: "de-CH",
        publisher: { "@id": id },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // „<" ersetzen, damit ein Text nie als HTML gelesen werden kann.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
