import { CheckCircle2, ExternalLink, FolderGit2, GitBranch } from 'lucide-react';

export function ProjectCard({
  title,
  description,
  highlights = [],
  techStack = [],
  repoUrl,
  liveUrl,
  status,
  showFullDescription = false,
}) {
  return (
    <article className="group flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/50 p-5 transition-all duration-150 hover:border-blue-200 hover:bg-white hover:shadow-sm dark:border-slate-700/80 dark:bg-slate-800/40 dark:hover:border-blue-500/40 dark:hover:bg-slate-800/70">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 flex-1 items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400">
              <FolderGit2 className="h-4 w-4" />
            </div>
            <h3 className="text-sm font-semibold leading-snug text-slate-900 dark:text-slate-50 sm:text-base">
              {title}
            </h3>
          </div>

          {status && (
            <span className="shrink-0 rounded-md border border-blue-200/80 bg-blue-50 px-2.5 py-0.5 text-[11px] font-medium text-blue-700 dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-300">
              {status}
            </span>
          )}
        </div>

        {description && (
          <p
            className={`mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400 ${
              showFullDescription ? '' : 'line-clamp-3'
            }`}
          >
            {description}
          </p>
        )}

        {highlights.length > 0 && (
          <div className="mt-4">
            <p className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              Planned Features
            </p>
            <ul className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-3">
              {highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-blue-600 dark:text-blue-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {techStack.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {techStack.map((tech) => (
              <li
                key={tech}
                className="rounded-md border border-slate-200 bg-white px-2.5 py-0.5 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-300"
              >
                {tech}
              </li>
            ))}
          </ul>
        )}
      </div>

      {(repoUrl || liveUrl) && (
        <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-slate-200/80 pt-3.5 text-xs font-medium dark:border-slate-700/70">
          {repoUrl && (
            <a
              href={repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-700 transition-colors hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400"
            >
              <GitBranch className="h-3.5 w-3.5" />
              View Repository
              <ExternalLink className="h-3 w-3 opacity-70" />
            </a>
          )}
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-blue-600 transition-colors hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
            >
              Live Preview
              <ExternalLink className="h-3 w-3" />
            </a>
          )}
        </div>
      )}
    </article>
  );
}
