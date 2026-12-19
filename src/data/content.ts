import type { Language } from '../context/LanguageContext';

export type CaseStudyKind = 'project' | 'research';

export interface LocalizedText {
  en: string;
  tr: string;
}

export interface ArchitectureLayer {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  detail: LocalizedText;
  tech: string[];
}

export interface CaseStudy {
  slug: string;
  kind: CaseStudyKind;
  title: LocalizedText;
  subtitle: LocalizedText;
  summary: LocalizedText;
  role: LocalizedText;
  timeline: LocalizedText;
  location: LocalizedText;
  category: LocalizedText;
  status: LocalizedText;
  collaborators?: string[];
  stack: string[];
  links: Array<{
    label: LocalizedText;
    url: string;
  }>;
  overview: LocalizedText;
  problem: LocalizedText;
  approach: LocalizedText;
  highlights: Array<{
    en: string;
    tr: string;
  }>;
  decisions: Array<{
    title: LocalizedText;
    body: LocalizedText;
  }>;
  architectureTitle: LocalizedText;
  architectureSummary: LocalizedText;
  architectureLayers: ArchitectureLayer[];
}

export const PROFILE = {
  name: 'Dovlet Mommadov',
  email: 'dovletmommadov@gmail.com',
  githubUrl: 'https://github.com/DovletM2303',
  githubHandle: 'DovletM2303',
  linkedinUrl: 'https://www.linkedin.com/in/dovlet-mommadov',
  linkedinHandle: 'dovlet-mommadov',
  location: {
    en: 'Konya, Turkey',
    tr: 'Konya, Türkiye',
  },
  roleHeadline: {
    en: 'Frontend & product-minded software engineer building complete tools and applied research.',
    tr: 'Uçtan uca araçlar ve uygulamalı araştırma projeleri geliştiren frontend ve ürün odaklı yazılım mühendisi.',
  },
  heroBio: {
    en: 'Computer Engineering student at Selçuk University with an olympiad informatics background. I design and ship client-side web applications, offline-first desktop tools, and autonomous systems research.',
    tr: 'Selçuk Üniversitesi Bilgisayar Mühendisliği öğrencisi ve olimpiyat bilişim geçmişine sahip bir geliştiriciyim. İstemci taraflı web araçları, çevrimdışı öncelikli masaüstü uygulamaları ve otonom sistem araştırmaları geliştiriyorum.',
  },
  availabilityNote: {
    en: 'Open to software engineering internships and collaborative product or research work.',
    tr: 'Yazılım mühendisliği stajlarına ve ürün/araştırma iş birliklerine açığım.',
  },
};

export const UI_COPY: Record<
  Language,
  {
    nav: {
      engineering: string;
      research: string;
      background: string;
      resume: string;
    };
    theme: {
      toDark: string;
      toLight: string;
    };
    hero: {
      viewWork: string;
      copyEmail: string;
      copied: string;
      resume: string;
    };
    sections: {
      engineeringTitle: string;
      engineeringDesc: string;
      researchTitle: string;
      researchDesc: string;
      backgroundTitle: string;
      backgroundDesc: string;
      education: string;
      honors: string;
      leadership: string;
      seminar: string;
      skills: string;
      languages: string;
      viewCaseStudy: string;
      liveSimulation: string;
      sourceCode: string;
      formatCollaborators: (names: string[]) => string;
    };
    caseStudy: {
      backHome: string;
      backEngineering: string;
      backResearch: string;
      role: string;
      timeline: string;
      location: string;
      category: string;
      status: string;
      collaborators: string;
      overview: string;
      problem: string;
      approach: string;
      highlights: string;
      decisions: string;
      architectureToggle: string;
      architectureHint: string;
      previous: string;
      next: string;
      notFoundTitle: string;
      notFoundBody: string;
      returnHome: string;
    };
    footer: {
      heading: string;
      body: string;
      copyEmail: string;
      copied: string;
      mailLabel: string;
      openGmail: string;
      openOutlook: string;
      defaultMailApp: string;
      copyAddress: string;
      rights: string;
    };
    resume: {
      title: string;
      download: string;
      back: string;
      summaryHeading: string;
      educationHeading: string;
      honorsHeading: string;
      engineeringHeading: string;
      researchHeading: string;
      experienceHeading: string;
      activitiesHeading: string;
      presentationsHeading: string;
      skillsHeading: string;
      programmingLabel: string;
      designLabel: string;
      languagesLabel: string;
      summaryText: string;
    };
  }
> = {
  en: {
    nav: {
      engineering: 'Engineering',
      research: 'Research',
      background: 'Background',
      resume: 'Resume',
    },
    theme: {
      toDark: 'Switch to dark theme',
      toLight: 'Switch to light theme',
    },
    hero: {
      viewWork: 'View selected work',
      copyEmail: 'Copy email',
      copied: 'Email copied',
      resume: 'Resume',
    },
    sections: {
      engineeringTitle: 'Selected Engineering',
      engineeringDesc:
        'Products from the DM app series — engineered for speed, privacy, and crisp everyday workflows without cloud lock-in.',
      researchTitle: 'Research & R&D',
      researchDesc:
        'Applied engineering across autonomous flight control, acoustic signal concepts, and national technical competitions.',
      backgroundTitle: 'Education, Honors & Competitive Programming',
      backgroundDesc:
        'Academic foundation, olympiad informatics awards, and years of coaching students toward international contests.',
      education: 'Education',
      honors: 'Honors & Awards',
      leadership: 'Leadership & Competitive Programming',
      seminar: 'Presentations',
      skills: 'Technical Stack & Design',
      languages: 'Spoken Languages',
      viewCaseStudy: 'Read case study',
      liveSimulation: 'Live simulation',
      sourceCode: 'GitHub',
      formatCollaborators: (names) =>
        names.length === 2 ? `With ${names[0]} & ${names[1]}` : `With ${names.join(', ')}`,
    },
    caseStudy: {
      backHome: 'Home',
      backEngineering: 'Back to Selected Engineering',
      backResearch: 'Back to Research & R&D',
      role: 'Role',
      timeline: 'Timeline',
      location: 'Location',
      category: 'Type',
      status: 'Status',
      collaborators: 'Collaborators',
      overview: 'Overview',
      problem: 'Problem & Context',
      approach: 'Engineering Approach',
      highlights: 'Key Technical Highlights',
      decisions: 'Design & Architecture Decisions',
      architectureToggle: 'Inspect system architecture',
      architectureHint: 'Select any layer below to inspect its role and data handoff.',
      previous: 'Previous',
      next: 'Next',
      notFoundTitle: 'Case study not found',
      notFoundBody: 'The project or research entry you requested does not exist.',
      returnHome: 'Return home',
    },
    footer: {
      heading: 'Get in touch',
      body: 'Available for software engineering internships, frontend/UI collaborations, and research conversations.',
      copyEmail: 'Copy email',
      copied: 'Copied to clipboard',
      mailLabel: 'Mail',
      openGmail: 'Open in Gmail',
      openOutlook: 'Open in Outlook',
      defaultMailApp: 'Default mail app',
      copyAddress: 'Copy email address',
      rights: 'Dovlet Mommadov',
    },
    resume: {
      title: 'Resume',
      download: 'Download PDF',
      back: 'Back to portfolio',
      summaryHeading: 'Profile',
      educationHeading: 'Education',
      honorsHeading: 'Honors & Awards',
      engineeringHeading: 'Selected Engineering',
      researchHeading: 'Research & R&D',
      experienceHeading: 'Experience',
      activitiesHeading: 'Activities',
      presentationsHeading: 'Presentations',
      skillsHeading: 'Skills & Languages',
      programmingLabel: 'Engineering',
      designLabel: 'Design',
      languagesLabel: 'Languages',
      summaryText:
        'Computer Engineering student at Selçuk University building client-side web applications, offline-first desktop tools, and autonomous systems research.',
    },
  },
  tr: {
    nav: {
      engineering: 'Mühendislik',
      research: 'Araştırma',
      background: 'Geçmiş',
      resume: 'Özgeçmiş',
    },
    theme: {
      toDark: 'Koyu temaya geç',
      toLight: 'Açık temaya geç',
    },
    hero: {
      viewWork: 'Seçili işleri incele',
      copyEmail: 'E-postayı kopyala',
      copied: 'E-posta kopyalandı',
      resume: 'Özgeçmiş',
    },
    sections: {
      engineeringTitle: 'Seçili Mühendislik Projeleri',
      engineeringDesc:
        'DM uygulama serisinden ürünler — bulut bağımlılığı olmadan hız, gizlilik ve temiz günlük iş akışları için tasarlandı.',
      researchTitle: 'Araştırma ve Ar-Ge',
      researchDesc:
        'Otonom uçuş kontrolü, akustik sinyal konseptleri ve ulusal teknik yarışmalar odağında uygulamalı çalışmalar.',
      backgroundTitle: 'Eğitim, Ödüller ve Rekabetçi Programlama',
      backgroundDesc:
        'Akademik temel, bilişim olimpiyatı dereceleri ve öğrencileri uluslararası yarışmalara hazırlama deneyimi.',
      education: 'Eğitim',
      honors: 'Ödüller ve Başarılar',
      leadership: 'Liderlik ve Rekabetçi Programlama',
      seminar: 'Sunumlar',
      skills: 'Teknik Yetkinlikler ve Tasarım',
      languages: 'Diller',
      viewCaseStudy: 'İncelemeyi oku',
      liveSimulation: 'Canlı simülasyon',
      sourceCode: 'GitHub',
      formatCollaborators: (names) =>
        names.length === 2 ? `${names[0]} ve ${names[1]} ile` : `${names.join(', ')} ile`,
    },
    caseStudy: {
      backHome: 'Ana sayfa',
      backEngineering: 'Seçili Mühendislik Projelerine dön',
      backResearch: 'Araştırma ve Ar-Ge bölümüne dön',
      role: 'Rol',
      timeline: 'Zaman',
      location: 'Konum',
      category: 'Tür',
      status: 'Durum',
      collaborators: 'Ekip Arkadaşları',
      overview: 'Genel Bakış',
      problem: 'Problem ve Bağlam',
      approach: 'Mühendislik Yaklaşımı',
      highlights: 'Öne Çıkan Teknik Özellikler',
      decisions: 'Tasarım ve Mimari Kararlar',
      architectureToggle: 'Sistem mimarisini incele',
      architectureHint: 'Görevini ve veri akışını görmek için aşağıdaki katmanlardan birine tıklayın.',
      previous: 'Önceki',
      next: 'Sonraki',
      notFoundTitle: 'Proje bulunamadı',
      notFoundBody: 'Aradığınız proje veya araştırma kaydı mevcut değil.',
      returnHome: 'Ana sayfaya dön',
    },
    footer: {
      heading: 'İletişime geçin',
      body: 'Yazılım mühendisliği stajları, frontend/UI iş birlikleri ve araştırma görüşmeleri için ulaşabilirsiniz.',
      copyEmail: 'E-postayı kopyala',
      copied: 'Panoya kopyalandı',
      mailLabel: 'E-posta',
      openGmail: 'Gmail ile aç',
      openOutlook: 'Outlook ile aç',
      defaultMailApp: 'Varsayılan e-posta uygulaması',
      copyAddress: 'E-posta adresini kopyala',
      rights: 'Dovlet Mommadov',
    },
    resume: {
      title: 'Özgeçmiş',
      download: 'PDF İndir',
      back: 'Portfolyoya dön',
      summaryHeading: 'Profil',
      educationHeading: 'Eğitim',
      honorsHeading: 'Ödüller ve Başarılar',
      engineeringHeading: 'Seçili Mühendislik Projeleri',
      researchHeading: 'Araştırma ve Ar-Ge',
      experienceHeading: 'Deneyim',
      activitiesHeading: 'Faaliyetler',
      presentationsHeading: 'Sunumlar',
      skillsHeading: 'Yetkinlikler ve Diller',
      programmingLabel: 'Mühendislik',
      designLabel: 'Tasarım',
      languagesLabel: 'Diller',
      summaryText:
        'Selçuk Üniversitesi Bilgisayar Mühendisliği öğrencisiyim; istemci taraflı web araçları, çevrimdışı öncelikli masaüstü uygulamaları ve otonom sistem araştırmaları geliştiriyorum.',
    },
  },
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'dm-image-editor',
    kind: 'project',
    title: {
      en: 'DM Image Editor',
      tr: 'DM Image Editor',
    },
    subtitle: {
      en: 'Client-side studio with 23 image tools and a multi-page Fabric.js editor',
      tr: '23 görsel aracı ve çok sayfalı Fabric.js editörü sunan istemci taraflı stüdyo',
    },
    summary: {
      en: 'A single-page, zero-upload web image suite built with React 19, TypeScript, Tailwind CSS v4, and Fabric.js v6 — featuring local OCR (EN/TR), PSD/PDF/TIFF/GIF/SVG pipelines, and a darkroom-inspired interface.',
      tr: 'React 19, TypeScript, Tailwind CSS v4 ve Fabric.js v6 ile geliştirilmiş, sunucuya dosya yüklemeyen tek sayfa görsel düzenleme aracı — yerel OCR (EN/TR), PSD/PDF/TIFF/GIF/SVG iş hatları ve karanlık oda esintili arayüz.',
    },
    role: {
      en: 'Creator, UI/UX & Frontend Engineer',
      tr: 'Geliştirici, UI/UX ve Frontend Mühendisi',
    },
    timeline: {
      en: '2026',
      tr: '2026',
    },
    location: {
      en: 'Web (Static / Client-Side)',
      tr: 'Web (Statik / İstemci Taraflı)',
    },
    category: {
      en: 'Web Application',
      tr: 'Web Uygulaması',
    },
    status: {
      en: 'v1.0.0 · Public on GitHub',
      tr: 'v1.0.0 · GitHub’da Açık Kaynak',
    },
    stack: [
      'React 19',
      'TypeScript',
      'Vite 6',
      'Tailwind CSS v4',
      'Zustand',
      'Fabric.js v6',
      'Tesseract.js',
      'pdf-lib',
      'pdfjs-dist',
      'ag-psd',
      'gifenc',
    ],
    links: [
      {
        label: { en: 'View on GitHub', tr: 'GitHub’da görüntüle' },
        url: 'https://github.com/DovletM2303/dm-image-editor',
      },
    ],
    overview: {
      en: 'DM Image Editor brings everyday image manipulation and a full-viewport design canvas directly into the browser without accounts, upload queues, or backend processing. Everything executes locally in memory and exports straight to the user’s machine.',
      tr: 'DM Image Editor, günlük görsel düzenleme işlerini ve tam ekran tasarım tuvalini hesap açma, dosya yükleme veya sunucu işleme gerektirmeden doğrudan tarayıcıya taşır. Tüm işlemler bellekte yerel olarak çalışır ve doğrudan kullanıcının cihazına dışa aktarılır.',
    },
    problem: {
      en: 'Most browser-based image utilities force users to upload private photos, passport scans, or design assets to remote servers, while splitting basic conversions and canvas composition across disconnected sites.',
      tr: 'Çoğu tarayıcı tabanlı görsel aracı kullanıcıları kişisel fotoğraflarını, kimlik görsellerini veya tasarım dosyalarını uzak sunuculara yüklemeye zorlar; temel dönüştürme işlemleriyle tuval tasarımını birbirinden kopuk sitelere böler.',
    },
    approach: {
      en: 'I organized 23 focused tools across six clear categories (Develop, Frame, Convert, Create, Protect, Inspect) behind a uniform in-place gallery. Selecting a tool opens its workspace immediately without leaving the page, backed by dedicated browser codecs and a custom Aperture brand identity.',
      tr: '23 odaklı aracı altı net kategori (Develop, Frame, Convert, Create, Protect, Inspect) altında düzenli bir galeride topladım. Bir araç seçildiğinde sayfa değişmeden yerinde açılır; özel tarayıcı kodekleri ve özgün Aperture marka kimliğiyle desteklenir.',
    },
    highlights: [
      {
        en: '23 local tools across 6 categories including passport/ID sizing, social presets, color palette extraction, object eraser, EN+TR OCR, GIF maker, favicon/icon pack, image-to-PDF, raster-to-SVG, and before/after comparison slider.',
        tr: 'Vesikalık/ID boyutlandırma, sosyal medya şablonları, renk paleti çıkarıcı, nesne silici, EN+TR OCR, GIF oluşturucu, favicon/ikon paketi, görselden PDF’e, rasterden SVG’ye ve öncesi/sonrası karşılaştırma sürgüsü dahil 6 kategoride 23 yerel araç.',
      },
      {
        en: 'Full-viewport Canva-style Photo Editor powered by Fabric.js v6 with multi-select delete/group/distribute, 38 searchable vector icons, 8 photo mask frames, 7 text effects, blend modes, multi-page support, clipboard paste, right-click menu, and .dmproj project save/open.',
        tr: 'Fabric.js v6 destekli tam ekran Fotoğraf Editörü: çoklu seçim silme/gruplama/dağıtma, 38 aranabilir vektör ikon, 8 fotoğraf maske çerçevesi, 7 metin efekti, karışım modları, çoklu sayfa, panodan yapıştırma, sağ tık menüsü ve .dmproj proje kaydetme/açma.',
      },
      {
        en: 'Bilingual English and Turkish interface (react-i18next) with a warm paper darkroom light theme and a neutral charcoal dark theme (#111113 / #18181b) tailored for accurate image editing.',
        tr: 'Doğru görsel düzenleme deneyimi için sıcak kâğıt karanlık oda açık teması ve nötr antrasit koyu temasıyla (#111113 / #18181b) iki dilli İngilizce ve Türkçe arayüz (react-i18next).',
      },
    ],
    decisions: [
      {
        title: {
          en: 'Distinct visual identity within the DM series',
          tr: 'DM serisi içinde bilinçli olarak farklı görsel kimlik',
        },
        body: {
          en: 'Rather than reusing DM PDF Editor’s slate-and-indigo theme, DM Image Editor pairs a 6-blade Aperture iris mark with a warm blush-paper light surface and neutral charcoal dark mode so edited photographs remain the visual center.',
          tr: 'DM PDF Editor’ün slate-indigo temasını tekrarlamak yerine, DM Image Editor 6 kanatlı Aperture diyafram logosunu sıcak açık kâğıt yüzeyi ve nötr antrasit koyu modla birleştirerek düzenlenen fotoğrafları odak noktasında tutar.',
        },
      },
      {
        title: {
          en: 'Zero-backend static architecture',
          tr: 'Sunucusuz statik mimari',
        },
        body: {
          en: 'Choosing client-side WASM/JS libraries (tesseract.js, pdfjs-dist, ag-psd, utif2, gifenc, jszip) guarantees privacy for sensitive images and eliminates server hosting costs.',
          tr: 'İstemci taraflı WASM/JS kütüphanelerini (tesseract.js, pdfjs-dist, ag-psd, utif2, gifenc, jszip) tercih etmek hassas görsellerde gizliliği garanti eder ve sunucu maliyetlerini sıfırlar.',
        },
      },
      {
        title: {
          en: 'CSS cascade hygiene in Tailwind v4',
          tr: 'Tailwind v4’te CSS katman disiplini',
        },
        body: {
          en: 'Custom component rules are wrapped inside @layer components so utility classes (such as spacing and padding overrides) always win predictably.',
          tr: 'Özel bileşen kuralları @layer components içinde tanımlanarak Tailwind yardımcı sınıflarının (boşluk ve dolgu gibi) her zaman öngörülebilir biçimde öncelik alması sağlanır.',
        },
      },
    ],
    architectureTitle: {
      en: 'Client-side processing pipeline',
      tr: 'İstemci taraflı işleme hattı',
    },
    architectureSummary: {
      en: 'All image decoding, editing, OCR, and encoding run inside the user’s browser with no external upload path.',
      tr: 'Tüm görsel çözümleme, düzenleme, OCR ve kodlama işlemleri herhangi bir dış yükleme hattı olmadan kullanıcının tarayıcısında yürütülür.',
    },
    architectureLayers: [
      {
        id: 'ui',
        title: { en: 'React 19 UI & Tool Gallery', tr: 'React 19 Arayüz ve Araç Galerisi' },
        subtitle: { en: '6 categories · 23 in-place tools', tr: '6 kategori · 23 yerinde açılan araç' },
        detail: {
          en: 'Manages routing-free in-place tool panels, EN/TR localization, keyboard shortcuts, theme tokens, and drag-and-drop file ingestion.',
          tr: 'Sayfa değiştirmeden açılan araç panellerini, EN/TR yerelleştirmeyi, klavye kısayollarını, tema değişkenlerini ve sürükle-bırak dosya alımını yönetir.',
        },
        tech: ['React 19', 'TypeScript', 'Tailwind v4', 'react-i18next'],
      },
      {
        id: 'state',
        title: { en: 'Zustand Workspace Store', tr: 'Zustand Çalışma Alanı Deposu' },
        subtitle: { en: 'Undo/redo, pages, active tool', tr: 'Geri/ileri alma, sayfalar, aktif araç' },
        detail: {
          en: 'Tracks active tool selection, multi-page editor state, layer visibility, selection grouping, and export options with minimal re-renders.',
          tr: 'Aktif araç seçimini, çok sayfalı editör durumunu, katman görünürlüğünü, seçim gruplarını ve dışa aktarma ayarlarını minimum yeniden çizimle tutar.',
        },
        tech: ['Zustand', 'History stack', '.dmproj schema'],
      },
      {
        id: 'canvas',
        title: { en: 'Fabric.js v6 Studio & Canvas', tr: 'Fabric.js v6 Stüdyo ve Tuval' },
        subtitle: { en: 'Masks, effects, vectors, alignment', tr: 'Maskeler, efektler, vektörler, hizalama' },
        detail: {
          en: 'Handles object transforms, smart center snapping guides, multi-select distribute/group operations, blend modes, and brush drawing at high DPI.',
          tr: 'Nesne dönüşümlerini, akıllı merkez hizalama kılavuzlarını, çoklu seçim dağıtma/gruplama işlemlerini, karışım modlarını ve yüksek DPI fırça çizimini yönetir.',
        },
        tech: ['Fabric.js v6', 'HTML Canvas 2D', 'SVG Masks'],
      },
      {
        id: 'codecs',
        title: { en: 'Local Codecs & OCR Engine', tr: 'Yerel Kodek ve OCR Motoru' },
        subtitle: { en: 'Zero-upload file parsing', tr: 'Sunucuya yüklemeden dosya işleme' },
        detail: {
          en: 'Decodes PSD, TIFF, and PDF inputs directly in browser memory; runs EN/TR OCR via Tesseract.js; encodes animated GIFs, ZIP icon packs, and PDFs.',
          tr: 'PSD, TIFF ve PDF dosyalarını doğrudan tarayıcı belleğinde çözümler; Tesseract.js ile EN/TR OCR çalıştırır; hareketli GIF, ZIP ikon paketi ve PDF üretir.',
        },
        tech: ['Tesseract.js', 'pdfjs-dist', 'pdf-lib', 'ag-psd', 'utif2', 'gifenc', 'jszip'],
      },
      {
        id: 'export',
        title: { en: 'Local Export & Project Save', tr: 'Yerel Dışa Aktarma ve Proje Kaydı' },
        subtitle: { en: '1x/2x/3x output & .dmproj', tr: '1x/2x/3x çıktı ve .dmproj' },
        detail: {
          en: 'Streams generated Blobs straight to disk using browser download APIs and serializes full editable projects into portable .dmproj files.',
          tr: 'Üretilen Blob verilerini tarayıcı indirme API’leriyle doğrudan diske yazar ve düzenlenebilir projeleri taşınabilir .dmproj dosyalarına dönüştürür.',
        },
        tech: ['Blob API', 'PNG / JPEG / WebP', 'SVG / PDF / ZIP'],
      },
    ],
  },
  {
    slug: 'dm-pdf-editor',
    kind: 'project',
    title: {
      en: 'DM PDF Editor',
      tr: 'DM PDF Editor',
    },
    subtitle: {
      en: 'Offline-first desktop PDF application pairing Electron with a Python/FastAPI sidecar',
      tr: 'Electron ile yerel Python/FastAPI motorunu birleştiren çevrimdışı öncelikli masaüstü PDF uygulaması',
    },
    summary: {
      en: 'Part of the DM PDF Studio desktop suite (v1.0.2). Built with Electron, React, Tailwind CSS, Vite, and Zustand on the front, communicating with a local Python + FastAPI PDF engine packaged as a Windows NSIS/portable installer.',
      tr: 'DM PDF Studio masaüstü serisinin bir parçası (v1.0.2). Ön yüzde Electron, React, Tailwind CSS, Vite ve Zustand kullanır; arka planda Windows NSIS/portable olarak paketlenen yerel Python + FastAPI PDF motoruyla haberleşir.',
    },
    role: {
      en: 'Creator & Desktop Systems Engineer',
      tr: 'Geliştirici ve Masaüstü Sistem Mühendisi',
    },
    timeline: {
      en: '2026',
      tr: '2026',
    },
    location: {
      en: 'Desktop (Windows · Offline-First)',
      tr: 'Masaüstü (Windows · Çevrimdışı Öncelikli)',
    },
    category: {
      en: 'Desktop Application',
      tr: 'Masaüstü Uygulaması',
    },
    status: {
      en: 'v1.0.2 · Public on GitHub',
      tr: 'v1.0.2 · GitHub’da Açık Kaynak',
    },
    stack: [
      'Electron',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Vite',
      'Zustand',
      'Python',
      'FastAPI',
      'electron-builder',
    ],
    links: [
      {
        label: { en: 'View on GitHub', tr: 'GitHub’da görüntüle' },
        url: 'https://github.com/DovletM2303/dm-pdf-editor',
      },
      {
        label: {
          en: 'Download Windows Installer (v1.0.2)',
          tr: 'Windows Kurulumunu İndir (v1.0.2)',
        },
        url: 'https://github.com/DovletM2303/dm-pdf-editor/releases/latest/download/DM.PDF.Editor.Setup.1.0.2.exe',
      },
    ],
    overview: {
      en: 'DM PDF Editor is an offline-first desktop PDF workstation designed for reliable local document editing without subscriptions or cloud transfers. It establishes the original visual standard for the DM desktop app series (Palette A — Slate & Indigo).',
      tr: 'DM PDF Editor, abonelik veya bulut aktarımı gerektirmeden güvenilir yerel belge düzenleme için geliştirilen çevrimdışı öncelikli bir masaüstü PDF çalışma ortamıdır. DM masaüstü uygulama serisinin özgün görsel standardını (Palet A — Slate ve Indigo) belirler.',
    },
    problem: {
      en: 'Handling heavy or confidential PDF documents in browser-only tools can hit memory limits and privacy concerns, while full desktop suites are often bloated or subscription-locked.',
      tr: 'Ağır veya gizli PDF belgelerini yalnızca tarayıcı tabanlı araçlarda işlemek bellek sınırlarına ve gizlilik sorunlarına yol açabilir; kapsamlı masaüstü paketleri ise çoğu zaman hantal veya abonelik kilitlidir.',
    },
    approach: {
      en: 'By pairing a responsive React + Zustand interface inside Electron with a dedicated local Python + FastAPI sidecar (engine/), UI interaction stays smooth while CPU-heavy PDF manipulation executes natively on the user’s machine.',
      tr: 'Electron içindeki akıcı React + Zustand arayüzünü ayrı bir yerel Python + FastAPI yan süreciyle (engine/) eşleştirerek, yoğun CPU gerektiren PDF işlemleri kullanıcının makinesinde yerel olarak çalışırken arayüzün akıcı kalmasını sağladım.',
    },
    highlights: [
      {
        en: 'Clean separation between the Electron/React desktop shell (src/, electron/) and the local Python + FastAPI PDF engine sidecar (engine/).',
        tr: 'Electron/React masaüstü kabuğu (src/, electron/) ile yerel Python + FastAPI PDF motoru (engine/) arasında net mimari ayrım.',
      },
      {
        en: 'Packaged for Windows distribution using electron-builder in both NSIS installer and portable executable formats.',
        tr: 'electron-builder ile hem NSIS kurulum paketi hem de taşınabilir (portable) çalıştırılabilir dosya olarak Windows dağıtımı.',
      },
      {
        en: 'Defined the DM desktop Palette A design system: Dark Slate (#0F172A), Light Slate (#F8FAFC), and Indigo (#4F46E5 / #6366F1) with a folded-page DM monogram icon.',
        tr: 'DM masaüstü Palet A tasarım sistemini tanımladım: Koyu Slate (#0F172A), Açık Slate (#F8FAFC), Indigo (#4F46E5 / #6366F1) ve katlanmış köşeli DM monogram simgesi.',
      },
    ],
    decisions: [
      {
        title: {
          en: 'Hybrid Electron + Python sidecar',
          tr: 'Hibrit Electron + Python yan süreç mimarisi',
        },
        body: {
          en: 'JavaScript excels at building modern, tactile document interfaces, whereas Python provides mature local PDF libraries. Running FastAPI strictly on localhost gives the best of both ecosystems offline.',
          tr: 'JavaScript modern ve dokunsal belge arayüzleri geliştirmede güçlüdür; Python ise olgun yerel PDF kütüphaneleri sunar. FastAPI’yi yalnızca localhost üzerinde çalıştırmak iki ekosistemin avantajlarını çevrimdışı ortamda birleştirir.',
        },
      },
      {
        title: {
          en: 'Dual Windows packaging targets',
          tr: 'Çift Windows paketleme hedefi',
        },
        body: {
          en: 'Supporting both NSIS setup and portable builds makes the app easy to adopt on personal laptops as well as restricted lab computers without installation privileges.',
          tr: 'Hem NSIS kurulumu hem de taşınabilir sürüm desteği, uygulamanın kişisel bilgisayarların yanı sıra kurulum yetkisi kısıtlı laboratuvar bilgisayarlarında da kullanılabilmesini sağlar.',
        },
      },
    ],
    architectureTitle: {
      en: 'Desktop shell & local sidecar architecture',
      tr: 'Masaüstü kabuk ve yerel yan süreç mimarisi',
    },
    architectureSummary: {
      en: 'No external servers are contacted; the React renderer communicates locally with the Python/FastAPI engine spawned by Electron.',
      tr: 'Hiçbir dış sunucuyla iletişim kurulmaz; React arayüzü, Electron tarafından başlatılan Python/FastAPI motoruyla yerel olarak haberleşir.',
    },
    architectureLayers: [
      {
        id: 'shell',
        title: { en: 'Electron Main Process', tr: 'Electron Ana Süreci' },
        subtitle: { en: 'Window lifecycle & sidecar manager', tr: 'Pencere yaşam döngüsü ve yan süreç yönetimi' },
        detail: {
          en: 'Creates desktop windows, handles native file dialogs, manages the local Python engine lifecycle, and cleanly shuts down the sidecar on exit.',
          tr: 'Masaüstü pencerelerini oluşturur, yerel dosya iletişim kutularını yönetir, Python motorunun yaşam döngüsünü kontrol eder ve çıkışta süreci temiz biçimde kapatır.',
        },
        tech: ['Electron', 'Node.js', 'electron-builder'],
      },
      {
        id: 'renderer',
        title: { en: 'React + Zustand Renderer UI', tr: 'React + Zustand Arayüzü' },
        subtitle: { en: 'Slate & Indigo light/dark shell', tr: 'Slate ve Indigo açık/koyu kabuk' },
        detail: {
          en: 'Provides responsive page thumbnails, tool panels, keyboard shortcuts, and document state management styled with Tailwind CSS.',
          tr: 'Tailwind CSS ile biçimlendirilmiş sayfa küçük resimleri, araç panelleri, klavye kısayolları ve belge durum yönetimini sunar.',
        },
        tech: ['React', 'Tailwind CSS', 'Vite', 'Zustand'],
      },
      {
        id: 'bridge',
        title: { en: 'Local HTTP / IPC Bridge', tr: 'Yerel HTTP / IPC Köprüsü' },
        subtitle: { en: 'Loopback-only request channel', tr: 'Yalnızca loopback istek kanalı' },
        detail: {
          en: 'Typed boundary exchanging file paths, page operations, and progress status strictly over the local machine with zero cloud exposure.',
          tr: 'Dosya yollarını, sayfa işlemlerini ve ilerleme durumunu bulut erişimi olmadan yalnızca yerel makine üzerinden aktaran tipli arayüz katmanı.',
        },
        tech: ['localhost HTTP', 'Electron IPC'],
      },
      {
        id: 'engine',
        title: { en: 'Python + FastAPI Sidecar', tr: 'Python + FastAPI Yan Süreci' },
        subtitle: { en: 'engine/ document worker', tr: 'engine/ belge işleme motoru' },
        detail: {
          en: 'Performs local PDF parsing, rendering, manipulation, and output generation off the UI thread so the desktop interface stays responsive.',
          tr: 'Yerel PDF çözümleme, işleme ve çıktı üretimini arayüz iş parçacığından ayrı yürüterek masaüstü arayüzünün tepkiselliğini korur.',
        },
        tech: ['Python', 'FastAPI', 'Local FS'],
      },
    ],
  },
  {
    slug: 'tubitak-uav-thermal-soaring',
    kind: 'research',
    title: {
      en: 'Autonomous Thermal Soaring for Fixed-Wing UAVs',
      tr: 'Sabit Kanatlı İHA’larda Otonom Termal Süzülme',
    },
    subtitle: {
      en: 'TÜBİTAK 2209-A undergraduate research & TEKNOFEST 2026 preparation (ReLoop AYZEK)',
      tr: 'TÜBİTAK 2209-A lisans araştırma projesi ve TEKNOFEST 2026 hazırlıkları (ReLoop AYZEK)',
    },
    summary: {
      en: 'Developing autonomous thermal updraft estimation and soaring control for fixed-wing UAVs by combining an Extended Kalman Filter (EKF) with PPO reinforcement learning inside ArduPilot SITL and Gazebo 3D.',
      tr: 'ArduPilot SITL ve Gazebo 3D ortamında Genişletilmiş Kalman Filtresi (EKF) ile PPO pekiştirmeli öğrenme yaklaşımını birleştirerek sabit kanatlı İHA’lar için otonom termal süzülme kontrolü geliştirme çalışması.',
    },
    role: {
      en: 'Researcher & Team Member (ReLoop AYZEK)',
      tr: 'Araştırmacı / Takım Üyesi (ReLoop AYZEK)',
    },
    timeline: {
      en: 'Nov 2026 – Present',
      tr: 'Kasım 2026 – Devam Ediyor',
    },
    location: {
      en: 'Konya, Turkey',
      tr: 'Konya, Türkiye',
    },
    category: {
      en: 'TÜBİTAK 2209-A & TEKNOFEST',
      tr: 'TÜBİTAK 2209-A & TEKNOFEST',
    },
    status: {
      en: 'Ongoing Research',
      tr: 'Devam Eden Araştırma',
    },
    collaborators: ['Arda Meneviş', 'Yunus Annamyradov'],
    stack: ['ArduPilot SITL', 'Gazebo 3D', 'Extended Kalman Filter', 'PPO Reinforcement Learning', 'Python', 'C++'],
    links: [],
    overview: {
      en: 'This undergraduate research project under TÜBİTAK 2209-A explores how fixed-wing UAVs can extend flight endurance by autonomously locating and exploiting atmospheric thermal updrafts. In parallel, I contribute to the ReLoop AYZEK team’s TEKNOFEST 2026 competition preparation.',
      tr: 'TÜBİTAK 2209-A kapsamındaki bu lisans araştırma projesi, sabit kanatlı İHA’ların atmosferik termal yükseltileri otonom olarak tespit edip kullanarak uçuş süresini nasıl uzatabileceğini incelemektedir. Paralel olarak ReLoop AYZEK takımı bünyesinde TEKNOFEST 2026 yarışma hazırlıklarına katkı sağlıyorum.',
    },
    problem: {
      en: 'Battery-powered fixed-wing UAVs have limited endurance on long monitoring missions. Raw vertical-speed and position telemetry is noisy, making it difficult for a flight controller to reliably identify a drifting thermal core and stay centered inside it.',
      tr: 'Bataryalı sabit kanatlı İHA’lar uzun gözlem görevlerinde sınırlı uçuş süresine sahiptir. Ham dikey hız ve konum telemetrisi gürültülü olduğundan, uçuş kontrolcüsünün sürüklenen bir termal çekirdeği güvenilir biçimde belirleyip içinde kalması zordur.',
    },
    approach: {
      en: 'We build a closed-loop simulation pipeline pairing Gazebo 3D aerodynamic/thermal environments with ArduPilot SITL. An Extended Kalman Filter (EKF) estimates aircraft state and updraft structure from noisy readings, feeding clean observations to a PPO reinforcement learning policy for autonomous soaring guidance.',
      tr: 'Gazebo 3D aerodinamik ve termal ortamlarını ArduPilot SITL ile birleştiren kapalı çevrim bir simülasyon hattı kurguluyoruz. Genişletilmiş Kalman Filtresi (EKF) gürültülü ölçümlerden uçak durumunu ve termal yapıyı kestirerek PPO pekiştirmeli öğrenme politikasına temiz gözlemler sağlıyor.',
    },
    highlights: [
      {
        en: 'Closed-loop software-in-the-loop (SITL) testbed combining Gazebo 3D physics with ArduPilot fixed-wing flight dynamics.',
        tr: 'Gazebo 3D fiziğini ArduPilot sabit kanat uçuş dinamikleriyle birleştiren kapalı çevrim SITL test ortamı.',
      },
      {
        en: 'Extended Kalman Filter (EKF) estimator designed to smooth telemetry noise and track thermal updraft parameters.',
        tr: 'Telemetri gürültüsünü süzmek ve termal yükselti parametrelerini takip etmek için tasarlanan Genişletilmiş Kalman Filtresi (EKF) kestiricisi.',
      },
      {
        en: 'PPO reinforcement learning policy exploration for autonomous centering and altitude-gain soaring strategies.',
        tr: 'Otonom merkezleme ve irtifa kazanımı odaklı termal süzülme stratejileri için PPO pekiştirmeli öğrenme politikası.',
      },
      {
        en: 'Presented our TÜBİTAK 2209-A research with Arda Meneviş and Yunus Annamyradov at SUTİS 2026 (Selçuk University International Technology and Innovation Student Symposium, November 2026, Konya).',
        tr: 'TÜBİTAK 2209-A araştırmamızı Arda Meneviş ve Yunus Annamyradov ile birlikte SUTİS 2026 (Selçuk Üniversitesi Uluslararası Teknoloji ve İnovasyon Öğrenci Sempozyumu, Kasım 2026, Konya) etkinliğinde sunduk.',
      },
    ],
    decisions: [
      {
        title: {
          en: 'State estimation before RL policy',
          tr: 'RL politikası öncesinde durum kestirimi',
        },
        body: {
          en: 'Feeding EKF-filtered estimates instead of raw noisy sensor values stabilizes policy training and mirrors how safety-conscious flight stacks separate perception from control.',
          tr: 'Ham ve gürültülü sensör verileri yerine EKF ile süzülmüş kestirimleri kullanmak politika eğitimini dengeler ve algı ile kontrolü ayıran güvenli uçuş mimarisiyle örtüşür.',
        },
      },
      {
        title: {
          en: 'Simulation-first validation with ArduPilot SITL',
          tr: 'ArduPilot SITL ile önce simülasyonda doğrulama',
        },
        body: {
          en: 'Running algorithms against the real ArduPilot firmware in Gazebo 3D allows repeatable thermal trials before any physical airframe testing.',
          tr: 'Algoritmaların Gazebo 3D içinde gerçek ArduPilot yazılımına karşı test edilmesi, fiziksel uçuş öncesinde tekrarlanabilir termal denemeler yapılmasına olanak tanır.',
        },
      },
    ],
    architectureTitle: {
      en: 'Closed-loop thermal soaring simulation',
      tr: 'Kapalı çevrim termal süzülme simülasyonu',
    },
    architectureSummary: {
      en: 'Sensor readings flow from Gazebo 3D and ArduPilot SITL into the EKF estimator and PPO policy, which returns guidance commands back to the controller.',
      tr: 'Sensör verileri Gazebo 3D ve ArduPilot SITL’den EKF kestiricisine ve PPO politikasına akar; politika yönlendirme komutlarını kontrolcüye geri gönderir.',
    },
    architectureLayers: [
      {
        id: 'env',
        title: { en: 'Gazebo 3D Thermal Environment', tr: 'Gazebo 3D Termal Ortam' },
        subtitle: { en: 'Airframe physics & updraft fields', tr: 'Gövde fiziği ve yükselti alanları' },
        detail: {
          en: 'Simulates fixed-wing aerodynamics, wind disturbances, and synthetic atmospheric thermal columns for repeatable evaluation.',
          tr: 'Tekrarlanabilir değerlendirme için sabit kanat aerodinamiğini, rüzgâr bozucularını ve yapay atmosferik termal kolonları simüle eder.',
        },
        tech: ['Gazebo 3D', 'Physics Engine'],
      },
      {
        id: 'sitl',
        title: { en: 'ArduPilot SITL Flight Controller', tr: 'ArduPilot SITL Uçuş Kontrolcüsü' },
        subtitle: { en: 'Autopilot firmware & telemetry', tr: 'Otopilot yazılımı ve telemetri' },
        detail: {
          en: 'Executes the flight control firmware in software-in-the-loop mode, supplying attitude, airspeed, and vertical velocity telemetry.',
          tr: 'Uçuş kontrol yazılımını SITL modunda çalıştırarak yönelim, hava hızı ve dikey hız telemetrisini üretir.',
        },
        tech: ['ArduPilot SITL', 'MAVLink'],
      },
      {
        id: 'ekf',
        title: { en: 'Extended Kalman Filter (EKF)', tr: 'Genişletilmiş Kalman Filtresi (EKF)' },
        subtitle: { en: 'State & updraft estimation', tr: 'Durum ve termal kestirimi' },
        detail: {
          en: 'Filters measurement noise to construct a consistent state representation of aircraft motion relative to the thermal updraft.',
          tr: 'Ölçüm gürültüsünü süzerek hava aracının termal yükseltiye göre hareketine dair tutarlı bir durum temsili oluşturur.',
        },
        tech: ['EKF', 'State Estimation'],
      },
      {
        id: 'ppo',
        title: { en: 'PPO Reinforcement Learning Policy', tr: 'PPO Pekiştirmeli Öğrenme Politikası' },
        subtitle: { en: 'Autonomous soaring guidance', tr: 'Otonom süzülme yönlendirmesi' },
        detail: {
          en: 'Maps filtered observations to bank/turn guidance actions aimed at staying within updraft cores and gaining altitude efficiently.',
          tr: 'Süzülmüş gözlemleri, yükselti çekirdeğinde kalmayı ve verimli irtifa kazanmayı hedefleyen dönüş/yatış yönlendirme eylemlerine dönüştürür.',
        },
        tech: ['PPO', 'RL Policy', 'Python'],
      },
    ],
  },
  {
    slug: 'true-echo',
    kind: 'research',
    title: {
      en: 'True Echo — Acoustic Search & Rescue Concept',
      tr: 'True Echo — Akustik Arama Kurtarma Konsepti',
    },
    subtitle: {
      en: 'Gazi AI Tech Ideathon Finalist · Live web simulation and A1 poster',
      tr: 'Gazi AI Tech İdeatonu Finalisti · Canlı web simülasyonu ve A1 poster',
    },
    summary: {
      en: 'An acoustic analysis concept developed as a team to help detect signs of life beneath post-earthquake rubble, presented at Gazi University’s Gazi AI Tech Ideathon with an interactive web simulation and A1 technical poster.',
      tr: 'Deprem sonrası enkaz altındaki yaşam belirtilerinin akustik analizle tespitine yönelik sistem konseptini ekip olarak geliştirdik; canlı web simülasyonunu ve A1 sunum posterini tasarlayıp hayata geçirdim.',
    },
    role: {
      en: 'Gazi AI Tech Finalist · Developer & Designer',
      tr: 'Gazi AI Tech Finalisti · Geliştirici ve Tasarımcı',
    },
    timeline: {
      en: 'December 2026',
      tr: 'Aralık 2026',
    },
    location: {
      en: 'Ankara, Turkey',
      tr: 'Ankara, Türkiye',
    },
    category: {
      en: 'Ideathon Finalist Project',
      tr: 'İdeaton Finalist Projesi',
    },
    status: {
      en: 'Finalist · Live Demo Available',
      tr: 'Finalist · Canlı Demo Mevcut',
    },
    collaborators: ['Arda Meneviş', 'Yunus Annamyradov'],
    stack: ['HTML/CSS', 'JavaScript', 'Web Simulation', 'Acoustic Concept Design', 'Poster / UI Design'],
    links: [
      {
        label: { en: 'Open live simulation', tr: 'Canlı simülasyonu aç' },
        url: 'https://true-echo-selcuk.github.io/main',
      },
    ],
    overview: {
      en: 'Developed for the Gazi AI Tech Ideathon at Gazi University (December 2026), True Echo explores how structured acoustic signal analysis can assist search-and-rescue teams in locating potential signs of life trapped under debris after earthquakes.',
      tr: 'Gazi Üniversitesi’nde düzenlenen Gazi AI Tech İdeatonu (Aralık 2026) için geliştirilen True Echo, yapılandırılmış akustik sinyal analizinin deprem sonrasında enkaz altında kalan olası yaşam belirtilerinin tespitinde arama kurtarma ekiplerine nasıl yardımcı olabileceğini ele alır.',
    },
    problem: {
      en: 'During the critical hours after an earthquake, ambient surface noise, overlapping debris echoes, and limited team bandwidth make faint human sounds beneath rubble exceptionally hard to localize quickly.',
      tr: 'Deprem sonrasındaki kritik saatlerde yüzey ortam gürültüsü, üst üste binen enkaz yankıları ve kısıtlı ekip zamanı, enkaz altındaki zayıf insan seslerinin hızla yerinin belirlenmesini son derece zorlaştırır.',
    },
    approach: {
      en: 'To make the concept tangible for judges and technical reviewers, I helped design the end-to-end acoustic detection workflow, built a live interactive browser simulation hosted on GitHub Pages, and designed an A1 visual presentation poster.',
      tr: 'Konsepti jüri ve teknik değerlendiriciler için somut hale getirmek amacıyla uçtan uca akustik tespit akışını tasarladım, GitHub Pages üzerinde çalışan canlı etkileşimli bir web simülasyonu geliştirdim ve A1 boyutunda sunum posteri hazırladım.',
    },
    highlights: [
      {
        en: 'Selected as Finalist at Gazi AI Tech Ideathon (Gazi University, Ankara, December 2026) with Arda Meneviş and Yunus Annamyradov.',
        tr: 'Arda Meneviş ve Yunus Annamyradov ile birlikte Gazi AI Tech İdeatonu’nda (Gazi Üniversitesi, Ankara, Aralık 2026) ekip olarak finalist seçildik.',
      },
      {
        en: 'Interactive web simulation deployed at true-echo-selcuk.github.io/main to demonstrate the acoustic analysis concept live in the browser.',
        tr: 'Akustik analiz konseptini tarayıcıda canlı göstermek için true-echo-selcuk.github.io/main adresinde yayınlanan etkileşimli web simülasyonu.',
      },
      {
        en: 'Designed the A1 presentation poster communicating the problem statement, signal pipeline, and operator concept clearly.',
        tr: 'Problem tanımını, sinyal işleme hattını ve operatör akışını net biçimde aktaran A1 sunum posterini tasarladım.',
      },
    ],
    decisions: [
      {
        title: {
          en: 'Interactive browser simulation over static slides',
          tr: 'Statik slaytlar yerine etkileşimli web simülasyonu',
        },
        body: {
          en: 'Packaging the concept into a zero-install live link let reviewers explore the acoustic detection scenario directly rather than imagining how a pipeline might behave.',
          tr: 'Konsepti kurulum gerektirmeyen canlı bir bağlantıyla sunmak, değerlendiricilerin süreci hayal etmek yerine doğrudan deneyimlemesini sağladı.',
        },
      },
      {
        title: {
          en: 'Clear separation of concept vs. validated field hardware',
          tr: 'Konsept ile doğrulanmış saha donanımının net ayrımı',
        },
        body: {
          en: 'True Echo is explicitly framed as a system concept and interactive simulation developed for an ideathon, avoiding overstated field-deployment claims.',
          tr: 'True Echo, aşırı saha iddialarından kaçınarak açıkça bir ideaton için geliştirilmiş sistem konsepti ve etkileşimli simülasyon olarak konumlandırılmıştır.',
        },
      },
    ],
    architectureTitle: {
      en: 'Conceptual acoustic detection pipeline',
      tr: 'Kavramsal akustik tespit hattı',
    },
    architectureSummary: {
      en: 'End-to-end flow represented in the True Echo simulation concept, from debris acoustic capture to operator triage.',
      tr: 'Enkaz akustik verisinin yakalanmasından operatör önceliklendirmesine kadar True Echo simülasyon konseptinde modellenen uçtan uca akış.',
    },
    architectureLayers: [
      {
        id: 'capture',
        title: { en: 'Acoustic Capture Concept', tr: 'Akustik Yakalama Konsepti' },
        subtitle: { en: 'Surface & rubble-coupled input', tr: 'Yüzey ve enkaz bağlantılı girdi' },
        detail: {
          en: 'Models multi-point listening across debris surfaces where faint knocking, voice, or rhythmic life-sign vibrations may propagate.',
          tr: 'Zayıf vurma, ses veya ritmik yaşam belirtisi titreşimlerinin yayılabileceği enkaz yüzeylerinde çok noktalı dinlemeyi modeller.',
        },
        tech: ['Acoustic Signals', 'Simulation Model'],
      },
      {
        id: 'filter',
        title: { en: 'Noise Conditioning Stage', tr: 'Gürültü Arındırma Aşaması' },
        subtitle: { en: 'Separating ambient clutter', tr: 'Ortam gürültüsünü ayrıştırma' },
        detail: {
          en: 'Conceptual filtering step designed to suppress background machinery and wind noise while preserving low-amplitude human indicators.',
          tr: 'Düşük genlikli insan belirtilerini korurken arka plan makine ve rüzgâr gürültüsünü bastırmayı hedefleyen kavramsal filtreleme adımı.',
        },
        tech: ['Signal Conditioning', 'Frequency Bands'],
      },
      {
        id: 'detect',
        title: { en: 'Pattern Detection Concept', tr: 'Örüntü Tespit Konsepti' },
        subtitle: { en: 'Candidate life-sign scoring', tr: 'Aday yaşam belirtisi puanlama' },
        detail: {
          en: 'Highlights recurring acoustic signatures so rescue teams can prioritize candidate listening zones efficiently.',
          tr: 'Arama kurtarma ekiplerinin aday dinleme bölgelerini verimli biçimde önceliklendirebilmesi için tekrarlayan akustik izleri öne çıkarır.',
        },
        tech: ['Pattern Analysis', 'Triage Concept'],
      },
      {
        id: 'sim',
        title: { en: 'Web Simulation & Poster View', tr: 'Web Simülasyonu ve Poster Görünümü' },
        subtitle: { en: 'true-echo-selcuk.github.io/main', tr: 'true-echo-selcuk.github.io/main' },
        detail: {
          en: 'Interactive browser presentation paired with the A1 ideathon poster to communicate the workflow visually to reviewers.',
          tr: 'İş akışını değerlendiricilere görsel olarak aktarmak için A1 ideaton posteriyle eşleştirilen etkileşimli tarayıcı sunumu.',
        },
        tech: ['JavaScript', 'HTML/CSS', 'GitHub Pages'],
      },
    ],
  },
];

export const ENGINEERING_PROJECTS = CASE_STUDIES.filter((item) => item.kind === 'project');
export const RESEARCH_PROJECTS = CASE_STUDIES.filter((item) => item.kind === 'research');

export const EDUCATION = {
  school: {
    en: 'Selçuk University',
    tr: 'Selçuk Üniversitesi',
  },
  degree: {
    en: 'B.Sc. in Computer Engineering',
    tr: 'Bilgisayar Mühendisliği (Lisans)',
  },
  location: {
    en: 'Konya, Turkey',
    tr: 'Konya, Türkiye',
  },
  expected: {
    en: 'Expected Graduation: June 2030',
    tr: 'Tahmini Mezuniyet: Haziran 2030',
  },
  coursework: {
    en: 'Data Structures & Algorithms, Object-Oriented Programming, Computer Architecture, Database Systems',
    tr: 'Veri Yapıları ve Algoritmalar, Nesne Yönelimli Programlama, Bilgisayar Mimarisi, Veritabanı Sistemleri',
  },
  note: {
    en: 'Completed TÖMER Turkish Language Preparatory Program with academic proficiency.',
    tr: 'TÖMER Türkçe Hazırlık Programını akademik yeterlilik derecesiyle tamamladım.',
  },
};

export const HONORS = [
  {
    title: {
      en: 'Finalist — Gazi AI Tech Ideathon',
      tr: 'Finalist — Gazi AI Tech İdeatonu',
    },
    org: {
      en: 'Gazi University',
      tr: 'Gazi Üniversitesi',
    },
    location: {
      en: 'Ankara, Turkey',
      tr: 'Ankara, Türkiye',
    },
    date: {
      en: 'December 2026',
      tr: 'Aralık 2026',
    },
  },
  {
    title: {
      en: 'Honorable Mention — Turkmen National Olympiad in Informatics',
      tr: 'Mansiyon Ödülü — Türkmenistan Ulusal Bilişim Olimpiyatı',
    },
    org: {
      en: 'National Informatics Olympiad',
      tr: 'Ulusal Bilişim Olimpiyatı',
    },
    location: {
      en: 'Ashgabat, TKM',
      tr: 'Aşkabat, TKM',
    },
    date: {
      en: 'March 2024',
      tr: 'Mart 2024',
    },
  },
  {
    title: {
      en: 'Bronze Medal — International School of Informatics for Juniors (ISIJ)',
      tr: 'Bronz Madalya — Uluslararası Gençler Bilişim Okulu (ISIJ)',
    },
    org: {
      en: 'ISIJ',
      tr: 'ISIJ',
    },
    location: {
      en: 'Dushanbe, TJK',
      tr: 'Duşanbe, TJK',
    },
    date: {
      en: 'July 2023',
      tr: 'Temmuz 2023',
    },
  },
];

export const LEADERSHIP = [
  {
    role: {
      en: 'Head of Informatics Branch',
      tr: 'Bilişim Kolu Başkanı',
    },
    org: {
      en: '86th Specialized Secondary School',
      tr: '86. İhtisaslaşmış Lise',
    },
    location: {
      en: 'Ashgabat, Turkmenistan',
      tr: 'Aşkabat, Türkmenistan',
    },
    date: {
      en: 'Sep 2023 – May 2025',
      tr: 'Eylül 2023 – Mayıs 2025',
    },
    bullets: [
      {
        en: 'Led a team of 3 tutors to deliver competitive programming courses and exams, preparing 10+ students for international olympiads.',
        tr: '10’dan fazla öğrenciyi uluslararası olimpiyatlara hazırlamak amacıyla 3 eğitmenden oluşan ekibi yöneterek rekabetçi programlama kursları ve sınavları düzenledim.',
      },
      {
        en: 'Deployed reliable Wi-Fi infrastructure in low-connectivity areas and secured funding for computer hardware so students had essential learning resources.',
        tr: 'Bağlantı imkânı kısıtlı alanlarda güvenilir Wi-Fi altyapısı kurdum ve bilgisayar donanımı için fon sağlayarak öğrencilerin gerekli öğrenim kaynaklarına erişimini güvence altına aldım.',
      },
    ],
  },
  {
    role: {
      en: 'Competitive Programming Tutor',
      tr: 'Rekabetçi Programlama Eğitmeni',
    },
    org: {
      en: '86th Specialized Secondary School',
      tr: '86. İhtisaslaşmış Lise',
    },
    location: {
      en: 'Ashgabat, Turkmenistan',
      tr: 'Aşkabat, Türkmenistan',
    },
    date: {
      en: 'Sep 2021 – May 2025',
      tr: 'Eylül 2021 – Mayıs 2025',
    },
    bullets: [
      {
        en: 'Trained 8+ beginner students in core competitive programming foundations and algorithmic problem solving.',
        tr: '8’den fazla başlangıç seviyesi öğrenciye rekabetçi programlama temel eğitimi ve algoritmik problem çözme becerileri kazandırdım.',
      },
      {
        en: 'Administered regular exams and assignments to track progress and help learners transition toward IOI and IZHO competition tracks.',
        tr: 'Öğrenci gelişimini takip etmek için düzenli sınavlar ve ödevler uygulayarak öğrencilerin IOI ve IZHO gibi uluslararası yarışma süreçlerine geçişine destek oldum.',
      },
    ],
  },
];

export const PRESENTATIONS = [
  {
    citation: {
      en: 'Mommadov, D., Meneviş, A., Annamyradov, Y. "Autonomous Thermal Soaring for Fixed-Wing UAVs (TÜBİTAK 2209-A)" — SUTİS 2026 (Selçuk University International Technology and Innovation Student Symposium), Konya, Turkey. (November 2026)',
      tr: 'Mommadov, D., Meneviş, A., Annamyradov, Y. "Sabit Kanatlı İHA’larda Otonom Termal Süzülme (TÜBİTAK 2209-A)" — SUTİS 2026 (Selçuk Üniversitesi Uluslararası Teknoloji ve İnovasyon Öğrenci Sempozyumu), Konya, Türkiye. (Kasım 2026)',
    },
  },
  {
    citation: {
      en: 'Mommadov, D., Atageldiyev, K. "University Application Procedures Seminar" — 86th Specialized High School, Ashgabat, Turkmenistan. (October 3, 2024)',
      tr: 'Mommadov, D., Atageldiyev, K. "Üniversite Başvuru Süreçleri Semineri" — 86. İhtisaslaşmış Lise, Aşkabat, Türkmenistan. (3 Ekim 2024)',
    },
  },
];

export const SKILLS = {
  engineering: [
    'C++',
    'TypeScript',
    'JavaScript',
    'React',
    'Python',
    'Go',
    'SQL',
    'HTML/CSS',
    'Tailwind CSS',
    'Electron',
    'FastAPI',
  ],
  design: ['Figma', 'Adobe Illustrator', 'Adobe Photoshop'],
  languages: [
    { name: { en: 'Turkmen', tr: 'Türkmence' }, level: { en: 'Native', tr: 'Ana Dil' } },
    { name: { en: 'Turkish', tr: 'Türkçe' }, level: { en: 'Fluent', tr: 'Akıcı' } },
    { name: { en: 'English', tr: 'İngilizce' }, level: { en: 'Intermediate', tr: 'Orta' } },
    { name: { en: 'Russian', tr: 'Rusça' }, level: { en: 'Intermediate', tr: 'Orta' } },
  ],
};
