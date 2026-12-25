/**
 * Bettet Angaben für Suchmaschinen (JSON-LD) in die Seite ein. Was drinsteht,
 * kommt aus src/lib/structuredData.ts.
 */
export default function StructuredData({ data }: { data: object }) {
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
