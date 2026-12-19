import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check, Copy, FileText } from 'lucide-react';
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
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <main className="mx-auto max-w-6xl px-5 sm:px-8">
      {/* Hero */}
      <section className="fade-rise pb-16 pt-16 sm:pb-24 sm:pt-24">
        <div className="max-w-4xl">
          <h1
            className="text-4xl font-medium leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl"
            style={{ color: 'var(--ink)' }}
          >
            {PROFILE.roleHeadline[lang]}
          </h1>
          <p
            className="mt-6 max-w-2xl text-lg leading-relaxed sm:text-xl"
            style={{ color: 'var(--ink-muted)' }}
          >
            {PROFILE.heroBio[lang]}
          </p>
          <p className="mt-3 text-sm" style={{ color: 'var(--ink-subtle)' }}>
            {PROFILE.location[lang]} — {PROFILE.availabilityNote[lang]}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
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
      </section>

      {/* Selected Engineering */}
      <section
        id="engineering"
        className="scroll-mt-24 border-t py-16 sm:py-20"
        style={{ borderColor: 'var(--border)' }}
      >
        <div className="mb-10 max-w-2xl">
          <h2 className="text-3xl font-medium sm:text-4xl" style={{ color: 'var(--ink)' }}>
            {t.sections.engineeringTitle}
          </h2>
          <p className="mt-3 text-base leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
            {t.sections.engineeringDesc}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {ENGINEERING_PROJECTS.map((project) => (
            <TactileCard key={project.slug}>
              <article className="surface-card flex h-full flex-col rounded-2xl p-5 sm:p-6">
                <Link to={`/projects/${project.slug}`} className="block overflow-hidden rounded-xl">
                  <ProjectFrame slug={project.slug} compact />
                </Link>

                <div className="mt-6 flex flex-1 flex-col">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-2xl font-medium" style={{ color: 'var(--ink)' }}>
                      <Link to={`/projects/${project.slug}`} className="hover:underline">
                        {project.title[lang]}
                      </Link>
                    </h3>
                    <span className="shrink-0 text-xs font-medium" style={{ color: 'var(--ink-subtle)' }}>
                      {project.category[lang]}
                    </span>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed sm:text-[15px]" style={{ color: 'var(--ink-muted)' }}>
                    {project.summary[lang]}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 6).map((item) => (
                      <span key={item} className="tech-chip">
                        {item}
                      </span>
                    ))}
                  </div>

                  <div
                    className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t pt-4"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    <Link
                      to={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold transition-colors hover:underline"
                      style={{ color: 'var(--accent)' }}
                    >
                      <span>{t.sections.viewCaseStudy}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>

                    {project.links[0] && (
                      <a
                        href={project.links[0].url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-sm font-medium transition-colors hover:underline"
                        style={{ color: 'var(--ink-muted)' }}
                      >
                        <span>{t.sections.sourceCode}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </TactileCard>
          ))}
        </div>
      </section>

      {/* Research & R&D */}
      <section
        id="research"
        className="scroll-mt-24 border-t py-16 sm:py-20"
        style={{ borderColor: 'var(--border)' }}
      >
        <div className="mb-10 max-w-2xl">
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
                  <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs font-medium" style={{ color: 'var(--ink-subtle)' }}>
                    <span>{item.category[lang]}</span>
                    <span>{item.timeline[lang]}</span>
                  </div>

                  <h3 className="mt-2 text-2xl font-medium leading-snug" style={{ color: 'var(--ink)' }}>
                    <Link to={`/research/${item.slug}`} className="hover:underline">
                      {item.title[lang]}
                    </Link>
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed sm:text-[15px]" style={{ color: 'var(--ink-muted)' }}>
                    {item.summary[lang]}
                  </p>

                  {item.collaborators && item.collaborators.length > 0 && (
                    <p className="mt-2 text-xs font-medium" style={{ color: 'var(--ink-subtle)' }}>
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
                    className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t pt-4"
                    style={{ borderColor: 'var(--border)' }}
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
                        style={{ color: 'var(--ink-muted)' }}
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
      </section>

      {/* Education, Honors & Competitive Programming */}
      <section
        id="background"
        className="scroll-mt-24 border-t py-16 sm:py-20"
        style={{ borderColor: 'var(--border)' }}
      >
        <div className="mb-12 max-w-2xl">
          <h2 className="text-3xl font-medium sm:text-4xl" style={{ color: 'var(--ink)' }}>
            {t.sections.backgroundTitle}
          </h2>
          <p className="mt-3 text-base leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
            {t.sections.backgroundDesc}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left column: Education & Honors */}
          <div className="space-y-10 lg:col-span-5">
            <div>
              <h3 className="text-xl font-medium" style={{ color: 'var(--ink)' }}>
                {t.sections.education}
              </h3>
              <div className="surface-card mt-4 rounded-2xl p-5">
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
              <ul className="mt-4 divide-y rounded-2xl border" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}>
                {HONORS.map((honor) => (
                  <li key={honor.title.en} className="p-4 sm:px-5">
                    <div className="text-sm font-semibold leading-snug" style={{ color: 'var(--ink)' }}>
                      {honor.title[lang]}
                    </div>
                    <div className="mt-1 flex flex-wrap items-center justify-between gap-2 text-xs" style={{ color: 'var(--ink-subtle)' }}>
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

          {/* Right column: Leadership, CP & Seminar */}
          <div className="space-y-10 lg:col-span-7">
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
                    <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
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
              <ul
                className="mt-4 divide-y rounded-2xl border"
                style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
              >
                {PRESENTATIONS.map((pres) => (
                  <li key={pres.citation.en} className="p-4 sm:px-5">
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
