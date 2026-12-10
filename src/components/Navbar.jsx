import { ChevronRight, FileText, Mail, Menu } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { ThemeToggle } from './ThemeToggle';

const ROUTE_TITLES = {
  '/': 'Overview',
  '/about': 'About',
  '/projects': 'Projects',
  '/skills': 'Skills',
  '/education': 'Education',
  '/certifications': 'Certifications',
  '/learning': 'Learning',
  '/resume': 'Resume',
  '/contact': 'Contact',
};

export function Navbar({ onOpenMobileMenu, isDark, onToggleTheme }) {
  const location = useLocation();
  const pageTitle = ROUTE_TITLES[location.pathname] ?? 'Not Found';

  return (
    <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center justify-between gap-4 border-b border-slate-200/90 bg-white/90 px-4 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/90 sm:px-6">
      {/* Left: Mobile Trigger & Breadcrumb Title */}
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 lg:hidden"
        >
          <Menu className="h-4 w-4" />
        </button>

        <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-1.5 text-sm">
          <Link
            to="/"
            className="hidden text-slate-500 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 sm:inline"
          >
            Dashboard
          </Link>
          <ChevronRight className="hidden h-3.5 w-3.5 text-slate-400 sm:inline" />
          <span className="truncate font-semibold text-slate-900 dark:text-slate-50">
            {pageTitle}
          </span>
        </nav>
      </div>

      {/* Right: Quick Navigation & Theme Toggle */}
      <div className="flex items-center gap-2 sm:gap-2.5">
        <Link
          to="/resume"
          className="hidden items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 sm:inline-flex"
        >
          <FileText className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" />
          Resume
        </Link>

        <Link
          to="/contact"
          className="hidden items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-medium text-white shadow-xs transition-colors hover:bg-blue-700 sm:inline-flex"
        >
          <Mail className="h-3.5 w-3.5" />
          Contact
        </Link>

        <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
      </div>
    </header>
  );
}
