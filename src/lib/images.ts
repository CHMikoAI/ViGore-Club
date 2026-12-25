import fs from "node:fs";
import path from "node:path";
import type { GalleryPhoto } from "@/components/Gallery";
import { photoOf, type Photo } from "@/content/projects";

/**
 * Gibt es die Bilddatei unter public/? Läuft auf dem Server zur Renderzeit.
 *
 * Damit das auch auf Vercel funktioniert, ist public/images in next.config.ts
 * unter `outputFileTracingIncludes` eingetragen. Nur für Server-Komponenten –
 * im Browser gibt es kein Dateisystem.
 */
export function imageExists(src: string): boolean {
  // Nur Pfade aus den eigenen Inhaltsdateien, trotzdem eng gehalten.
  if (!src.startsWith("/") || src.includes("..")) return false;
  try {
    return fs.existsSync(path.join(process.cwd(), "public", src));
  } catch {
    return false;
  }
}

/**
 * Ist das JPG ein Querformat? Liest Breite und Höhe aus dem Dateikopf.
 * Im Zweifel nein – dann wählt der Browser einfach die kleinere Datei.
 */
function isLandscape(src: string): boolean {
  if (!/\.jpe?g$/i.test(src) || !imageExists(src)) return false;

  const file = fs.readFileSync(path.join(process.cwd(), "public", src));
  let i = 2;
  while (i + 9 < file.length && file[i] === 0xff) {
    const marker = file[i + 1];
    // SOF-Marker (C0–CF, ohne C4, C8, CC): hier stehen die Masse.
    if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
      return file.readUInt16BE(i + 7) > file.readUInt16BE(i + 5);
    }
    i += 2 + file.readUInt16BE(i + 2);
  }
  return false;
}

/**
 * Macht aus den Bildern eines Updates oder Ausflugs das, was die Galerie braucht – samt
 * der Frage, ob die Datei schon da ist. Die kann nur der Server beantworten.
 */
export function galleryPhotos(images: Photo[], context: string): GalleryPhoto[] {
  return images.map((image, i) => {
    const { src, caption, alt } = photoOf(image);
    return {
      src,
      caption,
      alt: alt ?? caption ?? `${context} – Bild ${i + 1}`,
      exists: imageExists(src),
      landscape: isLandscape(src),
    };
  });
}
