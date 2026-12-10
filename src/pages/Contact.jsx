import { Mail } from 'lucide-react';
import { DashboardCard } from '../components/DashboardCard';
import { profile } from '../data/profile';

export function Contact() {
  return (
    <DashboardCard
      title="Contact"
      subtitle="Direct contact and social links route"
      icon={Mail}
    >
      <p className="text-sm text-slate-600 dark:text-slate-400">
        {profile.email
          ? `Contact email configured: ${profile.email}`
          : 'No contact details configured yet. Add your email and social links to src/data/profile.js in Phase 3.'}
      </p>
    </DashboardCard>
  );
}
