import StatisticCard from '@/components/StatisticCard';
import AdminLayout from '@/layouts/admin-layout';
import LevelSkillContent from '../Skill/Components/LevelSkillContent';

export default function SkillIndex({ level }) {
    return (
        <AdminLayout title="Level Skill">
            <div className="grid gap-5">
                <StatisticCard
                    title="Level Skill"
                    total="10"
                    active
                />
                <LevelSkillContent level={level} />
            </div>
        </AdminLayout>
    );
}
