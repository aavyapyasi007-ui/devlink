import { createFileRoute } from '@tanstack/react-router';
import { workspaceOptions } from '@/features/grievance/data';
import { pageHead } from '@/features/grievance/analysis';
import { DashboardPage } from '@/features/grievance/dashboard';
export const Route = createFileRoute('/')({
  head: () => pageHead('Dashboard', 'Track civic complaints, recurring public problems and complaint resolution in GrievanceAI.'),
  loader: ({ context }) => context.queryClient.ensureQueryData(workspaceOptions), component: DashboardPage,
});
