import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check, Copy, Download, FileText } from 'lucide-react';
import {
  EDUCATION,
  ENGINEERING_PROJECTS,
  HONORS,
  LEADERSHIP,
  PRESENTATIONS,
  PROFILE,
  RESEARCH_PROJECTS,
  SKILLS,
  UI_COPY,
} from '../data/content';
import { useLanguage } from '../context/LanguageContext';
import { HeroContourBackdrop, ResearchContourBackdrop } from '../components/BackgroundMotifs';
import { HeroShowcaseDeck } from '../components/HeroShowcaseDeck';
import { ProjectFrame } from '../components/ProjectFrames';
import { TactileCard } from '../components/TactileCard';

export function HomePage() {
  const { lang } = useLanguage();
  const [copied, setCopied] = useState(false);
  const t = UI_COPY[lang];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = PROFILE.email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  const highlights = [
    {
      value: lang === 'tr' ? "Selçuk '30" : "Selçuk '30",
      label: lang === 'tr' ? 'Bilgisayar Mühendisliği, Konya' : 'Computer Engineering, Konya',
    },
    {
      value: lang === 'tr' ? 'ISIJ Bronz' : 'ISIJ Bronze',
      label: lang === 'tr' ? 'Uluslararası Gençler Bilişim, 2023' : 'International Informatics, 2023',
    },
    {
      value: 'Gazi AI Tech',
      label: lang === 'tr' ? 'İdeaton Finalisti, 2026' : 'Ideathon Finalist, 2026',
    },
    {
      value: 'IOI / IZHO',
      label: lang === 'tr' ? 'Olimpiyat eğitimi ve liderlik' : '4 yrs CP tutoring & branch lead',
    },
  ];

  return (
    <main>
      {/* Asymmetric Split Hero with Drafting Grid, Warm Studio Light & Contour Art */}
      <section className="studio-spotlight relative overflow-hidden border-b" style={{ borderColor: 'var(--border)' }}>
        <div className="bg-drafting-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <HeroContourBackdrop />

        <div className="relative mx-auto max-w-6xl px-5 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-18 lg:pt-20">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left narrative */}
            <div className="fade-rise lg:col-span-7">
              <h1
                className="text-4xl font-medium leading-[1.06] tracking-tight sm:text-5xl lg:text-[3.45rem]"
                style={{ color: 'var(--ink)' }}
              >
                {PROFILE.roleHeadline[lang]}
              </h1>
              <p
                className="mt-6 max-w-xl text-base leading-relaxed sm:text-lg"
                style={{ color: 'var(--ink-muted)' }}
              >
                {PROFILE.heroBio[lang]}
              </p>
              <p className="mt-3 text-sm" style={{ color: 'var(--ink-subtle)' }}>
                {PROFILE.location[lang]} — {PROFILE.availabilityNote[lang]}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href="#engineering" className="btn-primary">
                  <span>{t.hero.viewWork}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <button type="button" onClick={handleCopyEmail} className="btn-secondary">
                  {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
                  <span>{copied ? t.hero.copied : t.hero.copyEmail}</span>
                </button>
                <Link to="/resume" className="btn-secondary">
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>{t.hero.resume}</span>
                </Link>
              </div>
              <span className="sr-only" aria-live="polite">
                {copied ? t.hero.copied : ''}
              </span>
            </div>

            {/* Right interactive visual deck */}
            <div className="lg:col-span-5">
              <HeroShowcaseDeck />
            </div>
          </div>
        </div>
      </section>

      {/* Selected Engineering — Alternating Full-Width Horizontal Interactive Showcases */}
      <section
        id="engineering"
        className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-8 sm:py-24"
      >
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-medium sm:text-4xl" style={{ color: 'var(--ink)' }}>
              {t.sections.engineeringTitle}
            </h2>
            <p className="mt-3 text-base leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
              {t.sections.engineeringDesc}
            </p>
          </div>
          <p className="text-xs font-medium" style={{ color: 'var(--ink-subtle)' }}>
            {lang === 'tr'
              ? 'Önizlemelerdeki sürgüyü ve sayfa düğmelerini deneyebilirsiniz'
              : 'Interactive previews — drag the slider or switch pages'}
          </p>
        </div>

        <div className="space-y-8">
          {ENGINEERING_PROJECTS.map((project, index) => {
            const mediaFirst = index % 2 === 1;
            return (
              <article
                key={project.slug}
                className="surface-card rounded-2xl p-5 sm:p-7"
              >
                <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-9">
                  {/* Text column */}
                  <div
                    className={`flex flex-col lg:col-span-5 ${
                      mediaFirst ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div
                      className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium"
                      style={{ color: 'var(--ink-subtle)' }}
                    >
                      <span style={{ color: 'var(--accent)' }}>{project.category[lang]}</span>
                      <span>{project.status[lang]}</span>
                    </div>

                    <h3 className="mt-3 text-3xl font-medium leading-tight" style={{ color: 'var(--ink)' }}>
                      <Link to={`/projects/${project.slug}`} className="hover:underline">
                        {project.title[lang]}
                      </Link>
                    </h3>

                    <p
                      className="mt-3.5 text-sm leading-relaxed sm:text-[15.5px]"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      {project.summary[lang]}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 7).map((item) => (
                        <span key={item} className="tech-chip">
                          {item}
                        </span>
                      ))}
                    </div>

                    <div
                      className="mt-7 flex flex-wrap items-center gap-4 border-t pt-5"
                      style={{ borderColor: 'var(--border)' }}
                    >
                      <Link to={`/projects/${project.slug}`} className="btn-primary">
                        <span>{t.sections.viewCaseStudy}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>

                      {project.links.map((link) => {
                        const isDownload = link.url.includes('/releases/latest/download/');
                        return (
                          <a
                            key={link.url}
                            href={link.url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-sm font-medium transition-colors hover:underline"
                            style={{ color: isDownload ? 'var(--accent)' : 'var(--ink)' }}
                          >
                            {isDownload ? (
                              <Download className="h-3.5 w-3.5" aria-hidden="true" />
                            ) : null}
                            <span>
                              {isDownload
                                ? lang === 'tr'
                                  ? 'v1.0.2 İndir'
                                  : 'Download v1.0.2'
                                : t.sections.sourceCode}
                            </span>
                            {!isDownload && (
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            )}
                          </a>
                        );
                      })}
                    </div>
                  </div>

                  {/* Interactive visual frame column */}
                  <div className={`lg:col-span-7 ${mediaFirst ? 'lg:order-1' : 'lg:order-2'}`}>
                    <ProjectFrame slug={project.slug} interactive />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Research & R&D — Full-Bleed Contrasting Editorial Band */}
      <section
        id="research"
        className="research-band relative scroll-mt-24 overflow-hidden py-20 sm:py-24"
      >
        <ResearchContourBackdrop />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mb-12 max-w-2xl">
            <h2 className="text-3xl font-medium sm:text-4xl" style={{ color: 'var(--ink)' }}>
              {t.sections.researchTitle}
            </h2>
            <p className="mt-3 text-base leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
              {t.sections.researchDesc}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {RESEARCH_PROJECTS.map((item) => (
              <TactileCard key={item.slug}>
                <article className="surface-card flex h-full flex-col rounded-2xl p-5 sm:p-6">
                  <Link to={`/research/${item.slug}`} className="block overflow-hidden rounded-xl">
                    <ProjectFrame slug={item.slug} compact />
                  </Link>

                  <div className="mt-6 flex flex-1 flex-col">
                    <div
                      className="flex flex-wrap items-baseline justify-between gap-2 text-xs font-medium"
                      style={{ color: 'var(--ink-subtle)' }}
                    >
                      <span style={{ color: 'var(--accent)' }}>{item.category[lang]}</span>
                      <span>{item.timeline[lang]}</span>
                    </div>

                    <h3 className="mt-2 text-2xl font-medium leading-snug" style={{ color: 'var(--ink)' }}>
                      <Link to={`/research/${item.slug}`} className="hover:underline">
                        {item.title[lang]}
                      </Link>
                    </h3>

                    <p
                      className="mt-2.5 text-sm leading-relaxed sm:text-[15px]"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      {item.summary[lang]}
                    </p>

                    {item.collaborators && item.collaborators.length > 0 && (
                      <p className="mt-2.5 text-xs font-medium" style={{ color: 'var(--ink-subtle)' }}>
                        {t.sections.formatCollaborators(item.collaborators)}
                      </p>
                    )}

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {item.stack.slice(0, 5).map((tech) => (
                        <span key={tech} className="tech-chip">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div
                      className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t pt-4"
                      style={{ borderColor: 'var(--border)', marginTop: '1.5rem' }}
                    >
                      <Link
                        to={`/research/${item.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold transition-colors hover:underline"
                        style={{ color: 'var(--accent)' }}
                      >
                        <span>{t.sections.viewCaseStudy}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>

                      {item.links[0] && (
                        <a
                          href={item.links[0].url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-sm font-medium transition-colors hover:underline"
                          style={{ color: 'var(--ink)' }}
                        >
                          <span>{t.sections.liveSimulation}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </TactileCard>
            ))}
          </div>
        </div>
      </section>

      {/* Education, Honors & Competitive Programming — Editorial Bento */}
      <section
        id="background"
        className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-8 sm:py-24"
      >
        <div className="mb-10 max-w-2xl">
          <h2 className="text-3xl font-medium sm:text-4xl" style={{ color: 'var(--ink)' }}>
            {t.sections.backgroundTitle}
          </h2>
          <p className="mt-3 text-base leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
            {t.sections.backgroundDesc}
          </p>
        </div>

        {/* Typographic milestone strip */}
        <div className="mb-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {highlights.map((item) => (
            <div
              key={item.value}
              className="surface-card rounded-2xl border-t-2 p-5"
              style={{ borderTopColor: 'var(--accent)' }}
            >
              <div className="font-display text-xl font-medium sm:text-2xl" style={{ color: 'var(--ink)' }}>
                {item.value}
              </div>
              <div className="mt-1 text-xs leading-snug sm:text-sm" style={{ color: 'var(--ink-muted)' }}>
                {item.label}
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left column: Education & Honors */}
          <div className="space-y-8 lg:col-span-5">
            <div>
              <h3 className="text-xl font-medium" style={{ color: 'var(--ink)' }}>
                {t.sections.education}
              </h3>
              <div className="surface-card mt-4 rounded-2xl p-5 sm:p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="text-base font-semibold" style={{ color: 'var(--ink)' }}>
                    {EDUCATION.school[lang]}
                  </div>
                  <div className="text-xs font-medium" style={{ color: 'var(--ink-subtle)' }}>
                    {EDUCATION.location[lang]}
                  </div>
                </div>
                <div className="mt-1 text-sm font-medium" style={{ color: 'var(--accent)' }}>
                  {EDUCATION.degree[lang]}
                </div>
                <div className="mt-1 text-xs" style={{ color: 'var(--ink-subtle)' }}>
                  {EDUCATION.expected[lang]}
                </div>
                <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                  {EDUCATION.coursework[lang]}
                </p>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                  {EDUCATION.note[lang]}
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-medium" style={{ color: 'var(--ink)' }}>
                {t.sections.honors}
              </h3>
              <ul className="surface-card mt-4 divide-y rounded-2xl" style={{ borderColor: 'var(--border)' }}>
                {HONORS.map((honor) => (
                  <li key={honor.title.en} className="p-4 sm:px-5" style={{ borderColor: 'var(--border)' }}>
                    <div className="text-sm font-semibold leading-snug" style={{ color: 'var(--ink)' }}>
                      {honor.title[lang]}
                    </div>
                    <div
                      className="mt-1 flex flex-wrap items-center justify-between gap-2 text-xs"
                      style={{ color: 'var(--ink-subtle)' }}
                    >
                      <span>
                        {honor.org[lang]} · {honor.location[lang]}
                      </span>
                      <span>{honor.date[lang]}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right column: Leadership, CP & Presentations */}
          <div className="space-y-8 lg:col-span-7">
            <div>
              <h3 className="text-xl font-medium" style={{ color: 'var(--ink)' }}>
                {t.sections.leadership}
              </h3>
              <div className="mt-4 space-y-4">
                {LEADERSHIP.map((entry) => (
                  <div key={entry.role.en} className="surface-card rounded-2xl p-5 sm:p-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="text-base font-semibold" style={{ color: 'var(--ink)' }}>
                        {entry.role[lang]}
                      </div>
                      <div className="text-xs font-medium" style={{ color: 'var(--ink-subtle)' }}>
                        {entry.date[lang]}
                      </div>
                    </div>
                    <div className="mt-1 text-sm font-medium" style={{ color: 'var(--accent)' }}>
                      {entry.org[lang]} · {entry.location[lang]}
                    </div>
                    <ul
                      className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      {entry.bullets.map((bullet) => (
                        <li key={bullet.en}>{bullet[lang]}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xl font-medium" style={{ color: 'var(--ink)' }}>
                {t.sections.seminar}
              </h3>
              <ul className="surface-card mt-4 divide-y rounded-2xl" style={{ borderColor: 'var(--border)' }}>
                {PRESENTATIONS.map((pres) => (
                  <li key={pres.citation.en} className="p-4 sm:px-5" style={{ borderColor: 'var(--border)' }}>
                    <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                      {pres.citation[lang]}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Skills & Spoken Languages */}
        <div
          className="mt-12 grid grid-cols-1 gap-8 border-t pt-12 md:grid-cols-12"
          style={{ borderColor: 'var(--border)' }}
        >
          <div className="md:col-span-8">
            <h3 className="text-xl font-medium" style={{ color: 'var(--ink)' }}>
              {t.sections.skills}
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {SKILLS.engineering.map((skill) => (
                <span key={skill} className="tech-chip px-3 py-1.5 text-sm">
                  {skill}
                </span>
              ))}
              {SKILLS.design.map((tool) => (
                <span key={tool} className="tech-chip px-3 py-1.5 text-sm">
                  {tool}
                </span>
              ))}
            </div>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xl font-medium" style={{ color: 'var(--ink)' }}>
              {t.sections.languages}
            </h3>
            <dl className="mt-4 space-y-2.5 text-sm">
              {SKILLS.languages.map((item) => (
                <div
                  key={item.name.en}
                  className="flex items-center justify-between border-b pb-2"
                  style={{ borderColor: 'var(--border)' }}
                >
                  <dt className="font-medium" style={{ color: 'var(--ink)' }}>
                    {item.name[lang]}
                  </dt>
                  <dd style={{ color: 'var(--ink-muted)' }}>{item.level[lang]}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </main>
  );
}
