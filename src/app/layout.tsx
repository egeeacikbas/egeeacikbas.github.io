import type { Metadata, Viewport } from "next";
import { Libre_Caslon_Display, Newsreader } from "next/font/google";
import Script from "next/script";
import { content } from "@/lib/data";
import "./globals.css";

// Fontlar next/font ile self-host edilir: harici istek yok, layout-shift yok.
// latin-ext: Türkçe karakterler (ş, ğ, ı, İ) için gerekli.
// Gövde metni: Newsreader (değişken ağırlık + optik boyut; ekranda ince ve net).
// Başlıklar: Libre Caslon Display (18. yüzyıl matbaa harfi).
const text = Newsreader({
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  display: "swap",
  variable: "--font-text",
});

const display = Libre_Caslon_Display({
  subsets: ["latin", "latin-ext"],
  weight: "400",
  display: "swap",
  variable: "--font-display",
});

const { site, profile } = content;

// Meta etiketleri build anında üretildiğinden varsayılan (TR) dil kullanılır.
const defaultTitle = `${profile.name} — ${profile.title.tr}`;
const defaultDescription = site.description.tr;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: defaultTitle,
    template: `%s — ${profile.name}`,
  },
  description: defaultDescription,
  keywords: [
    profile.name,
    profile.title.tr,
    profile.title.en,
    "portfolyo",
    "portfolio",
    "CV",
    "yapay zeka",
    "derin öğrenme",
    "makine öğrenmesi",
    "LLM",
    "RAG",
    "frontend",
    "görüntü işleme",
    "jeoloji mühendisliği",
  ],
  authors: [{ name: profile.name, url: site.url }],
  creator: profile.name,
  alternates: { canonical: "/" },
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/icon.svg" }],
  },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    alternateLocale: "en_US",
    url: site.url,
    siteName: site.name,
    title: defaultTitle,
    description: defaultDescription,
    images: [
      {
        url: site.ogImage,
        width: 1200,
        height: 630,
        alt: defaultTitle,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: [site.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  themeColor: "#ece0c2",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="tr"
      suppressHydrationWarning
      className={`${text.variable} ${display.variable}`}
    >
      <body className="min-h-dvh font-sans antialiased">
        {children}
        {/* Cloudflare Web Analytics: çerezsiz ziyaretçi istatistikleri */}
        {site.cloudflareAnalyticsToken ? (
          <Script
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon={JSON.stringify({
              token: site.cloudflareAnalyticsToken,
            })}
            strategy="afterInteractive"
          />
        ) : null}
      </body>
    </html>
  );
}
