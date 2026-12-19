import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE, UI_COPY } from '../data/content';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';

export function Header() {
  const { lang, setLang } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const t = UI_COPY[lang];

  const handleSectionLink = (sectionId: string) => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="header-backdrop no-print sticky top-0 z-40">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        {/* Pure typographic wordmark */}
        <Link
          to="/"
          className="font-display whitespace-nowrap text-lg font-semibold tracking-tight sm:text-xl"
          style={{ color: 'var(--ink)' }}
          onClick={() => setMobileOpen(false)}
        >
          {PROFILE.name}
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          <button
            type="button"
            onClick={() => handleSectionLink('engineering')}
            className="nav-link-underline cursor-pointer text-sm font-medium transition-colors hover:opacity-100"
            style={{ color: 'var(--ink-muted)' }}
          >
            {t.nav.engineering}
          </button>
          <button
            type="button"
            onClick={() => handleSectionLink('research')}
            className="nav-link-underline cursor-pointer text-sm font-medium transition-colors hover:opacity-100"
            style={{ color: 'var(--ink-muted)' }}
          >
            {t.nav.research}
          </button>
          <button
            type="button"
            onClick={() => handleSectionLink('background')}
            className="nav-link-underline cursor-pointer text-sm font-medium transition-colors hover:opacity-100"
            style={{ color: 'var(--ink-muted)' }}
          >
            {t.nav.background}
          </button>
          <Link
            to="/resume"
            data-active={location.pathname === '/resume'}
            className="nav-link-underline text-sm font-medium transition-colors"
            style={{ color: location.pathname === '/resume' ? 'var(--ink)' : 'var(--ink-muted)' }}
          >
            {t.nav.resume}
          </Link>
        </nav>

        {/* Utility controls */}
        <div className="flex items-center gap-2">
          <div
            className="inline-flex items-center rounded-full border p-0.5 text-xs font-semibold"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
            role="group"
            aria-label="Language"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className="cursor-pointer rounded-full px-2.5 py-1 transition-colors"
              style={{
                backgroundColor: lang === 'en' ? 'var(--ink)' : 'transparent',
                color: lang === 'en' ? 'var(--bg)' : 'var(--ink-muted)',
              }}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('tr')}
              aria-pressed={lang === 'tr'}
              className="cursor-pointer rounded-full px-2.5 py-1 transition-colors"
              style={{
                backgroundColor: lang === 'tr' ? 'var(--ink)' : 'transparent',
                color: lang === 'tr' ? 'var(--bg)' : 'var(--ink-muted)',
              }}
            >
              TR
            </button>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border transition-colors"
            style={{
              borderColor: 'var(--border)',
              backgroundColor: 'var(--surface)',
              color: 'var(--ink)',
            }}
            aria-label={theme === 'light' ? t.theme.toDark : t.theme.toLight}
            title={theme === 'light' ? t.theme.toDark : t.theme.toLight}
          >
            <span className="theme-icon-moon">
              <Moon className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="theme-icon-sun">
              <Sun className="h-4 w-4" aria-hidden="true" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border md:hidden"
            style={{
              borderColor: 'var(--border)',
              backgroundColor: 'var(--surface)',
              color: 'var(--ink)',
            }}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile"
          className="border-t px-5 py-4 md:hidden"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg)' }}
        >
          <div className="flex flex-col gap-3">
            <button
              type="button"
              onClick={() => handleSectionLink('engineering')}
              className="py-1 text-left text-base font-medium"
              style={{ color: 'var(--ink)' }}
            >
              {t.nav.engineering}
            </button>
            <button
              type="button"
              onClick={() => handleSectionLink('research')}
              className="py-1 text-left text-base font-medium"
              style={{ color: 'var(--ink)' }}
            >
              {t.nav.research}
            </button>
            <button
              type="button"
              onClick={() => handleSectionLink('background')}
              className="py-1 text-left text-base font-medium"
              style={{ color: 'var(--ink)' }}
            >
              {t.nav.background}
            </button>
            <Link
              to="/resume"
              onClick={() => setMobileOpen(false)}
              className="py-1 text-base font-medium"
              style={{ color: 'var(--ink)' }}
            >
              {t.nav.resume}
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
