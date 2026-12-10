import { FolderKanban } from 'lucide-react';
import { DashboardCard } from '../components/DashboardCard';
import { ProjectCard } from '../components/ProjectCard';
import { projects } from '../data/projects';

export function Projects() {
  return (
    <div className="space-y-6">
      <DashboardCard
        title="Projects"
        subtitle="Portfolio showcase route"
        icon={FolderKanban}
      >
        {projects.length === 0 ? (
          <p className="text-sm text-slate-600 dark:text-slate-400">
            No projects configured yet. Add entries to{' '}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs dark:bg-slate-800">src/data/projects.js</code>{' '}
            during Phase 3.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.id} {...project} />
            ))}
          </div>
        )}
      </DashboardCard>
    </div>
  );
}
