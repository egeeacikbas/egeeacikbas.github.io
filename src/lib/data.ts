import type { Content } from "@/lib/types";

/**
 * ─────────────────────────────────────────────────────────────────────────
 *  TÜM SİTE İÇERİĞİ BURADA (iki dilli: tr / en).
 *  Bilgilerini güncellemek için yalnızca bu dosyayı düzenlemen yeterli.
 * ─────────────────────────────────────────────────────────────────────────
 */
export const content: Content = {
  // ── Site & SEO ayarları ────────────────────────────────────────────────
  site: {
    url: "https://egeeacikbas.github.io",
    name: "Ege Açıkbaş — Portfolyo",
    description: {
      tr: "Ege Açıkbaş: Hacettepe Üniversitesi Jeoloji Mühendisliği öğrencisi; derin öğrenme, makine öğrenmesi, büyük dil modelleri ve frontend alanlarında çalışan yapay zeka geliştiricisi.",
      en: "Ege Açıkbaş: Geology Engineering student at Hacettepe University and AI developer working in deep learning, machine learning, large language models and frontend development.",
    },
    ogImage: "/og.svg",
    // Arka plan: "paper" (fotoğrafsız vintage kâğıt), "waves" (kıyıya vuran dalga),
    // "sunset" (sakin denizde gün batımı) veya "sunset2" (dalgalı denize batan güneş)
    background: "paper",
    // Cloudflare Web Analytics token'ı. Boşsa analitik kodu eklenmez.
    cloudflareAnalyticsToken: "507adf571b7b4bf19d0f7651578099c4",
  },

  // ── Profil ─────────────────────────────────────────────────────────────
  profile: {
    name: "Ege Açıkbaş",
    title: {
      tr: "Yapay Zeka Geliştiricisi",
      en: "AI Developer",
    },
    tagline: {
      tr: "Hacettepe Üniversitesi Jeoloji Mühendisliği lisans öğrencisiyim. Yaklaşık 1,5 yıldır derin öğrenme, makine öğrenmesi ve büyük dil modelleri alanlarında araştırma ve proje geliştirme çalışmaları yürütmekteyim.",
      en: "Undergraduate Geology Engineering student at Hacettepe University. For approximately 1.5 years, I have been conducting research and development in deep learning, machine learning and large language models.",
    },
    location: {
      tr: "Ankara, Türkiye",
      en: "Ankara, Türkiye",
    },
    email: "egeacikbas@gmail.com",
    resumeUrl: "/cv.pdf",
    // 352×352 WebP (176 px kutunun 2x hali). Kaynak: public/avatar.jpg (640×640).
    avatar: "/avatar.webp",
    // Fotoğraf inene kadar gösterilen 12×12 bulanık önizleme (HTML'e gömülür).
    avatarBlur: "data:image/webp;base64,UklGRnQAAABXRUJQVlA4IGgAAAAwAgCdASoMAAwAAsBMJQBOgMX17QWTEsP/AAD9AZ4C3B97p4/Safqch6DPHvDP5CLLedHhWTPUg+Z7HyIxKXeSiBLpSS+Yf5QLLE/nSOO/g7VXcCe/7iNsEpRH/X+OErxezUVl2sAAAA==",
    socials: [
      {
        label: { tr: "E-posta", en: "Email" },
        href: "mailto:egeacikbas@gmail.com",
        icon: "mail",
      },
    ],
  },

  // ── Hakkımda ───────────────────────────────────────────────────────────
  about: {
    paragraphs: [
      {
        tr: "Hacettepe Üniversitesi Jeoloji Mühendisliği Bölümü'nde lisans eğitimime devam etmekteyim. Yaklaşık 1,5 yıldır yapay zeka alanında aktif olarak çalışmakta; derin öğrenme ve makine öğrenmesi modelleri, doğal dil işleme, büyük dil modelleri (LLM) ve RAG sistemleri üzerine projeler geliştirmekteyim.",
        en: "I am pursuing my undergraduate degree in Geology Engineering at Hacettepe University. For approximately 1.5 years, I have been actively working in artificial intelligence, developing projects on deep learning and machine learning models, natural language processing, large language models (LLMs) and RAG systems.",
      },
      {
        tr: "Backend, veritabanı ve veri hatları dahil olmak üzere yazılımın pek çok alanında deneyim sahibiyim; uzmanlaştığım alanlar yapay zeka ve frontend geliştirmedir. Bu deneyim, bir projenin veri hazırlığından model geliştirmeye, arayüz tasarımından yayına kadar tüm aşamalarında sorumluluk almamı sağlamaktadır.",
        en: "I have experience across many areas of software, including backend, databases and data pipelines, with a specialisation in artificial intelligence and frontend development. This experience enables me to take responsibility for every stage of a project, from data preparation and model development to interface design and deployment.",
      },
      {
        tr: "Ankara Üniversitesi Yapay Zeka Enstitüsü bünyesinde derin öğrenme ve makine öğrenmesi projelerinde görev almaktayım. Önümüzdeki dönemde aynı enstitüde, kristal ve kayaçların yapay zeka yöntemleriyle sınıflandırılması konusunda gönüllü staj yapacağım. Bu çalışma, jeoloji mühendisliği eğitimim ile yapay zeka alanındaki deneyimimi bir araya getirmektedir.",
        en: "I contribute to deep learning and machine learning projects at Ankara University's Artificial Intelligence Institute. In the coming term, I will undertake a volunteer internship at the same institute on the classification of crystals and rocks using AI methods, a study that brings together my geology engineering education and my experience in artificial intelligence.",
      },
    ],
    highlights: [
      {
        value: "1,5",
        label: { tr: "Yıllık yapay zeka deneyimi", en: "Years of AI experience" },
      },
      {
        value: "20+",
        label: { tr: "Görüntü işleme projesi", en: "Image processing projects" },
      },
      {
        value: "10",
        label: { tr: "Yayın sürecindeki makale", en: "Papers in preparation" },
      },
    ],
  },

  // ── Deneyim ────────────────────────────────────────────────────────────
  experience: [
    {
      role: { tr: "Gönüllü Stajyer", en: "Volunteer Intern" },
      company: "Ankara Üniversitesi — Yapay Zeka Enstitüsü",
      start: "2027",
      upcoming: true,
      location: { tr: "Ankara, Türkiye", en: "Ankara, Türkiye" },
      description: {
        tr: "Kristal ve kayaçların derin öğrenme yöntemleriyle sınıflandırılması üzerine çalışılacaktır.",
        en: "Research on the classification of crystals and rocks using deep learning methods.",
      },
      achievements: [
        {
          tr: "Jeoloji mühendisliği bilgisinin görüntü tabanlı sınıflandırma modelleriyle bütünleştirilmesi.",
          en: "Integrating geology engineering knowledge with image-based classification models.",
        },
      ],
      stack: ["Derin Öğrenme", "Görüntü İşleme", "Python"],
    },
    {
      role: { tr: "Yapay Zeka Projeleri", en: "AI Projects" },
      company: "Ankara Üniversitesi — Yapay Zeka Enstitüsü",
      start: "2025",
      current: true,
      location: { tr: "Ankara, Türkiye", en: "Ankara, Türkiye" },
      description: {
        tr: "Enstitü bünyesinde yürütülen derin öğrenme ve makine öğrenmesi projelerinde görev almaktayım.",
        en: "Contributing to deep learning and machine learning projects conducted at the institute.",
      },
      achievements: [
        {
          tr: "Derin öğrenme ve makine öğrenmesi modellerinin geliştirilmesi, eğitilmesi ve değerlendirilmesi.",
          en: "Development, training and evaluation of deep learning and machine learning models.",
        },
        {
          tr: "Regresyon ve sınıflandırma problemlerine yönelik akademik makale çalışmaları (yayın süreci devam etmektedir).",
          en: "Academic papers on regression and classification problems (publication in progress).",
        },
        {
          tr: "Görüntü işleme, doğal dil işleme ve büyük dil modeli (LLM) tabanlı uygulamaların geliştirilmesi.",
          en: "Development of applications based on image processing, natural language processing and large language models (LLMs).",
        },
      ],
      stack: ["Python", "Derin Öğrenme", "Makine Öğrenmesi", "NLP", "LLM"],
    },
  ],

  // ── Eğitim ─────────────────────────────────────────────────────────────
  education: [
    {
      degree: {
        tr: "Jeoloji Mühendisliği (Lisans)",
        en: "Geology Engineering (BSc)",
      },
      school: "Hacettepe Üniversitesi",
      current: true,
      location: { tr: "Ankara, Türkiye", en: "Ankara, Türkiye" },
      description: {
        tr: "Lisans eğitimi devam etmektedir.",
        en: "Undergraduate studies in progress.",
      },
    },
  ],

  // ── Yetkinlikler ───────────────────────────────────────────────────────
  skills: [
    {
      category: { tr: "Yapay Zeka", en: "Artificial Intelligence" },
      items: [
        { tr: "Derin Öğrenme", en: "Deep Learning" },
        { tr: "Makine Öğrenmesi", en: "Machine Learning" },
        { tr: "Görüntü İşleme", en: "Image Processing" },
        { tr: "Doğal Dil İşleme (NLP)", en: "Natural Language Processing (NLP)" },
        { tr: "Fine-Tuning", en: "Fine-Tuning" },
        { tr: "RAG", en: "RAG" },
        { tr: "Knowledge Graph", en: "Knowledge Graph" },
        { tr: "Regresyon ve Sınıflandırma", en: "Regression and Classification" },
      ],
    },
    {
      category: { tr: "Frontend", en: "Frontend" },
      items: [
        { tr: "React", en: "React" },
        { tr: "Next.js", en: "Next.js" },
        { tr: "TypeScript", en: "TypeScript" },
        { tr: "Tailwind CSS", en: "Tailwind CSS" },
        { tr: "HTML ve CSS", en: "HTML and CSS" },
        { tr: "SEO", en: "SEO" },
      ],
      note: {
        tr: "Proje çalışmalarında kullanılmıştır.",
        en: "Used in project work.",
      },
    },
    {
      category: { tr: "Backend ve Veri", en: "Backend and Data" },
      items: [
        { tr: "FastAPI", en: "FastAPI" },
        { tr: "PostgreSQL", en: "PostgreSQL" },
        { tr: "MongoDB", en: "MongoDB" },
        { tr: "Qdrant", en: "Qdrant" },
        { tr: "Docker", en: "Docker" },
      ],
      note: {
        tr: "Proje çalışmalarında kullanılmıştır.",
        en: "Used in project work.",
      },
    },
    {
      category: { tr: "Programlama Dilleri", en: "Programming Languages" },
      items: [
        { tr: "Python", en: "Python" },
        { tr: "Go", en: "Go" },
        {
          tr: "TypeScript / JavaScript (proje çalışmalarında kullanılmıştır)",
          en: "TypeScript / JavaScript (used in project work)",
        },
      ],
    },
    {
      category: { tr: "Yabancı Dil", en: "Languages" },
      items: [
        { tr: "Türkçe (Anadil)", en: "Turkish (Native)" },
        { tr: "İngilizce (B1+)", en: "English (B1+)" },
      ],
    },
  ],

  // ── Projeler ───────────────────────────────────────────────────────────
  projects: [
    {
      title: {
        tr: "Erken Evre Akciğer Kanseri Teşhis Sistemi",
        en: "Early-Stage Lung Cancer Diagnosis System",
      },
      description: {
        tr: "BT görüntüleri ile Türkçe hasta kayıtlarını birlikte değerlendirerek akciğer nodülleri için risk skoru ve hekime yönelik açıklanabilir bir rapor üreten klinik karar destek sistemidir. Görüntüler derin öğrenme modelleriyle, Türkçe klinik metinler ise NLP ve LLM yöntemleriyle işlenmektedir; nihai kararlar Jev adlı deterministik karar modeli tarafından verilmektedir.",
        en: "A clinical decision support system that evaluates CT scans together with Turkish patient records to produce a risk score for lung nodules and an explainable report for physicians. Images are processed with deep learning models and Turkish clinical text with NLP and LLM methods; final decisions are made by Jev, a deterministic decision model.",
      },
      image: "/projects/project-1.svg",
      status: { tr: "Geliştirme aşamasında", en: "In development" },
      tags: [],
    },
    {
      title: { tr: "Jev Fine-Tuning", en: "Jev Fine-Tuning" },
      description: {
        tr: "Erken evre akciğer kanseri teşhis sistemi için Jev modelinin alana özgü verilerle ince ayarlanması (fine-tuning) ve performansının değerlendirilmesi.",
        en: "Fine-tuning the Jev model on domain-specific data for the early-stage lung cancer diagnosis system, and evaluating its performance.",
      },
      image: "/projects/project-2.svg",
      tags: [],
    },
    {
      title: {
        tr: "OpiKo — RAG Sistemi ve Knowledge Graph",
        en: "OpiKo — RAG System and Knowledge Graph",
      },
      description: {
        tr: "Doküman içe aktarma hattı, anlamsal arama ve REST API bileşenlerinden oluşan modüler bir RAG (Retrieval-Augmented Generation) sistemidir. Veriler PostgreSQL, MongoDB ve Qdrant'tan oluşan üçlü bir depolama mimarisinde tutulmaktadır. Projenin bilgi grafiği (knowledge graph) bileşeni tarafımca tasarlanmış ve geliştirilmiştir.",
        en: "A modular RAG (Retrieval-Augmented Generation) system comprising a document ingestion pipeline, semantic search and a REST API, backed by a three-store architecture of PostgreSQL, MongoDB and Qdrant. I designed and developed the project's knowledge graph component.",
      },
      image: "/projects/project-3.svg",
      repoUrl: "https://github.com/middleeastsoftware/OpiKo",
      tags: [],
    },
    {
      title: { tr: "onlinesirketim", en: "onlinesirketim" },
      description: {
        tr: "Web sitesi tasarımı ve SEO hizmeti sunan bir girişimin kurumsal web sitesidir. Hizmet paketleri, SEO rehber sayfaları ve iletişim akışı dahil olmak üzere tasarım ve geliştirme süreçlerinin tamamı tarafımca yürütülmüştür. Sitenin SEO performansının izlenmesi amacıyla ayrıca bir otomasyon aracı geliştirilmiştir.",
        en: "The corporate website of a business offering web design and SEO services. I carried out the entire design and development process, including service packages, SEO guide pages and the contact flow. I also developed an automation tool to monitor the site's SEO performance.",
      },
      image: "/projects/project-4.svg",
      status: { tr: "Yayına hazır", en: "Ready for launch" },
      tags: [],
    },
    {
      title: { tr: "Hidayet", en: "Hidayet" },
      description: {
        tr: "İslami ibadet ve pratikleri destekleyen bir uygulamadır.",
        en: "An application that supports Islamic worship and daily practices.",
      },
      image: "/projects/project-1.svg",
      status: { tr: "Yayına hazır", en: "Ready for launch" },
      tags: [],
    },
  ],

  // ── Akademik çalışmalar ────────────────────────────────────────────────
  publications: [
    {
      title: {
        tr: "T1SS / T2SS Proteinlerinin Makine Öğrenmesi ile Sınıflandırılması",
        en: "Machine Learning Classification of T1SS / T2SS Proteins",
      },
      description: {
        tr: "Bakteriyel Tip I ve Tip II sekresyon sistemi (T1SS/T2SS) proteinlerinin makine öğrenmesi yöntemleriyle pozitif/negatif olarak sınıflandırılmasına yönelik bir araştırmadır.",
        en: "A study on the positive/negative classification of bacterial Type I and Type II secretion system (T1SS/T2SS) proteins using machine learning methods.",
      },
      status: { tr: "Yayına hazırlanıyor", en: "In preparation" },
      authors: { tr: "2. yazar", en: "Second author" },
      date: "2026",
    },
    {
      title: {
        tr: "Derin Öğrenme ve Makine Öğrenmesi ile Regresyon Modellemesi",
        en: "Regression Modelling with Deep Learning and Machine Learning",
      },
      description: {
        tr: "Derin öğrenme ve klasik makine öğrenmesi modelleri kullanılarak bir regresyon probleminin modellenmesi ve modellerin karşılaştırmalı olarak değerlendirilmesine yönelik bir makale çalışmasıdır.",
        en: "A paper on modelling a regression problem with deep learning and classical machine learning models, and on the comparative evaluation of these models.",
      },
      status: { tr: "Yayına hazırlanıyor", en: "In preparation" },
    },
  ],

  // ── Hobiler ────────────────────────────────────────────────────────────
  hobbies: [
    { tr: "Boks", en: "Boxing" },
    { tr: "Yüzme", en: "Swimming" },
    { tr: "Balık tutma", en: "Fishing" },
  ],
};
