import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function DashboardCard({
  title,
  subtitle,
  icon: Icon,
  action,
  children,
  className = '',
  contentClassName = '',
}) {
  return (
    <section className={`card-surface transition-colors ${className}`}>
      {(title || subtitle || Icon || action) && (
        <header className="flex items-start justify-between gap-3 border-b border-slate-100 px-6 py-4 dark:border-slate-800/80">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            {Icon && (
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400">
                <Icon className="h-4 w-4" />
              </div>
            )}
            <div className="min-w-0 flex-1">
              {title && (
                <h2 className="truncate text-sm font-semibold tracking-tight text-slate-900 dark:text-slate-50 sm:text-base">
                  {title}
                </h2>
              )}
              {subtitle && (
                <p className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">
                  {subtitle}
                </p>
              )}
            </div>
          </div>
          {action && <div className="shrink-0 pt-0.5">{action}</div>}
        </header>
      )}
      <div className={`p-6 ${contentClassName}`}>{children}</div>
    </section>
  );
}

export function StatCard({ label, value, helperText, icon: Icon, to, linkLabel = 'View' }) {
  return (
    <div className="card-surface flex flex-col justify-between p-5 transition-all duration-150 hover:border-slate-300 hover:shadow-sm dark:hover:border-slate-600">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{label}</p>
          <p className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 tabular-nums dark:text-slate-50">
            {value}
          </p>
        </div>
        {Icon && (
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400">
            <Icon className="h-4 w-4" />
          </div>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs dark:border-slate-800/80">
        <span className="truncate text-slate-500 dark:text-slate-400">{helperText}</span>
        {to && (
          <Link
            to={to}
            className="inline-flex shrink-0 items-center gap-0.5 font-medium text-blue-600 transition-colors hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
          >
            {linkLabel}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        )}
      </div>
    </div>
  );
}
