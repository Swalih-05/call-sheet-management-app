import { Clapperboard, Eye, PenSquare } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { PRODUCTION_HOUSE_NAME } from '../utils/storage';

export default function Navbar() {
  const linkClass = ({ isActive }) =>
    `inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
      isActive
        ? 'bg-indigo-600 text-white shadow-xs'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
    }`;

  return (
    <header className="no-print sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-xs">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6"
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-white">
            <Clapperboard className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-slate-900 sm:text-base">
              Call Sheet Manager
            </p>
            <p className="hidden truncate text-xs text-slate-500 sm:block">
              {PRODUCTION_HOUSE_NAME}
            </p>
          </div>
        </div>

        <div
          role="group"
          aria-label="View switcher"
          className="flex shrink-0 items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1"
        >
          <NavLink to="/" end className={linkClass}>
            <PenSquare className="h-4 w-4" aria-hidden="true" />
            <span>Creator</span>
          </NavLink>
          <NavLink to="/view" className={linkClass}>
            <Eye className="h-4 w-4" aria-hidden="true" />
            <span>Viewer</span>
          </NavLink>
        </div>
      </nav>
    </header>
  );
}
