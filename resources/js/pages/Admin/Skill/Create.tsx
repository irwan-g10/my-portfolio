import { Card, CardContent } from '@/components/ui/card';
import CustomInput from '@/components/ui/custom-input';
import Button from '@/components/ui/CustomButton';
import { Label } from '@/components/ui/label';
import {
    NativeSelect,
    NativeSelectOption,
} from '@/components/ui/native-select';
import WakeSlider from '@/components/WakeSlider';
import AdminLayout from '@/layouts/admin-layout';
import { useForm } from '@inertiajs/react';
import { Award } from 'lucide-react';

export default function Create({ category, level }) {
    const { data, setData, post, put, processing, errors, reset } = useForm({
        skill_name: '',
        category_id: '',
        level_id: '',
        percentage: 0,
        icon_source: '',
        icon_type: '',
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
        setData('level_id', matchedLevel.toString());
    };
    const handleSumbit = (e) => {
        e.preventDefault();

        console.log(data);
        // if (isUpdate) {
        //     put(`/api/tech-stacks/${techStack.id}`, {
        //         onSuccess: () => reset(),
        //         onError: (errors) => {
        //             console.log(errors);
        //         },
        //     });
        // } else {
        post('/api/skills', {
            onSuccess: () => reset(),
            onError: (errors) => {
                console.log(errors);
            },
        });
        // }
    };
    return (
        <AdminLayout>
            <form
                className="space-y-4"
                onSubmit={handleSumbit}
            >
                <Card>
                    <CardContent className="space-y-5">
                        <div className="grid grid-cols-2 gap-5">
                            <CustomInput
                                label="Skill Name"
                                placeholder="EnterSkillName "
                                onChange={(e) =>
                                    setData('skill_name', e.target.value)
                                }
                                icon={<Award />}
                            />
                            <div className="space-y-2">
                                <Label className="font-bold whitespace-nowrap">
                                    Category
                                </Label>
                                <NativeSelect
                                    onChange={(e) =>
                                        setData('category_id', e.target.value)
                                    }
                                >
                                    <NativeSelectOption value="">
                                        Select a Category
                                    </NativeSelectOption>
                                    {category.map((item, id) => (
                                        <NativeSelectOption
                                            value={item.id}
                                            key={item.id}
                                        >
                                            {item.category_name}
                                        </NativeSelectOption>
                                    ))}
                                </NativeSelect>
                            </div>
                        </div>

                        <div className="">
                            <div className="font-bold whitespace-nowrap">
                                Level
                            </div>
                            <div className="grid px-10">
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
                                <div className="mb-10 grid grid-cols-4 gap-1 text-sm font-semibold">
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
                                                setData('level', lev.id);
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
                            {data.icon_source && (
                                <img
                                    src={data.icon_source}
                                    alt="Icon "
                                    className="h-20 w-20"
                                />
                            )}
                        </div>
                        <div className="flex-1">
                            <div className="space-y-5">
                                <div className="bg= space-y-2">
                                    <Label className="font-bold whitespace-nowrap">
                                        Icon Type
                                    </Label>
                                    <NativeSelect
                                        onChange={(e) =>
                                            setData('icon_type', e.target.value)
                                        }
                                    >
                                        <NativeSelectOption value="">
                                            Select a Icon Type
                                        </NativeSelectOption>

                                        <NativeSelectOption value="dev-icon">
                                            Dev Icon
                                        </NativeSelectOption>
                                    </NativeSelect>
                                </div>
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
                    <Button
                        type="submit"
                        title={'Tambahkan data'}
                    />
                </div>
            </form>
        </AdminLayout>
    );
}
