import { Wrench } from 'lucide-react';
import { DashboardCard } from '../components/DashboardCard';
import { skillGroups } from '../data/skills';

export function Skills() {
  return (
    <DashboardCard
      title="Skills"
      subtitle="Technical stack and competencies route"
      icon={Wrench}
    >
      <p className="text-sm text-slate-600 dark:text-slate-400">
        {skillGroups.length === 0
          ? 'No skill categories added yet. Populate src/data/skills.js and build the Skills UI in Phase 3.'
          : `${skillGroups.length} skill categories configured.`}
      </p>
    </DashboardCard>
  );
}
