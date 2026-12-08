import StatisticCard from '@/components/StatisticCard';
import AdminLayout from '@/layouts/admin-layout';
import { useForm } from '@inertiajs/react';
import SkillContent from './Components/SkillContent';

export default function SkillIndex({ skills, category, level }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        category: '',
    });

    return (
        <AdminLayout title="Skill">
            <div className="space-y-4">
                <StatisticCard
                    key={'Skill'}
                    title={'Skill'}
                    total={skills.total}
                    active
                />

                <SkillContent skills={skills} />
            </div>
        </AdminLayout>
    );
}
