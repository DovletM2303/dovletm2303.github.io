import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { CASE_STUDIES, UI_COPY } from '../data/content';
import { useLanguage } from '../context/LanguageContext';
import { ProjectFrame } from './ProjectFrames';

const DECK_LABELS: Record<string, { en: string; tr: string }> = {
  'dm-image-editor': { en: 'Image Editor', tr: 'Image Editor' },
  'dm-pdf-editor': { en: 'PDF Editor', tr: 'PDF Editor' },
  'tubitak-uav-thermal-soaring': { en: 'UAV Soaring', tr: 'İHA Süzülme' },
  'true-echo': { en: 'True Echo', tr: 'True Echo' },
};

export function HeroShowcaseDeck() {
  const { lang } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const t = UI_COPY[lang];

  const count = CASE_STUDIES.length;
  const active = CASE_STUDIES[activeIndex];
  const href = active.kind === 'project' ? `/projects/${active.slug}` : `/research/${active.slug}`;

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + count) % count);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % count);

  return (
    <div className="relative mx-auto w-full max-w-[520px] pt-3 lg:ml-auto lg:mr-0">
      {/* Stacked physical depth back-cards */}
      <div
        aria-hidden="true"
        className="absolute inset-x-6 -top-1 bottom-14 rounded-2xl border shadow-sm transition-transform duration-300"
        style={{
          backgroundColor: 'var(--bg-subtle)',
          borderColor: 'var(--border-strong)',
          transform: 'rotate(-2.8deg) translateY(-7px)',
          opacity: 0.9,
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-3 top-1 bottom-12 rounded-2xl border shadow-sm transition-transform duration-300"
        style={{
          backgroundColor: 'var(--surface)',
          borderColor: 'var(--border-strong)',
          transform: 'rotate(1.8deg) translateY(-2px)',
          opacity: 0.94,
        }}
      />

      {/* Active foreground card */}
      <div className="surface-card relative rounded-2xl p-4 sm:p-5">
        <div className="overflow-hidden rounded-xl">
          <ProjectFrame slug={active.slug} compact />
        </div>

        <div className="mt-4 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="text-xs font-medium" style={{ color: 'var(--accent)' }}>
              {active.category[lang]}
            </div>
            <h2
              className="mt-0.5 truncate text-lg font-medium sm:text-xl"
              style={{ color: 'var(--ink)' }}
            >
              {active.title[lang]}
            </h2>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={goPrev}
              aria-label={t.caseStudy.previous}
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border transition-colors hover:bg-[var(--bg-subtle)]"
              style={{ borderColor: 'var(--border-strong)', color: 'var(--ink)' }}
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label={t.caseStudy.next}
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border transition-colors hover:bg-[var(--bg-subtle)]"
              style={{ borderColor: 'var(--border-strong)', color: 'var(--ink)' }}
            >
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          className="mt-4 flex items-center justify-between gap-3 border-t pt-3.5"
          style={{ borderColor: 'var(--border)' }}
        >
          <span className="truncate text-xs" style={{ color: 'var(--ink-subtle)' }}>
            {active.timeline[lang]}
          </span>
          <Link
            to={href}
            className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold transition-colors hover:underline"
            style={{ color: 'var(--accent)' }}
          >
            <span>{t.sections.viewCaseStudy}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Selector buttons */}
      <div
        className="relative mt-4 grid grid-cols-2 gap-1.5 sm:grid-cols-4"
        role="tablist"
        aria-label={lang === 'tr' ? 'Öne çıkan projeler' : 'Featured work switcher'}
      >
        {CASE_STUDIES.map((study, index) => {
          const isSelected = index === activeIndex;
          return (
            <button
              key={study.slug}
              role="tab"
              type="button"
              aria-selected={isSelected}
              onClick={() => setActiveIndex(index)}
              className="cursor-pointer truncate rounded-lg border px-2.5 py-2 text-xs font-medium transition-colors"
              style={{
                backgroundColor: isSelected ? 'var(--ink)' : 'var(--surface)',
                borderColor: isSelected ? 'var(--ink)' : 'var(--border-strong)',
                color: isSelected ? 'var(--bg)' : 'var(--ink-muted)',
              }}
            >
              {DECK_LABELS[study.slug]?.[lang] ?? study.title[lang]}
            </button>
          );
        })}
      </div>
    </div>
  );
}
