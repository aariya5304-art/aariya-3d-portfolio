import { FileText } from 'lucide-react';
import { DashboardCard } from '../components/DashboardCard';
import { profile } from '../data/profile';

export function Resume() {
  return (
    <DashboardCard
      title="Resume"
      subtitle="Curriculum vitae and downloadable resume route"
      icon={FileText}
    >
      <p className="text-sm text-slate-600 dark:text-slate-400">
        {profile.resumeUrl
          ? 'Resume link configured in profile data.'
          : 'No resume file or URL linked yet. Configure src/data/profile.js and build the Resume view in Phase 3.'}
      </p>
    </DashboardCard>
  );
}
