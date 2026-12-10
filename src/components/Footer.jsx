import { Link } from 'react-router-dom';
import { profile } from '../data/profile';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const ownerLabel = profile.fullName || 'Personal Portfolio Dashboard';

  return (
    <footer className="border-t border-slate-200/90 bg-white px-4 py-4 text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 sm:px-6">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 sm:flex-row">
        <p>
          &copy; {CURRENT_YEAR} {ownerLabel}
        </p>
        <div className="flex items-center gap-4">
          <Link to="/projects" className="transition-colors hover:text-slate-900 dark:hover:text-slate-200">
            Projects
          </Link>
          <Link to="/resume" className="transition-colors hover:text-slate-900 dark:hover:text-slate-200">
            Resume
          </Link>
          <Link to="/contact" className="transition-colors hover:text-slate-900 dark:hover:text-slate-200">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
