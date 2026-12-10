import { User } from 'lucide-react';
import { DashboardCard } from '../components/DashboardCard';
import { profile } from '../data/profile';

export function About() {
  return (
    <DashboardCard
      title="About"
      subtitle="Personal biography and background route"
      icon={User}
    >
      <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
        {profile.bio
          ? profile.bio
          : 'Profile details have not been added yet. Update src/data/profile.js and build the full About UI in Phase 3.'}
      </p>
    </DashboardCard>
  );
}
