import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT, 'public');

const CHROME_CANDIDATES = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
];

function findBrowser() {
  for (const candidate of CHROME_CANDIDATES) {
    if (fs.existsSync(candidate)) return candidate;
  }
  throw new Error('Could not find Chrome or Edge executable for PDF generation.');
}

const CSS = `
  @page {
    size: A4;
    margin: 11.5mm 14mm 10.5mm 14mm;
  }

  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  html, body {
    background: #ffffff;
    color: #000000;
    font-family: Calibri, 'Segoe UI', Arial, sans-serif;
    font-size: 9.2pt;
    line-height: 1.28;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }

  a {
    color: #000000;
    text-decoration: none;
  }

  a.link-accent {
    color: #0b5394;
  }

  .header {
    text-align: center;
    margin-bottom: 7pt;
  }

  .name {
    font-size: 20pt;
    font-weight: 700;
    letter-spacing: -0.01em;
    line-height: 1.1;
    margin-bottom: 2.5pt;
  }

  .contact {
    font-size: 8.9pt;
    color: #111111;
  }

  .section {
    margin-top: 7.5pt;
  }

  .section-title {
    font-size: 9.5pt;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.025em;
    border-bottom: 1pt solid #000000;
    padding-bottom: 1.2pt;
    margin-bottom: 4pt;
  }

  .entry {
    margin-bottom: 5pt;
  }

  .entry:last-child {
    margin-bottom: 0;
  }

  .row {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 12pt;
  }

  .row-left {
    font-weight: 700;
    font-size: 9.2pt;
  }

  .row-right {
    font-weight: 700;
    font-size: 8.9pt;
    white-space: nowrap;
  }

  .sub-row {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 12pt;
    font-style: italic;
    font-size: 8.9pt;
    color: #1a1a1a;
    margin-bottom: 1.2pt;
  }

  .honor-row {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 12pt;
    margin-bottom: 1.8pt;
    font-size: 9.1pt;
  }

  .honor-row:last-child {
    margin-bottom: 0;
  }

  .honor-right {
    font-style: italic;
    font-size: 8.9pt;
    white-space: nowrap;
  }

  ul {
    padding-left: 14pt;
    margin-top: 1pt;
  }

  li {
    margin-bottom: 1.5pt;
    font-size: 9pt;
    line-height: 1.27;
  }

  li:last-child {
    margin-bottom: 0;
  }

  .skill-line {
    font-size: 9pt;
    line-height: 1.32;
    margin-bottom: 1.6pt;
  }

  .skill-line:last-child {
    margin-bottom: 0;
  }

  .presentation {
    font-size: 8.9pt;
    line-height: 1.28;
    margin-bottom: 2.2pt;
  }

  .presentation:last-child {
    margin-bottom: 0;
  }
`;

function renderDoc(lang, data) {
  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8" />
  <title>Dovlet Mommadov — CV (${lang.toUpperCase()})</title>
  <style>${CSS}</style>
</head>
<body>
  <header class="header">
    <div class="name">Dovlet Mommadov</div>
    <div class="contact">
      ${data.location} &bull;
      <a href="mailto:dovletmommadov@gmail.com">dovletmommadov@gmail.com</a> &bull;
      <a class="link-accent" href="https://www.linkedin.com/in/dovlet-mommadov">LinkedIn: dovlet-mommadov</a> &bull;
      <a class="link-accent" href="https://github.com/DovletM2303">GitHub: DovletM2303</a>
    </div>
  </header>

  <section class="section">
    <div class="section-title">${data.headings.education}</div>
    <div class="entry">
      <div class="row">
        <span class="row-left">${data.education.school}</span>
        <span class="row-right">${data.education.location}</span>
      </div>
      <div class="sub-row">
        <span>${data.education.degree}</span>
        <span>${data.education.date}</span>
      </div>
      <ul>
        ${data.education.bullets.map((b) => `<li>${b}</li>`).join('\n        ')}
      </ul>
    </div>
  </section>

  <section class="section">
    <div class="section-title">${data.headings.honors}</div>
    ${data.honors
      .map(
        (h) => `<div class="honor-row">
      <span><strong>${h.title}</strong>${h.org ? ` (${h.org})` : ''}</span>
      <span class="honor-right">${h.meta}</span>
    </div>`
      )
      .join('\n    ')}
  </section>

  <section class="section">
    <div class="section-title">${data.headings.projects}</div>
    ${data.projects
      .map(
        (p) => `<div class="entry">
      <div class="row">
        <span class="row-left">${p.title}</span>
        <span class="row-right">${p.location}</span>
      </div>
      <div class="sub-row">
        <span>${p.role}</span>
        <span>${p.date}</span>
      </div>
      <ul>
        ${p.bullets.map((b) => `<li>${b}</li>`).join('\n        ')}
      </ul>
    </div>`
      )
      .join('\n    ')}
  </section>

  <section class="section">
    <div class="section-title">${data.headings.experience}</div>
    ${data.experience
      .map(
        (e) => `<div class="entry">
      <div class="row">
        <span class="row-left">${e.org}</span>
        <span class="row-right">${e.location}</span>
      </div>
      <div class="sub-row">
        <span>${e.role}</span>
        <span>${e.date}</span>
      </div>
      <ul>
        ${e.bullets.map((b) => `<li>${b}</li>`).join('\n        ')}
      </ul>
    </div>`
      )
      .join('\n    ')}
  </section>

  <section class="section">
    <div class="section-title">${data.headings.activities}</div>
    ${data.activities
      .map(
        (a) => `<div class="entry">
      <div class="row">
        <span class="row-left">${a.org}</span>
        <span class="row-right">${a.location}</span>
      </div>
      <div class="sub-row">
        <span>${a.role}</span>
        <span>${a.date}</span>
      </div>
      <ul>
        ${a.bullets.map((b) => `<li>${b}</li>`).join('\n        ')}
      </ul>
    </div>`
      )
      .join('\n    ')}
  </section>

  <section class="section">
    <div class="section-title">${data.headings.presentations}</div>
    ${data.presentations.map((p) => `<p class="presentation">${p}</p>`).join('\n    ')}
  </section>

  <section class="section">
    <div class="section-title">${data.headings.skills}</div>
    <div class="skill-line"><strong>${data.skills.engineeringLabel}:</strong> ${data.skills.engineering}</div>
    <div class="skill-line"><strong>${data.skills.designLabel}:</strong> ${data.skills.design}</div>
    <div class="skill-line"><strong>${data.skills.languagesLabel}:</strong> ${data.skills.languages}</div>
  </section>
</body>
</html>`;
}

const EN_DATA = {
  location: 'Konya, Turkey',
  headings: {
    education: 'Education',
    honors: 'Honors & Awards',
    projects: 'Projects & Research',
    experience: 'Experience',
    activities: 'Activities',
    presentations: 'Presentations',
    skills: 'Skills',
  },
  education: {
    school: 'Selcuk University',
    location: 'Konya, Turkey',
    degree: 'Bachelor of Science in Computer Engineering',
    date: 'Expected Graduation: June 2030',
    bullets: [
      '<strong>Related Coursework:</strong> Data Structures &amp; Algorithms, Object-Oriented Programming, Computer Architecture, and Database Systems.',
      'Completed TÖMER Turkish Language Preparatory Program with academic proficiency.',
    ],
  },
  honors: [
    {
      title: 'Finalist &ndash; Gazi AI Tech Ideathon',
      org: 'Gazi University',
      meta: 'Ankara | December 2026',
    },
    {
      title: 'Honorable Mention &ndash; Turkmen National Olympiad in Informatics',
      org: '',
      meta: 'Ashgabat, TKM | March 2024',
    },
    {
      title: 'Bronze Medal &ndash; International School of Informatics for Juniors (ISIJ)',
      org: '',
      meta: 'Dushanbe, TJK | July 2023',
    },
  ],
  projects: [
    {
      title: 'DM Image Editor &ndash; Client-Side Web Image Suite',
      location: 'Web (Static / Client-Side)',
      role: 'Creator, UI/UX &amp; Frontend Engineer',
      date: '2026',
      bullets: [
        'Built a zero-upload, bilingual (EN/TR) image editor with 23 tools across 6 categories using React 19, TypeScript, Tailwind CSS v4, and Zustand (<a class="link-accent" href="https://github.com/DovletM2303/dm-image-editor">github.com/DovletM2303/dm-image-editor</a>).',
        'Engineered a full-viewport multi-page Fabric.js v6 Photo Editor with local EN+TR OCR (Tesseract.js), PSD/PDF/TIFF/GIF/SVG pipelines, masks, blend modes, and .dmproj project save/open.',
      ],
    },
    {
      title: 'DM PDF Editor &ndash; Offline-First Desktop PDF App',
      location: 'Desktop (Windows)',
      role: 'Creator &amp; Desktop Systems Engineer',
      date: '2026',
      bullets: [
        'Architected a hybrid desktop PDF suite (v1.0.2) pairing an Electron + React + Zustand interface with a local Python + FastAPI sidecar engine for private offline processing (<a class="link-accent" href="https://github.com/DovletM2303/dm-pdf-editor">github.com/DovletM2303/dm-pdf-editor</a>).',
        'Packaged Windows NSIS and portable builds with electron-builder and established the DM desktop Slate &amp; Indigo visual system.',
      ],
    },
    {
      title: 'TÜBİTAK 2209-A &amp; TEKNOFEST 2026 &ndash; Autonomous Thermal Soaring',
      location: 'Konya, Turkey',
      role: 'Researcher / Team Member (ReLoop AYZEK)',
      date: 'Nov 2026 &ndash; Present',
      bullets: [
        'Developing autonomous thermal soaring for fixed-wing UAVs using an Extended Kalman Filter (EKF) and PPO reinforcement learning inside ArduPilot SITL &amp; Gazebo 3D.',
        'Contributing to the ReLoop AYZEK team&rsquo;s TEKNOFEST 2026 competition engineering and simulation workflow.',
      ],
    },
    {
      title: 'True Echo &ndash; Acoustic Search &amp; Rescue Concept',
      location: 'Ankara, Turkey',
      role: 'Gazi AI Tech Finalist | Developer &amp; Designer',
      date: 'December 2026',
      bullets: [
        'Collaboratively developed a post-earthquake acoustic analysis concept for detecting signs of life beneath rubble; built the live web simulation (<a class="link-accent" href="https://true-echo-selcuk.github.io/main">true-echo-selcuk.github.io/main</a>) and designed the A1 presentation poster.',
      ],
    },
  ],
  experience: [
    {
      org: '86th Specialized Secondary School',
      location: 'Ashgabat, Turkmenistan',
      role: 'Head of Informatics Branch',
      date: 'September 2023 &ndash; May 2025',
      bullets: [
        'Managed a team of 3 tutors to deliver competitive programming courses and exams, preparing 10+ students for international olympiads.',
        'Deployed reliable Wi-Fi infrastructure in low-connectivity areas and secured funding for computer hardware, ensuring all students had essential resources for effective learning.',
      ],
    },
  ],
  activities: [
    {
      org: '86th Specialized Secondary School',
      location: 'Ashgabat, Turkmenistan',
      role: 'Competitive Programming Tutor',
      date: 'September 2021 &ndash; May 2025',
      bullets: [
        'Provided foundational training in competitive programming for 8+ beginner students, building core algorithmic problem-solving skills.',
        'Administered regular exams and assignments to track student growth, helping learners transition toward advanced international competition tracks like IOI and IZHO.',
      ],
    },
  ],
  presentations: [
    'Mommadov, D., Meneviş, A., Annamyradov, Y. &ldquo;Autonomous Thermal Soaring for Fixed-Wing UAVs (TÜBİTAK 2209-A)&rdquo; &mdash; SUTİS 2026 (Selçuk University International Technology and Innovation Student Symposium), Konya, Turkey. <em>(November 2026)</em>',
    'Mommadov, D., Atageldiyev, K. &ldquo;University Application Procedures Seminar&rdquo; &mdash; Presented at 86th Specialized High School, Ashgabat, Turkmenistan. <em>(October 3, 2024)</em>',
  ],
  skills: {
    engineeringLabel: 'Programming &amp; Frameworks',
    engineering: 'C++, TypeScript, JavaScript, React, Python, Go, SQL, HTML/CSS, Tailwind CSS, Electron, FastAPI',
    designLabel: 'Design',
    design: 'Figma, Adobe Illustrator, Adobe Photoshop',
    languagesLabel: 'Languages',
    languages: 'Turkmen (Native), Turkish (Fluent), English (Intermediate), Russian (Intermediate)',
  },
};

const TR_DATA = {
  location: 'Konya, Türkiye',
  headings: {
    education: 'Eğitim',
    honors: 'Ödüller ve Başarılar',
    projects: 'Projeler ve Ar-Ge Çalışmaları',
    experience: 'Deneyim',
    activities: 'Faaliyetler',
    presentations: 'Sunumlar',
    skills: 'Yetkinlikler',
  },
  education: {
    school: 'Selçuk Üniversitesi',
    location: 'Konya, Türkiye',
    degree: 'Bilgisayar Mühendisliği (Lisans)',
    date: 'Tahmini Mezuniyet: Haziran 2030',
    bullets: [
      '<strong>İlgili Dersler:</strong> Veri Yapıları ve Algoritmalar, Nesne Yönelimli Programlama, Bilgisayar Mimarisi ve Veritabanı Sistemleri.',
      'TÖMER Türkçe Hazırlık Programını akademik yeterlilik derecesiyle tamamladım.',
    ],
  },
  honors: [
    {
      title: 'Finalist &ndash; Gazi AI Tech İdeatonu',
      org: 'Gazi Üniversitesi',
      meta: 'Ankara | Aralık 2026',
    },
    {
      title: 'Mansiyon Ödülü &ndash; Türkmenistan Ulusal Bilişim Olimpiyatı',
      org: '',
      meta: 'Aşkabat, TKM | Mart 2024',
    },
    {
      title: 'Bronz Madalya &ndash; Uluslararası Gençler Bilişim Okulu (ISIJ)',
      org: '',
      meta: 'Duşanbe, TJK | Temmuz 2023',
    },
  ],
  projects: [
    {
      title: 'DM Image Editor &ndash; İstemci Taraflı Web Görsel Editörü',
      location: 'Web (Statik / İstemci Taraflı)',
      role: 'Geliştirici, UI/UX ve Frontend Mühendisi',
      date: '2026',
      bullets: [
        'React 19, TypeScript, Tailwind CSS v4 ve Zustand ile 6 kategoride 23 araç barındıran, sunucuya dosya yüklemeyen iki dilli (EN/TR) bir görsel düzenleyici geliştirdim (<a class="link-accent" href="https://github.com/DovletM2303/dm-image-editor">github.com/DovletM2303/dm-image-editor</a>).',
        'Yerel EN+TR OCR (Tesseract.js), PSD/PDF/TIFF/GIF/SVG iş hatları, maskeler, karışım modları ve .dmproj proje kaydı destekli çok sayfalı Fabric.js v6 Fotoğraf Editörünü oluşturdum.',
      ],
    },
    {
      title: 'DM PDF Editor &ndash; Çevrimdışı Öncelikli Masaüstü PDF Uygulaması',
      location: 'Masaüstü (Windows)',
      role: 'Geliştirici ve Masaüstü Sistem Mühendisi',
      date: '2026',
      bullets: [
        'Electron + React + Zustand arayüzünü yerel Python + FastAPI yan süreciyle eşleştiren çevrimdışı öncelikli hibrit masaüstü PDF uygulamasını (v1.0.2) tasarlayıp geliştirdim (<a class="link-accent" href="https://github.com/DovletM2303/dm-pdf-editor">github.com/DovletM2303/dm-pdf-editor</a>).',
        'electron-builder ile Windows NSIS ve taşınabilir sürümlerini paketledim; DM masaüstü Slate ve Indigo görsel sistemini tanımladım.',
      ],
    },
    {
      title: 'TÜBİTAK 2209-A &amp; TEKNOFEST 2026 &ndash; Otonom Termal Süzülme',
      location: 'Konya, Türkiye',
      role: 'Araştırmacı / Takım Üyesi (ReLoop AYZEK)',
      date: 'Kasım 2026 &ndash; Devam Ediyor',
      bullets: [
        'Sabit kanatlı İHA&rsquo;larda Genişletilmiş Kalman Filtresi (EKF) ve PPO pekiştirmeli öğrenme tabanlı otonom termal süzülme (ArduPilot SITL &amp; Gazebo 3D) üzerine TÜBİTAK 2209-A lisans araştırma projesi geliştiriyorum.',
        'ReLoop AYZEK takımı bünyesinde TEKNOFEST 2026 yarışma hazırlıklarına ve simülasyon sürecine aktif katkı sağlıyorum.',
      ],
    },
    {
      title: 'True Echo &ndash; Akustik Arama Kurtarma Konsepti',
      location: 'Ankara, Türkiye',
      role: 'Gazi AI Tech Finalisti | Geliştirici ve Tasarımcı',
      date: 'Aralık 2026',
      bullets: [
        'Deprem sonrası enkaz altındaki yaşam belirtilerinin akustik analizle tespitine yönelik sistem konseptini ekip olarak geliştirdik; <a class="link-accent" href="https://true-echo-selcuk.github.io/main">true-echo-selcuk.github.io/main</a> üzerinde canlı web simülasyonunu ve A1 sunum posterini tasarladım.',
      ],
    },
  ],
  experience: [
    {
      org: '86. İhtisaslaşmış Lise',
      location: 'Aşkabat, Türkmenistan',
      role: 'Bilişim Kolu Başkanı',
      date: 'Eylül 2023 &ndash; Mayıs 2025',
      bullets: [
        '10&rsquo;dan fazla öğrenciyi uluslararası olimpiyatlara hazırlamak amacıyla 3 eğitmenden oluşan bir ekibi yöneterek rekabetçi programlama kursları ve sınavları düzenledim.',
        'Bağlantı imkânı kısıtlı alanlarda güvenilir Wi-Fi altyapısı kurdum ve bilgisayar donanımı için fon sağlayarak tüm öğrencilerin etkili öğrenim için gerekli kaynaklara erişimini güvence altına aldım.',
      ],
    },
  ],
  activities: [
    {
      org: '86. İhtisaslaşmış Lise',
      location: 'Aşkabat, Türkmenistan',
      role: 'Rekabetçi Programlama Eğitmeni',
      date: 'Eylül 2021 &ndash; Mayıs 2025',
      bullets: [
        '8&rsquo;den fazla başlangıç seviyesi öğrenciye rekabetçi programlama temel eğitimi vererek ileri düzey yarışmalar için gerekli algoritmik becerileri kazandırdım.',
        'Öğrenci gelişimini takip etmek için düzenli sınavlar ve ödevler uygulayarak öğrencilerin IOI ve IZHO gibi ileri düzey uluslararası yarışma süreçlerine geçişine destek oldum.',
      ],
    },
  ],
  presentations: [
    'Mommadov, D., Meneviş, A., Annamyradov, Y. &ldquo;Sabit Kanatlı İHA&rsquo;larda Otonom Termal Süzülme (TÜBİTAK 2209-A)&rdquo; &mdash; SUTİS 2026 (Selçuk Üniversitesi Uluslararası Teknoloji ve İnovasyon Öğrenci Sempozyumu), Konya, Türkiye. <em>(Kasım 2026)</em>',
    'Mommadov, D., Atageldiyev, K. &ldquo;Üniversite Başvuru Süreçleri Semineri&rdquo; &mdash; 86. İhtisaslaşmış Lise, Aşkabat, Türkmenistan. <em>(3 Ekim 2024)</em>',
  ],
  skills: {
    engineeringLabel: 'Programlama ve Çatılar',
    engineering: 'C++, TypeScript, JavaScript, React, Python, Go, SQL, HTML/CSS, Tailwind CSS, Electron, FastAPI',
    designLabel: 'Tasarım',
    design: 'Figma, Adobe Illustrator, Adobe Photoshop',
    languagesLabel: 'Diller',
    languages: 'Türkmence (Ana Dil), Türkçe (Akıcı), İngilizce (Orta), Rusça (Orta)',
  },
};

const browser = findBrowser();
const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'dm-cv-pdf-'));

try {
  for (const [lang, data, filename] of [
    ['en', EN_DATA, 'Dovlet-Mommadov-CV-EN.pdf'],
    ['tr', TR_DATA, 'Dovlet-Mommadov-CV-TR.pdf'],
  ]) {
    const htmlPath = path.join(tmpDir, `cv-${lang}.html`);
    const pdfPath = path.join(PUBLIC_DIR, filename);
    fs.writeFileSync(htmlPath, renderDoc(lang, data), 'utf8');
    execFileSync(
      browser,
      [
        '--headless=new',
        '--disable-gpu',
        '--no-pdf-header-footer',
        `--print-to-pdf=${pdfPath}`,
        pathToFileURL(htmlPath).href,
      ],
      { stdio: 'pipe' }
    );
    const size = fs.statSync(pdfPath).size;
    console.log(`Generated ${filename} (${size} bytes)`);
  }
} finally {
  fs.rmSync(tmpDir, { recursive: true, force: true });
}
