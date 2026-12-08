import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import CostumSelect from '@/components/ui/costum-select';
import CustomInput from '@/components/ui/custom-input';
import WakeSlider from '@/components/WakeSlider';
import AdminLayout from '@/layouts/admin-layout';
import { useForm } from '@inertiajs/react';
import { Award } from 'lucide-react';

export default function editSkill({ skills, category, level }) {
    console.log(skills);
    const { data, setData, post, put, processing, errors, reset } = useForm({
        skill_name: skills ? skills.skill_name : '',
        category_id: skills.category_id ? skills.category_id : '',
        level_id: skills.level_id ? skills.level_id : '',
        percentage: skills ? skills.percentage : 0,
        icon_source: skills.icon_id ? skills.icon.source : '',
        icon_type: skills.icon_id ? skills.icon.type : '',
    });

    const handlePercentageChange = (value) => {
        const val =
            typeof value === 'object' && value?.target
                ? value.target.value
                : value;

        const totalLevels = level.length;
        const rangeSize = 100 / totalLevels;

        let matchedLevel = '';

        for (let i = 0; i < totalLevels; i++) {
            const upperLimit = rangeSize * (i + 1);

            if (val <= upperLimit) {
                matchedLevel = level[i].id;
                // console.log(matchedLevel);
                break;
            }
        }

        setData('percentage', val);
        setData('level_id', matchedLevel);
    };
    const handleSumbit = (e) => {
        e.preventDefault();

        console.log(data);
        // if (isUpdate) {
        put(`/api/skills/${skills.id}`, {
            onSuccess: () => reset(),
            onError: (errors) => {
                console.log(errors);
            },
        });
        // } else {
        // post('/api/skills', {
        //     onSuccess: () => reset(),
        //     onError: (errors) => {
        //         console.log(errors);
        //     },
        // });
        // }
    };
    console.log(data);
    return (
        <AdminLayout title="Update Skill">
            <form
                className="space-y-4"
                onSubmit={handleSumbit}
            >
                <Card>
                    <CardContent>
                        <div className="grid grid-cols-2 gap-5">
                            <CustomInput
                                label="Skill Name"
                                placeholder="EnterSkillName "
                                value={data.skill_name}
                                onChange={(e) =>
                                    setData('skill_name', e.target.value)
                                }
                                icon={<Award />}
                            />
                            <CostumSelect
                                title="Category"
                                label={
                                    skills.category_id &&
                                    skills.category.category_name
                                }
                                value={skills.category_id && skills.category.id}
                                options={category.map((item) => ({
                                    value: item.id,
                                    label: item.category_name,
                                }))}
                                onChange={(e) =>
                                    setData('category_id', e.target.value)
                                }
                            />
                        </div>
                        <div className="">
                            <div className="font-bold whitespace-nowrap">
                                Level
                            </div>
                            <div className="relative grid px-10">
                                <WakeSlider
                                    value={data.percentage}
                                    min={5}
                                    max={100}
                                    step={5}
                                    bars={20}
                                    height={56}
                                    restHeight={12}
                                    gap={4}
                                    trackColor="#f5f5f5"
                                    fillColor="#27272a"
                                    sensitivity={1}
                                    reach={6}
                                    skew={0.6}
                                    glide={0.3}
                                    smoothing={100}
                                    onChange={handlePercentageChange}
                                    disabled={false}
                                />
                                <div className="-mt-4 mb-10 grid grid-cols-4 gap-1 text-sm font-semibold">
                                    {level.map((lev, index) => (
                                        <div
                                            className="cursor-pointer"
                                            key={lev.id}
                                            onClick={() => {
                                                setData(
                                                    'percentage',
                                                    (100 / level.length) *
                                                        (index + 1),
                                                );
                                                setData('level_id', lev.id);
                                            }}
                                        >
                                            <div
                                                className={`h-5 rounded-full border-b-[5px] ${data.level_id === lev.id ? 'border-amber-500' : 'border-slate-100'}`}
                                            ></div>
                                            <div
                                                className={`text-center text-sm ${data.level_id === lev.id ? 'text-amber-500' : 'text-gray-500'}`}
                                            >
                                                {lev.level_name}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="flex gap-5">
                        <div className="flex flex-col items-center justify-center rounded-sm p-2">
                            {data.icon_source && data.icon_source && (
                                <img
                                    src={data.icon_source}
                                    alt="Icon "
                                    className="h-20 w-20"
                                />
                            )}
                        </div>
                        <div className="flex-1">
                            <div className="space-y-5">
                                {/* {skills ? skills.icon.id : 'ss'} */}
                                <CostumSelect
                                    label={data.icon_type}
                                    value={skills.icon_id ? skills.icon.id : ''}
                                    title="Icon Type"
                                    options={[
                                        {
                                            value: 'dev-icon',
                                            label: 'dev-icon',
                                        },
                                    ]}
                                    onChange={(e) =>
                                        setData('icon_type', e.target.value)
                                    }
                                />
                                <CustomInput
                                    label="Icon Source"
                                    value={data.icon_source}
                                    onChange={(e) =>
                                        setData('icon_source', e.target.value)
                                    }
                                />
                            </div>
                        </div>
                    </CardContent>
                </Card>
                <div className="w-full">
                    <Button type="submit">Tambah Data</Button>
                </div>
            </form>
        </AdminLayout>
    );
}
