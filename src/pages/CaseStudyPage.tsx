import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { CASE_STUDIES, UI_COPY, type CaseStudyKind } from '../data/content';
import { useLanguage } from '../context/LanguageContext';
import { ProjectFrame } from '../components/ProjectFrames';
import { ArchitectureDiagram } from '../components/ArchitectureDiagram';

interface CaseStudyPageProps {
  kind: CaseStudyKind;
}

export function CaseStudyPage({ kind }: CaseStudyPageProps) {
  const { slug } = useParams<{ slug: string }>();
  const { lang } = useLanguage();
  const t = UI_COPY[lang].caseStudy;

  const currentIndex = CASE_STUDIES.findIndex((item) => item.slug === slug && item.kind === kind);
  const study = currentIndex >= 0 ? CASE_STUDIES[currentIndex] : null;

  if (!study) {
    return (
      <main className="mx-auto max-w-4xl px-5 py-24 sm:px-8">
        <h1 className="text-3xl font-medium" style={{ color: 'var(--ink)' }}>
          {t.notFoundTitle}
        </h1>
        <p className="mt-3 text-base" style={{ color: 'var(--ink-muted)' }}>
          {t.notFoundBody}
        </p>
        <Link to="/" className="btn-primary mt-6">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{t.returnHome}</span>
        </Link>
      </main>
    );
  }

  const prevStudy = currentIndex > 0 ? CASE_STUDIES[currentIndex - 1] : null;
  const nextStudy = currentIndex < CASE_STUDIES.length - 1 ? CASE_STUDIES[currentIndex + 1] : null;

  const getPath = (item: { kind: CaseStudyKind; slug: string }) =>
    item.kind === 'project' ? `/projects/${item.slug}` : `/research/${item.slug}`;

  return (
    <main className="fade-rise mx-auto max-w-5xl px-5 pb-12 pt-10 sm:px-8 sm:pt-14">
      {/* Back navigation */}
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-sm font-medium transition-colors hover:underline"
        style={{ color: 'var(--ink-muted)' }}
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>{kind === 'project' ? t.backEngineering : t.backResearch}</span>
      </Link>

      {/* Header */}
      <header className="mt-7">
        <h1
          className="text-3xl font-medium leading-tight sm:text-5xl"
          style={{ color: 'var(--ink)' }}
        >
          {study.title[lang]}
        </h1>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
          {study.subtitle[lang]}
        </p>

        {study.links.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-3">
            {study.links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                <span>{link.label[lang]}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            ))}
          </div>
        )}

        {/* Metadata bar */}
        <dl
          className={`mt-8 grid grid-cols-2 gap-5 border-y py-5 ${
            study.collaborators && study.collaborators.length > 0 ? 'sm:grid-cols-5' : 'sm:grid-cols-4'
          }`}
          style={{ borderColor: 'var(--border)' }}
        >
          <div>
            <dt className="text-xs font-medium" style={{ color: 'var(--ink-subtle)' }}>
              {t.role}
            </dt>
            <dd className="mt-1 text-sm font-medium" style={{ color: 'var(--ink)' }}>
              {study.role[lang]}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium" style={{ color: 'var(--ink-subtle)' }}>
              {t.timeline}
            </dt>
            <dd className="mt-1 text-sm font-medium" style={{ color: 'var(--ink)' }}>
              {study.timeline[lang]}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium" style={{ color: 'var(--ink-subtle)' }}>
              {t.location}
            </dt>
            <dd className="mt-1 text-sm font-medium" style={{ color: 'var(--ink)' }}>
              {study.location[lang]}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium" style={{ color: 'var(--ink-subtle)' }}>
              {t.status}
            </dt>
            <dd className="mt-1 text-sm font-medium" style={{ color: 'var(--ink)' }}>
              {study.status[lang]}
            </dd>
          </div>
          {study.collaborators && study.collaborators.length > 0 && (
            <div className="col-span-2 sm:col-span-1">
              <dt className="text-xs font-medium" style={{ color: 'var(--ink-subtle)' }}>
                {t.collaborators}
              </dt>
              <dd className="mt-1 text-sm font-medium" style={{ color: 'var(--ink)' }}>
                {study.collaborators.join(', ')}
              </dd>
            </div>
          )}
        </dl>
      </header>

      {/* Hero visual frame */}
      <div className="mt-10">
        <ProjectFrame slug={study.slug} interactive />
      </div>

      {/* Narrative sections */}
      <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="space-y-10 lg:col-span-8">
          <section>
            <h2 className="text-2xl font-medium" style={{ color: 'var(--ink)' }}>
              {t.overview}
            </h2>
            <p className="mt-3 text-base leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
              {study.overview[lang]}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-medium" style={{ color: 'var(--ink)' }}>
              {t.problem}
            </h2>
            <p className="mt-3 text-base leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
              {study.problem[lang]}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-medium" style={{ color: 'var(--ink)' }}>
              {t.approach}
            </h2>
            <p className="mt-3 text-base leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
              {study.approach[lang]}
            </p>
          </section>
        </div>

        {/* Stack sidebar */}
        <aside className="lg:col-span-4">
          <div className="surface-card rounded-2xl p-5">
            <h2 className="text-lg font-medium" style={{ color: 'var(--ink)' }}>
              {t.category}: {study.category[lang]}
            </h2>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {study.stack.map((item) => (
                <span key={item} className="tech-chip">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {/* Expandable interactive architecture diagram */}
      <section className="mt-14">
        <ArchitectureDiagram
          toggleLabel={t.architectureToggle}
          hint={t.architectureHint}
          title={study.architectureTitle[lang]}
          summary={study.architectureSummary[lang]}
          layers={study.architectureLayers}
        />
      </section>

      {/* Highlights & Decisions */}
      <section className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-medium" style={{ color: 'var(--ink)' }}>
            {t.highlights}
          </h2>
          <ul
            className="mt-4 list-disc space-y-3 pl-5 text-sm leading-relaxed sm:text-[15px]"
            style={{ color: 'var(--ink-muted)' }}
          >
            {study.highlights.map((highlight) => (
              <li key={highlight.en}>{highlight[lang]}</li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-medium" style={{ color: 'var(--ink)' }}>
            {t.decisions}
          </h2>
          <div className="mt-4 space-y-4">
            {study.decisions.map((decision) => (
              <div key={decision.title.en} className="surface-card rounded-xl p-5">
                <h3 className="text-base font-semibold" style={{ color: 'var(--ink)' }}>
                  {decision.title[lang]}
                </h3>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                  {decision.body[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Previous / Next navigation */}
      <nav
        aria-label="Case study pagination"
        className="mt-16 grid grid-cols-1 gap-4 border-t pt-8 sm:grid-cols-2"
        style={{ borderColor: 'var(--border)' }}
      >
        {prevStudy ? (
          <Link to={getPath(prevStudy)} className="surface-card rounded-xl p-5">
            <div className="flex items-center gap-1.5 text-xs font-medium" style={{ color: 'var(--ink-subtle)' }}>
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.previous}</span>
            </div>
            <div className="mt-1.5 font-display text-lg font-medium" style={{ color: 'var(--ink)' }}>
              {prevStudy.title[lang]}
            </div>
          </Link>
        ) : (
          <div />
        )}

        {nextStudy && (
          <Link to={getPath(nextStudy)} className="surface-card rounded-xl p-5 sm:text-right">
            <div className="flex items-center gap-1.5 text-xs font-medium sm:justify-end" style={{ color: 'var(--ink-subtle)' }}>
              <span>{t.next}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </div>
            <div className="mt-1.5 font-display text-lg font-medium" style={{ color: 'var(--ink)' }}>
              {nextStudy.title[lang]}
            </div>
          </Link>
        )}
      </nav>
    </main>
  );
}
