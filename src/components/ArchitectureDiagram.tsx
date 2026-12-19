import { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import type { ArchitectureLayer } from '../data/content';
import { useLanguage } from '../context/LanguageContext';

interface ArchitectureDiagramProps {
  toggleLabel: string;
  hint: string;
  title: string;
  summary: string;
  layers: ArchitectureLayer[];
}

export function ArchitectureDiagram({
  toggleLabel,
  hint,
  title,
  summary,
  layers,
}: ArchitectureDiagramProps) {
  const { lang } = useLanguage();
  const [selectedId, setSelectedId] = useState<string>(layers[0]?.id ?? '');

  const selectedLayer = layers.find((layer) => layer.id === selectedId) ?? layers[0];

  return (
    <details className="arch-details" open>
      <summary>
        <ChevronDown className="arch-chevron h-4 w-4" aria-hidden="true" />
        <span>{toggleLabel}</span>
      </summary>

      <div className="border-t px-5 pb-6 pt-5 sm:px-6" style={{ borderColor: 'var(--border)' }}>
        <div className="mb-5">
          <h3 className="text-xl font-medium" style={{ color: 'var(--ink)' }}>
            {title}
          </h3>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
            {summary}
          </p>
          <p className="mt-2 text-xs" style={{ color: 'var(--ink-subtle)' }}>
            {hint}
          </p>
        </div>

        {/* Interactive pipeline flow */}
        <div className="flex flex-col gap-2.5 lg:flex-row lg:items-stretch">
          {layers.map((layer, index) => {
            const isSelected = layer.id === selectedLayer?.id;
            return (
              <div key={layer.id} className="flex flex-1 flex-col gap-2.5 lg:flex-row lg:items-center">
                <button
                  type="button"
                  onClick={() => setSelectedId(layer.id)}
                  aria-pressed={isSelected}
                  className="arch-node h-full flex-1"
                >
                  <div className="font-mono-tech text-[11px] font-medium" style={{ color: isSelected ? 'var(--accent)' : 'var(--ink-subtle)' }}>
                    {index + 1} / {layers.length}
                  </div>
                  <div className="mt-1 text-sm font-semibold leading-snug" style={{ color: 'var(--ink)' }}>
                    {layer.title[lang]}
                  </div>
                  <div className="mt-1 text-xs leading-snug" style={{ color: 'var(--ink-muted)' }}>
                    {layer.subtitle[lang]}
                  </div>
                </button>
                {index < layers.length - 1 && (
                  <ArrowRight
                    className="mx-auto hidden h-4 w-4 shrink-0 lg:block"
                    style={{ color: 'var(--ink-subtle)' }}
                    aria-hidden="true"
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* Active layer detail panel */}
        {selectedLayer && (
          <div
            className="mt-5 rounded-xl border p-4 sm:p-5"
            style={{
              backgroundColor: 'var(--bg)',
              borderColor: 'var(--border)',
            }}
            aria-live="polite"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="max-w-2xl">
                <div className="text-sm font-semibold" style={{ color: 'var(--ink)' }}>
                  {selectedLayer.title[lang]}
                </div>
                <p className="mt-1.5 text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                  {selectedLayer.detail[lang]}
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5 sm:max-w-[260px] sm:justify-end">
                {selectedLayer.tech.map((item) => (
                  <span key={item} className="tech-chip font-mono-tech text-[11px]">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </details>
  );
}
