import { Eye, Moon, PenSquare, Sun } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { getTranslations } from '../utils/i18n';
import { PRODUCTION_HOUSE_NAME } from '../utils/storage';

export default function Navbar({ lang, onLangChange, theme, onThemeToggle }) {
  const t = getTranslations(lang);

  const linkClass = ({ isActive }) =>
    `inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors sm:px-3 sm:text-sm ${
      isActive
        ? 'bg-brand text-neutral-950 font-semibold shadow-xs'
        : 'text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-white'
    }`;

  const langBtnClass = (code) =>
    `rounded-md px-2 py-1 text-xs font-medium transition-colors ${
      lang === code
        ? 'bg-brand text-neutral-950 font-semibold'
        : 'text-neutral-600 hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-white'
    }`;

  return (
    <header className="no-print sticky top-0 z-30 border-b border-neutral-200 bg-white/95 backdrop-blur-xs dark:border-neutral-800 dark:bg-neutral-900/95">
      <nav
        aria-label={t.navAriaLabel}
        className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2.5 px-4 py-3 sm:px-6"
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <img
            src="/logo.jpg"
            alt={`${PRODUCTION_HOUSE_NAME} logo`}
            className="h-9 w-9 shrink-0 rounded-full object-contain"
          />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-neutral-900 sm:text-base dark:text-neutral-100">
              {t.appName}
            </p>
            <p className="hidden truncate text-xs text-neutral-500 sm:block dark:text-neutral-400">
              {PRODUCTION_HOUSE_NAME}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Language Switcher */}
          <div
            role="group"
            aria-label={t.langSwitcherAriaLabel}
            className="flex items-center gap-0.5 rounded-lg border border-neutral-200 bg-neutral-50 p-0.5 dark:border-neutral-700 dark:bg-neutral-800"
          >
            <button
              type="button"
              onClick={() => onLangChange('en')}
              aria-pressed={lang === 'en'}
              className={langBtnClass('en')}
            >
              {t.langEnglish}
            </button>
            <button
              type="button"
              onClick={() => onLangChange('ml')}
              aria-pressed={lang === 'ml'}
              className={langBtnClass('ml')}
            >
              {t.langMalayalam}
            </button>
          </div>

          {/* Theme Switcher */}
          <button
            type="button"
            onClick={onThemeToggle}
            aria-label={
              theme === 'dark' ? t.themeToggleToLight : t.themeToggleToDark
            }
            title={
              theme === 'dark' ? t.themeToggleToLight : t.themeToggleToDark
            }
            className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-neutral-50 px-2.5 py-1.5 text-xs font-medium text-neutral-700 transition-colors hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-200 dark:hover:bg-neutral-700"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-4 w-4 text-brand" aria-hidden="true" />
                <span className="hidden sm:inline">{t.lightMode}</span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4 text-neutral-600" aria-hidden="true" />
                <span className="hidden sm:inline">{t.darkMode}</span>
              </>
            )}
          </button>

          {/* Creator / Viewer Switcher */}
          <div
            role="group"
            aria-label={t.viewSwitcherAriaLabel}
            className="flex shrink-0 items-center gap-1 rounded-xl border border-neutral-200 bg-neutral-50 p-1 dark:border-neutral-700 dark:bg-neutral-800"
          >
            <NavLink to="/" end className={linkClass}>
              <PenSquare className="h-4 w-4" aria-hidden="true" />
              <span>{t.creatorTab}</span>
            </NavLink>
            <NavLink to="/view" className={linkClass}>
              <Eye className="h-4 w-4" aria-hidden="true" />
              <span>{t.viewerTab}</span>
            </NavLink>
          </div>
        </div>
      </nav>
    </header>
  );
}
