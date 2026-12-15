import { Clapperboard, Eye, Moon, PenSquare, Sun } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { getTranslations } from '../utils/i18n';
import { PRODUCTION_HOUSE_NAME } from '../utils/storage';

export default function Navbar({ lang, onLangChange, theme, onThemeToggle }) {
  const t = getTranslations(lang);

  const linkClass = ({ isActive }) =>
    `inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors sm:px-3 sm:text-sm ${
      isActive
        ? 'bg-indigo-600 text-white shadow-xs'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
    }`;

  const langBtnClass = (code) =>
    `rounded-md px-2 py-1 text-xs font-medium transition-colors ${
      lang === code
        ? 'bg-slate-900 text-white dark:bg-indigo-600'
        : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
    }`;

  return (
    <header className="no-print sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-xs dark:border-slate-800 dark:bg-slate-900/95">
      <nav
        aria-label={t.navAriaLabel}
        className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2.5 px-4 py-3 sm:px-6"
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-white dark:bg-indigo-600">
            <Clapperboard className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-slate-900 sm:text-base dark:text-slate-100">
              {t.appName}
            </p>
            <p className="hidden truncate text-xs text-slate-500 sm:block dark:text-slate-400">
              {PRODUCTION_HOUSE_NAME}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Language Switcher */}
          <div
            role="group"
            aria-label={t.langSwitcherAriaLabel}
            className="flex items-center gap-0.5 rounded-lg border border-slate-200 bg-slate-50 p-0.5 dark:border-slate-700 dark:bg-slate-800"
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
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-4 w-4 text-amber-400" aria-hidden="true" />
                <span className="hidden sm:inline">{t.lightMode}</span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4 text-slate-600" aria-hidden="true" />
                <span className="hidden sm:inline">{t.darkMode}</span>
              </>
            )}
          </button>

          {/* Creator / Viewer Switcher */}
          <div
            role="group"
            aria-label={t.viewSwitcherAriaLabel}
            className="flex shrink-0 items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1 dark:border-slate-700 dark:bg-slate-800"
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
