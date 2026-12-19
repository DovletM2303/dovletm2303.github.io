import { Link } from 'react-router-dom';
import { ArrowLeft, Download } from 'lucide-react';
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

export function ResumePage() {
  const { lang } = useLanguage();
  const t = UI_COPY[lang].resume;
  const pdfFilename = lang === 'tr' ? 'Dovlet-Mommadov-CV-TR.pdf' : 'Dovlet-Mommadov-CV-EN.pdf';
  const pdfHref = `/${pdfFilename}`;

  return (
    <main className="mx-auto max-w-4xl px-5 pb-16 pt-10 sm:px-8">
      <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-4">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium hover:underline"
          style={{ color: 'var(--ink-muted)' }}
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{t.back}</span>
        </Link>

        <a href={pdfHref} download={pdfFilename} className="btn-primary">
          <Download className="h-4 w-4" aria-hidden="true" />
          <span>{t.download}</span>
        </a>
      </div>

      <article className="print-sheet surface-card rounded-2xl p-6 sm:p-10">
        {/* Header */}
        <header className="border-b pb-5" style={{ borderColor: 'var(--border)' }}>
          <h1 className="text-3xl font-semibold sm:text-4xl" style={{ color: 'var(--ink)' }}>
            {PROFILE.name}
          </h1>
          <div
            className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm"
            style={{ color: 'var(--ink-muted)' }}
          >
            <span>{PROFILE.location[lang]}</span>
            <a href={`mailto:${PROFILE.email}`} className="hover:underline">
              {PROFILE.email}
            </a>
            <a href={PROFILE.linkedinUrl} target="_blank" rel="noreferrer" className="hover:underline">
              linkedin.com/in/{PROFILE.linkedinHandle}
            </a>
            <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer" className="hover:underline">
              github.com/{PROFILE.githubHandle}
            </a>
          </div>
          <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
            {t.summaryText}
          </p>
        </header>

        {/* Education */}
        <section className="mt-6">
          <h2
            className="border-b pb-1 text-lg font-semibold"
            style={{ color: 'var(--ink)', borderColor: 'var(--border)' }}
          >
            {t.educationHeading}
          </h2>
          <div className="mt-3">
            <div className="flex flex-wrap justify-between gap-2 text-sm font-semibold" style={{ color: 'var(--ink)' }}>
              <span>{EDUCATION.school[lang]}</span>
              <span>{EDUCATION.location[lang]}</span>
            </div>
            <div className="flex flex-wrap justify-between gap-2 text-sm italic" style={{ color: 'var(--ink-muted)' }}>
              <span>{EDUCATION.degree[lang]}</span>
              <span>{EDUCATION.expected[lang]}</span>
            </div>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm" style={{ color: 'var(--ink-muted)' }}>
              <li>{EDUCATION.coursework[lang]}</li>
              <li>{EDUCATION.note[lang]}</li>
            </ul>
          </div>
        </section>

        {/* Honors */}
        <section className="mt-6">
          <h2
            className="border-b pb-1 text-lg font-semibold"
            style={{ color: 'var(--ink)', borderColor: 'var(--border)' }}
          >
            {t.honorsHeading}
          </h2>
          <ul className="mt-3 space-y-1.5 text-sm">
            {HONORS.map((honor) => (
              <li key={honor.title.en} className="flex flex-wrap justify-between gap-2">
                <span className="font-medium" style={{ color: 'var(--ink)' }}>
                  {honor.title[lang]}
                  {honor.title[lang].includes(honor.org[lang]) ? '' : ` (${honor.org[lang]})`}
                </span>
                <span style={{ color: 'var(--ink-subtle)' }}>
                  {honor.location[lang]} · {honor.date[lang]}
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* Selected Engineering */}
        <section className="mt-6">
          <h2
            className="border-b pb-1 text-lg font-semibold"
            style={{ color: 'var(--ink)', borderColor: 'var(--border)' }}
          >
            {t.engineeringHeading}
          </h2>
          <div className="mt-3 space-y-4">
            {ENGINEERING_PROJECTS.map((project) => (
              <div key={project.slug}>
                <div className="flex flex-wrap justify-between gap-2 text-sm font-semibold" style={{ color: 'var(--ink)' }}>
                  <span>{project.title[lang]}</span>
                  <span style={{ color: 'var(--ink-subtle)' }}>{project.status[lang]}</span>
                </div>
                <div className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                  {project.stack.slice(0, 7).join(' · ')}
                </div>
                <p className="mt-1 text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                  {project.summary[lang]}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Research & R&D */}
        <section className="mt-6">
          <h2
            className="border-b pb-1 text-lg font-semibold"
            style={{ color: 'var(--ink)', borderColor: 'var(--border)' }}
          >
            {t.researchHeading}
          </h2>
          <div className="mt-3 space-y-4">
            {RESEARCH_PROJECTS.map((item) => (
              <div key={item.slug}>
                <div className="flex flex-wrap justify-between gap-2 text-sm font-semibold" style={{ color: 'var(--ink)' }}>
                  <span>{item.title[lang]}</span>
                  <span style={{ color: 'var(--ink-subtle)' }}>{item.timeline[lang]}</span>
                </div>
                <div className="text-xs italic" style={{ color: 'var(--ink-muted)' }}>
                  {item.role[lang]} · {item.location[lang]}
                </div>
                <p className="mt-1 text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                  {item.summary[lang]}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Leadership & Competitive Programming */}
        <section className="mt-6">
          <h2
            className="border-b pb-1 text-lg font-semibold"
            style={{ color: 'var(--ink)', borderColor: 'var(--border)' }}
          >
            {t.experienceHeading} & {t.activitiesHeading}
          </h2>
          <div className="mt-3 space-y-4">
            {LEADERSHIP.map((entry) => (
              <div key={entry.role.en}>
                <div className="flex flex-wrap justify-between gap-2 text-sm font-semibold" style={{ color: 'var(--ink)' }}>
                  <span>
                    {entry.role[lang]} — {entry.org[lang]}
                  </span>
                  <span style={{ color: 'var(--ink-subtle)' }}>{entry.date[lang]}</span>
                </div>
                <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                  {entry.bullets.map((bullet) => (
                    <li key={bullet.en}>{bullet[lang]}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Presentations */}
        <section className="mt-6">
          <h2
            className="border-b pb-1 text-lg font-semibold"
            style={{ color: 'var(--ink)', borderColor: 'var(--border)' }}
          >
            {t.presentationsHeading}
          </h2>
          <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
            {PRESENTATIONS.map((pres) => (
              <li key={pres.citation.en}>{pres.citation[lang]}</li>
            ))}
          </ul>
        </section>

        {/* Skills & Languages */}
        <section className="mt-6">
          <h2
            className="border-b pb-1 text-lg font-semibold"
            style={{ color: 'var(--ink)', borderColor: 'var(--border)' }}
          >
            {t.skillsHeading}
          </h2>
          <div className="mt-3 space-y-1.5 text-sm" style={{ color: 'var(--ink-muted)' }}>
            <div>
              <strong style={{ color: 'var(--ink)' }}>{t.programmingLabel}:</strong>{' '}
              {SKILLS.engineering.join(', ')}
            </div>
            <div>
              <strong style={{ color: 'var(--ink)' }}>{t.designLabel}:</strong>{' '}
              {SKILLS.design.join(', ')}
            </div>
            <div>
              <strong style={{ color: 'var(--ink)' }}>{t.languagesLabel}:</strong>{' '}
              {SKILLS.languages.map((item) => `${item.name[lang]} (${item.level[lang]})`).join(', ')}
            </div>
          </div>
        </section>
      </article>
    </main>
  );
}
