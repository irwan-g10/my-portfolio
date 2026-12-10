import AdminLayout from '@/layouts/admin-layout';
import { useState } from 'react';
import StatisticCard from '../../../components/StatisticCard';
import ProjectContent from './Components/ProjectContent';

export default function Project({ projects, techStacks, statusProjects }) {
    const [dataActive, setDataActive] = useState('projects');

    return (
        <AdminLayout title="Project">
            <div className="grid gap-5">
                <StatisticCard
                    title={'Project'}
                    total={projects.total}
                    active
                />

                <ProjectContent projects={projects} />
            </div>
        </AdminLayout>
    );
}
