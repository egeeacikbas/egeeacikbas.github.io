# Kişisel Portfolyo / CV Sitesi

Next.js (App Router) + TypeScript + Tailwind CSS ile geliştirilmiş, statik olarak
export edilebilen, hızlı ve erişilebilir bir kişisel portfolyo sitesi.

## Özellikler

- 🌐 **İki dilli (TR / EN)** — sağ üstteki butonla anında dil değişimi; tercih `localStorage`'da saklanır, tarayıcı dili otomatik algılanır. Hafif, bağımlılıksız kendi çözümü (`src/lib/i18n.tsx`).
- ⚡ **Statik export** — `next build` ile tamamen statik `out/` klasörü; Vercel, Netlify, GitHub Pages'e tek tıkla deploy.
- 🎨 **Açık / koyu mod** — sistem tercihini algılar, seçim `localStorage`'da saklanır, FOUC yok.
- 📱 **Tam responsive** — mobil, tablet, masaüstü.
- ♿ **Erişilebilir** — semantic HTML, klavye navigasyonu, odak halkaları, `aria-label`'lar, azaltılmış hareket desteği, WCAG AA kontrast.
- 🔎 **SEO** — title/description, Open Graph & Twitter Card, `sitemap.xml`, `robots.txt`, `manifest.webmanifest`, JSON-LD (schema.org Person).
- ✨ **Mikro-animasyonlar** — scroll'da fade-in, hover efektleri (abartısız, `prefers-reduced-motion`'a saygılı).
- 🧩 **Tek dosyadan içerik** — tüm veriler `src/lib/data.ts` içinde.

## Kurulum

```bash
npm install
npm run dev      # http://localhost:3000
```

## Build & Deploy

```bash
npm run build    # statik çıktı -> out/ klasörü
```

`out/` klasörünü herhangi bir statik host'a yükleyebilirsin:

- **Vercel / Netlify:** repoyu bağla; framework otomatik algılanır.
- **GitHub Pages / diğer:** `out/` içeriğini servis et.

## İçeriği Güncelleme

Tüm metin, deneyim, eğitim, yetenek, proje, yayın ve iletişim bilgileri **tek bir dosyada**:

```
src/lib/data.ts
```

Her metin alanı iki dillidir: `{ tr: "...", en: "..." }`. Örnek:

```ts
title: {
  tr: "Jeoloji Mühendisliği Öğrencisi",
  en: "Geology Engineering Student",
},
```

Sabit arayüz metinleri (menü, buton, bölüm başlıkları) `src/lib/i18n.tsx`
içindeki `ui` sözlüğündedir. Tipler `src/lib/types.ts` içinde tanımlıdır;
eksik/yanlış alan girersen derleme sırasında uyarı alırsın.

### Değiştirilmesi gereken placeholder dosyalar

`public/` klasöründeki örnek dosyaları kendi içeriğinle değiştir:

| Dosya | Açıklama |
|------|----------|
| `public/cv.pdf` | Gerçek CV'n (PDF). |
| `public/avatar.svg` | Profil fotoğrafın. `.jpg/.png` kullanırsan `data.ts`'teki `avatar` yolunu güncelle. |
| `public/og.svg` | Sosyal paylaşım görseli. En iyi uyum için **1200×630 PNG** öneririm: `og.png` ekleyip `data.ts`'teki `ogImage`'i `/og.png` yap. |
| `public/icon.svg` | Favicon / site ikonu (monogram). |
| `public/projects/*.svg` | Proje kapak görselleri. |

Ayrıca `data.ts` içindeki `site.url` alanını kendi domainin ile güncelle (SEO/sitemap için).

## Klasör Yapısı

```
src/
├── app/
│   ├── layout.tsx        # kök layout, meta etiketleri, fontlar, tema scripti
│   ├── page.tsx          # ana sayfa (tüm bölümleri birleştirir)
│   ├── globals.css       # tema renk değişkenleri + Tailwind
│   ├── sitemap.ts        # /sitemap.xml
│   ├── robots.ts         # /robots.txt
│   └── manifest.ts       # /manifest.webmanifest
├── components/           # tüm arayüz bileşenleri (Hero, Experience, Publications…)
└── lib/
    ├── data.ts           # ← TÜM CV İÇERİĞİ BURADA (iki dilli)
    ├── i18n.tsx          # dil sağlayıcısı + arayüz metinleri (ui sözlüğü)
    └── types.ts          # içerik tip tanımları
```

## Renk / Tema

Ana vurgu rengini değiştirmek için `src/app/globals.css` içindeki `--accent`
değişkenlerini (açık ve koyu mod için) güncellemen yeterli.
