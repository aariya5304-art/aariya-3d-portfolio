import { Award } from 'lucide-react';
import { DashboardCard } from '../components/DashboardCard';
import { certifications } from '../data/certifications';

export function Certifications() {
  return (
    <DashboardCard
      title="Certifications"
      subtitle="Verified credentials and courses route"
      icon={Award}
    >
      <p className="text-sm text-slate-600 dark:text-slate-400">
        {certifications.length === 0
          ? 'No certifications added yet. Populate src/data/certifications.js and build the Certifications UI in Phase 3.'
          : `${certifications.length} certifications configured.`}
      </p>
    </DashboardCard>
  );
}
