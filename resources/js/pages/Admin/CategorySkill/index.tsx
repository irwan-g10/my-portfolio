import StatisticCard from '@/components/StatisticCard';
import AdminLayout from '@/layouts/admin-layout';
import CategorySkillContent from '../Skill/Components/CategorySkillContent';

function CategoryIndex({ category }) {
    // console.log(categorySkills);
    return (
        <AdminLayout title="Category Skills">
            <div className="grid gap-5">
                <StatisticCard
                    title="Category Skill"
                    total="10"
                    active
                />
                <CategorySkillContent category={category} />
            </div>
        </AdminLayout>
    );
}

export default CategoryIndex;
