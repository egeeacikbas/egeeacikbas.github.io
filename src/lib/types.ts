// Tüm içerik verilerinin tip tanımları.
// data.ts bu tiplere göre doldurulur; böylece eksik/yanlış alanlar
// derleme sırasında TypeScript tarafından yakalanır.

/** Desteklenen diller. */
export type Locale = "tr" | "en";

/** İki dilli metin. Her kullanıcıya görünen metin bu tipte tutulur. */
export type Localized = { tr: string; en: string };

export type IconName =
  | "github"
  | "linkedin"
  | "twitter"
  | "mail"
  | "phone"
  | "globe"
  | "instagram"
  | "medium";

export interface SocialLink {
  label: Localized;
  href: string;
  icon: IconName;
}

export interface SiteConfig {
  /** Deploy edilecek nihai URL (SEO / Open Graph için). Sonunda slash olmadan. */
  url: string;
  /** Tarayıcı sekmesi ve OG başlığı için site adı. */
  name: string;
  /** Varsayılan meta açıklaması (her iki dilde). */
  description: Localized;
  /** OG görselinin public/ içindeki yolu (ör. "/og.svg"). */
  ogImage: string;
  /**
   * Sayfa arka planı:
   * "paper" (fotoğrafsız, düz vintage kâğıt), "waves" (kıyıya vuran dalga),
   * "sunset" (sakin denizde gün batımı), "sunset2" (dalgalı denize batan güneş, Sozopol).
   */
  background: "paper" | "waves" | "sunset" | "sunset2";
  /**
   * Cloudflare Web Analytics site token'ı (Cloudflare panelinde Web Analytics →
   * site → "Manage site" altında, kod parçasındaki "token" değeri).
   * Boş bırakılırsa analitik kodu siteye eklenmez.
   */
  cloudflareAnalyticsToken: string;
}

export interface Profile {
  /** İsim (çevrilmez). */
  name: string;
  /** Ünvan / alan. */
  title: Localized;
  /** Hero bölümündeki kısa tanıtım cümlesi. */
  tagline: Localized;
  /** Konum bilgisi. */
  location: Localized;
  /** E-posta adresi. */
  email: string;
  /** CV PDF dosyasının public/ içindeki yolu (ör. "/cv.pdf"). */
  resumeUrl: string;
  /** Profil / avatar görselinin yolu. */
  avatar: string;
  /** Fotoğraf yüklenene kadar gösterilecek küçük bulanık önizleme (data URL). */
  avatarBlur?: string;
  socials: SocialLink[];
}

export interface AboutContent {
  /** Her biri bir paragraf olacak şekilde biyografi metinleri. */
  paragraphs: Localized[];
  /** Öne çıkan istatistikler. */
  highlights: { label: Localized; value: string }[];
}

export interface ExperienceItem {
  role: Localized;
  /** Kurum adı (çevrilmez). */
  company: string;
  companyUrl?: string;
  /** Ör. "2024". */
  start: string;
  /** Ör. "2025". Devam eden roller için `current: true` kullan, `end` boş bırak. */
  end?: string;
  /** true ise bitiş yerine "Günümüz / Present" gösterilir. */
  current?: boolean;
  /** true ise henüz başlamamış (planlanan) bir rol olarak işaretlenir. */
  upcoming?: boolean;
  location: Localized;
  description: Localized;
  /** Bu roldeki öne çıkan başarı/sorumluluklar. */
  achievements: Localized[];
  /** Kullanılan teknolojiler / araçlar (çevrilmez). */
  stack: string[];
}

export interface EducationItem {
  degree: Localized;
  /** Okul adı (çevrilmez). */
  school: string;
  /** Boş bırakılırsa tarih sütununda "Devam ediyor" yazar. */
  start?: string;
  end?: string;
  current?: boolean;
  location: Localized;
  description?: Localized;
}

export interface SkillCategory {
  category: Localized;
  /** Yetenek etiketleri (ör. programlama dilleri çevrilmez, dil seviyeleri çevrilir). */
  items: Localized[];
  /** Satırın sonunda italik gösterilen kısa not (ör. "Proje çalışmalarında kullanılmıştır."). */
  note?: Localized;
}

export interface Project {
  title: Localized;
  description: Localized;
  image: string;
  tags: string[];
  /** Opsiyonel durum rozeti (ör. "Yakında"). */
  status?: Localized;
  liveUrl?: string;
  repoUrl?: string;
  /** true ise projeler ızgarasında öne çıkan (geniş) olarak gösterilir. */
  featured?: boolean;
}

export interface Publication {
  title: Localized;
  description: Localized;
  /** Yayınlanacağı dergi / konferans (opsiyonel). */
  venue?: Localized;
  /** Yazar sırası vb. (opsiyonel). */
  authors?: Localized;
  /** Durum rozeti (ör. "Yayına hazırlanıyor"). */
  status?: Localized;
  /** Yıl / tarih. */
  date?: string;
  url?: string;
}

export interface Content {
  site: SiteConfig;
  profile: Profile;
  about: AboutContent;
  experience: ExperienceItem[];
  education: EducationItem[];
  skills: SkillCategory[];
  projects: Project[];
  publications: Publication[];
  /** Hobiler / ilgi alanları. */
  hobbies: Localized[];
}
