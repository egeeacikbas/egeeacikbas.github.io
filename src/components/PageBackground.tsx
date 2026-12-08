import type { SiteConfig } from "@/lib/types";

/**
 * Sabit, tüm ekranı kaplayan fotoğraf arka planı. Hangi fotoğrafın
 * kullanılacağı `data.ts` içindeki `site.background` ayarından gelir.
 *
 * Fotoğraflar (ikisi de CC0; kaynak gösterimi zorunlu değildir):
 *  - waves:  Lance Asper, "Ocean waves drone view of Palm Coast beach"
 *  - sunset: Colin Maynard, "Ocean view towards the pale yellow horizon"
 *  - sunset2: Ivano Giambattista, "Sunset over the sea near Sozopol 1"
 *
 * Her fotoğrafın kendi renk filtresi ve perde yoğunluğu vardır:
 *  - waves: hafif sepya ile vintage tona çekilir.
 *  - sunset / sunset2: gerçek renkleri korunur (sepya yok, hafif doygunluk artışı),
 *    perde kenarlarda neredeyse tamamen açılır.
 */
type PhotoBackground = Exclude<SiteConfig["background"], "paper">;

const BACKGROUNDS: Record<
  PhotoBackground,
  { image: string; filter: string; edge: number; center: number; mobile: number }
> = {
  waves: {
    image: "url('/waves-bg.jpg')",
    filter: "sepia(0.22) saturate(0.95)",
    edge: 0.18,
    center: 0.88,
    mobile: 0.9,
  },
  sunset: {
    image: "url('/sunset-bg.jpg')",
    filter: "saturate(1.15) contrast(1.05)",
    edge: 0,
    center: 0.74,
    mobile: 0.8,
  },
  sunset2: {
    image: "url('/sunset2-bg.jpg')",
    filter: "saturate(1.1) contrast(1.05)",
    edge: 0,
    center: 0.76,
    mobile: 0.82,
  },
};

/** Kâğıt rengi (globals.css --background ile aynı) */
const paper = (alpha: number) => `rgb(236 224 194 / ${alpha})`;

export function PageBackground({
  background,
}: {
  background: SiteConfig["background"];
}) {
  // Fotoğrafsız: tek renk kâğıt zemin + kırçıl benekler.
  if (background === "paper") {
    return (
      <div aria-hidden className="fixed inset-0 -z-10 bg-background">
        <div className="paper-grain absolute inset-0" />
      </div>
    );
  }

  const bg = BACKGROUNDS[background];
  const nearCenter = Math.max(bg.center - 0.04, 0);

  return (
    <div aria-hidden className="fixed inset-0 -z-10">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: bg.image, filter: bg.filter }}
      />
      {/* Kâğıt perdesi. Mobilde düz; geniş ekranda kenarlarda şeffaf, ortada (metin alanında) yoğun */}
      <div
        className="absolute inset-0 md:hidden"
        style={{ backgroundColor: paper(bg.mobile) }}
      />
      <div
        className="absolute inset-0 hidden md:block"
        style={{
          backgroundImage: `linear-gradient(90deg, ${paper(bg.edge)} 0%, ${paper(nearCenter)} 22%, ${paper(bg.center)} 50%, ${paper(nearCenter)} 78%, ${paper(bg.edge)} 100%)`,
        }}
      />
      <div className="paper-grain absolute inset-0" />
    </div>
  );
}
