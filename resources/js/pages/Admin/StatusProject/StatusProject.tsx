import StatisticCard from '@/components/StatisticCard';
import AdminLayout from '@/layouts/admin-layout';
import StatusProjectTable from '../Project/Components/StatusProjectContent';

export default function StatusProject({ statusProject }) {
    console.log(statusProject);
    return (
        <AdminLayout>
            <div className="space-y-4">
                <StatisticCard
                    title="Status Project"
                    total={'18'}
                    addUrl="/status-projects/create"
                />
                <StatusProjectTable statusProjects={statusProject} />
            </div>
        </AdminLayout>
    );
}
