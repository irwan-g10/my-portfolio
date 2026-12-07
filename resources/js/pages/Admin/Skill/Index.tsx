import StatisticCard from '@/components/StatisticCard';
import AdminLayout from '@/layouts/admin-layout';
import { useForm } from '@inertiajs/react';
import SkillContent from './Components/SkillContent';

export default function IndexSkill({ skills, category, level }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        category: '',
    });

    return (
        <AdminLayout title="Skill">
            <div className="grid gap-5">
                <div className="flex items-end gap-4">
                    {/* {statistic.map((stat) => ( */}

                    <StatisticCard
                        key={'Skill'}
                        title={'Skill'}
                        total={skills.total}
                        active
                    />
                </div>

                <SkillContent skills={skills} />
            </div>
        </AdminLayout>
    );
}
