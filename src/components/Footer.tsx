import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, ChevronDown, Copy, FileText, Mail } from 'lucide-react';
import { PROFILE, UI_COPY } from '../data/content';
import { useLanguage } from '../context/LanguageContext';

export function Footer() {
  const { lang } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [mailMenuOpen, setMailMenuOpen] = useState(false);
  const menuContainerRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const t = UI_COPY[lang].footer;

  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.email)}`;
  const outlookUrl = `https://outlook.live.com/mail/0/deeplink/compose?to=${encodeURIComponent(PROFILE.email)}`;
  const mailtoUrl = `mailto:${PROFILE.email}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setMailMenuOpen(false);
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
      setMailMenuOpen(false);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  useEffect(() => {
    if (!mailMenuOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (menuContainerRef.current && !menuContainerRef.current.contains(event.target as Node)) {
        setMailMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMailMenuOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [mailMenuOpen]);

  return (
    <footer
      className="no-print mt-20 border-t"
      style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-subtle)' }}
    >
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <h2 className="text-3xl font-medium sm:text-4xl" style={{ color: 'var(--ink)' }}>
              {t.heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
              {t.body}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button type="button" onClick={handleCopyEmail} className="btn-primary">
                {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
                <span>{copied ? t.copied : PROFILE.email}</span>
              </button>

              <div ref={menuContainerRef} className="relative inline-block">
                <button
                  ref={triggerRef}
                  type="button"
                  onClick={() => setMailMenuOpen((prev) => !prev)}
                  aria-expanded={mailMenuOpen}
                  aria-haspopup="menu"
                  className="btn-secondary"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{t.mailLabel}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform ${mailMenuOpen ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>

                {mailMenuOpen && (
                  <div
                    role="menu"
                    aria-label={t.mailLabel}
                    className="absolute bottom-full left-0 z-30 mb-2 min-w-[230px] rounded-xl border p-1.5 shadow-lg"
                    style={{
                      backgroundColor: 'var(--surface)',
                      borderColor: 'var(--border-strong)',
                    }}
                  >
                    <a
                      role="menuitem"
                      href={gmailUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => setMailMenuOpen(false)}
                      className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-[var(--bg-subtle)]"
                      style={{ color: 'var(--ink)' }}
                    >
                      <span>{t.openGmail}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" style={{ color: 'var(--ink-subtle)' }} aria-hidden="true" />
                    </a>
                    <a
                      role="menuitem"
                      href={outlookUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => setMailMenuOpen(false)}
                      className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-[var(--bg-subtle)]"
                      style={{ color: 'var(--ink)' }}
                    >
                      <span>{t.openOutlook}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" style={{ color: 'var(--ink-subtle)' }} aria-hidden="true" />
                    </a>
                    <a
                      role="menuitem"
                      href={mailtoUrl}
                      onClick={() => setMailMenuOpen(false)}
                      className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-[var(--bg-subtle)]"
                      style={{ color: 'var(--ink)' }}
                    >
                      <span>{t.defaultMailApp}</span>
                      <Mail className="h-3.5 w-3.5" style={{ color: 'var(--ink-subtle)' }} aria-hidden="true" />
                    </a>
                    <div className="my-1 border-t" style={{ borderColor: 'var(--border)' }} />
                    <button
                      role="menuitem"
                      type="button"
                      onClick={handleCopyEmail}
                      className="flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors hover:bg-[var(--bg-subtle)]"
                      style={{ color: 'var(--ink)' }}
                    >
                      <span>{t.copyAddress}</span>
                      <Copy className="h-3.5 w-3.5" style={{ color: 'var(--ink-subtle)' }} aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>

              <Link to="/resume" className="btn-secondary">
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>{UI_COPY[lang].nav.resume}</span>
              </Link>
            </div>
            <span className="sr-only" aria-live="polite">
              {copied ? t.copied : ''}
            </span>
          </div>

          <div className="flex flex-wrap gap-5 text-sm font-medium">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:underline"
              style={{ color: 'var(--ink)' }}
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:underline"
              style={{ color: 'var(--ink)' }}
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div
          className="mt-12 flex flex-col gap-2 border-t pt-6 text-xs sm:flex-row sm:items-center sm:justify-between"
          style={{ borderColor: 'var(--border)', color: 'var(--ink-subtle)' }}
        >
          <span>
            © {new Date().getFullYear()} {t.rights}
          </span>
          <span>{PROFILE.location[lang]}</span>
        </div>
      </div>
    </footer>
  );
}
