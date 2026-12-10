import { GraduationCap } from 'lucide-react';
import { DashboardCard } from '../components/DashboardCard';
import { education } from '../data/education';

export function Education() {
  return (
    <DashboardCard
      title="Education"
      subtitle="Academic history route"
      icon={GraduationCap}
    >
      <p className="text-sm text-slate-600 dark:text-slate-400">
        {education.length === 0
          ? 'No education records added yet. Populate src/data/education.js and build the Education UI in Phase 3.'
          : `${education.length} education entries configured.`}
      </p>
    </DashboardCard>
  );
}
