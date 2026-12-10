import { BookOpen } from 'lucide-react';
import { DashboardCard } from '../components/DashboardCard';

export function Learning() {
  return (
    <DashboardCard
      title="Learning"
      subtitle="Current learning roadmap and study log route"
      icon={BookOpen}
    >
      <p className="text-sm text-slate-600 dark:text-slate-400">
        Learning tracker route configured. Full progress layout and milestones will be built in Phase 3.
      </p>
    </DashboardCard>
  );
}
