import StatisticCard from '@/components/StatisticCard';
import AdminLayout from '@/layouts/admin-layout';
import { useForm } from '@inertiajs/react';
import { useState } from 'react';
import CategorySkillContent from './Components/CategorySkillContent';
import LevelSkillContent from './Components/LevelSkillContent';
import SkillContent from './Components/SkillContent';

export default function IndexSkill({ skills, category, level }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        category: '',
    });

    console.log(category);
    const [dataActive, setDataActive] = useState('Skill');
    // const statistic = [
    //     {
    //         title: 'Skill',
    //         total: skills.total,
    //     },
    //     {
    //         title: 'Category',
    //         total: category.total,
    //     },
    //     {
    //         title: 'Level',
    //         total: level.total,
    //     },
    // ];
    let content;

    if (dataActive === 'Skill') {
        content = <SkillContent skills={skills} />;
    } else if (dataActive === 'Category') {
        content = <CategorySkillContent category={category} />;
        // console.log(dataCategory);
    } else if (dataActive === 'Level') {
        content = <LevelSkillContent level={level} />;
    }

    return (
        <AdminLayout title="Skill">
            <div className="grid gap-5">
                <div className="flex items-end gap-4">
                    {/* {statistic.map((stat) => ( */}

                    <StatisticCard
                        key={'Skill'}
                        title={'Skill'}
                        total={skills.total}
                        onClick={() => setDataActive('Skill')}
                        active={dataActive === 'Skill'}
                    />
                    <StatisticCard
                        key={'Category'}
                        title={'Category'}
                        total={skills.total}
                        onClick={() => setDataActive('Category')}
                        active={dataActive === 'Category'}
                    />
                    <StatisticCard
                        key={'Level'}
                        title={'Level'}
                        total={skills.total}
                        onClick={() => setDataActive('Level')}
                        active={dataActive === 'Level'}
                    />

                    {/* ))} */}
                </div>

                {content}
            </div>
        </AdminLayout>
    );
}
