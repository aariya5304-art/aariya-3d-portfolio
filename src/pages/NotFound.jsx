import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { DashboardCard } from '../components/DashboardCard';

export function NotFound() {
  return (
    <div className="mx-auto max-w-lg py-8">
      <DashboardCard
        title="Page Not Found"
        subtitle="The requested route does not exist."
        icon={Compass}
      >
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Check the URL or navigate back to the dashboard overview.
        </p>
        <Link
          to="/"
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Overview
        </Link>
      </DashboardCard>
    </div>
  );
}
