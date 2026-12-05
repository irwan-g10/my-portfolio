import { Card, CardContent } from '@/components/ui/card';
import CostumDropdown from '@/components/ui/costum-dropdown';
import CostumSelect from '@/components/ui/costum-select';
import CustomInput from '@/components/ui/custom-input';
import Button from '@/components/ui/CustomButton';
import WakeSlider from '@/components/WakeSlider';
import AdminLayout from '@/layouts/admin-layout';
import { useForm } from '@inertiajs/react';

export default function Create({ category, level }) {
    const { data, setData, post, put, processing, errors, reset } = useForm({
        name: '',
        category: '',
        level: '',
        percentage: 0,
        iconSource: '',
        iconType: '',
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
                matchedLevel = level[i].name;
                break;
            }
        }

        setData('percentage', val);
        setData('level', matchedLevel);
        // if (val > 75) {
        //     setData('level', 'Expert');
        // } else if (val > 45) {
        //     setData('level', 'Advance');
        // } else if (val > 20) {
        //     setData('level', 'Intermediate');
        // } else {
        //     setData('level', 'Beginner');
        // }
        // setData('percentage', val);
        // alert(val);
    };
    const handleSumbit = (e) => {
        e.preventDefault();

        console.log(category);
        // if (isUpdate) {
        //     put(`/api/tech-stacks/${techStack.id}`, {
        //         onSuccess: () => reset(),
        //         onError: (errors) => {
        //             console.log(errors);
        //         },
        //     });
        // } else {
        // post('/api/skills', {
        //     onSuccess: () => reset(),
        //     onError: (errors) => {
        //         console.log(errors);
        //     },
        // });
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
                        <CustomInput
                            label="Skill Name"
                            placeholder="EnterSkillName "
                        />

                        <CostumDropdown label="Category" />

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
                                            onClick={() => {
                                                setData(
                                                    'percentage',
                                                    (100 / level.length) *
                                                        (index + 1),
                                                );
                                                setData(
                                                    'level',
                                                    lev.level_name,
                                                );
                                            }}
                                        >
                                            <div
                                                className={`h-5 rounded-full border-b-[5px] ${data.level === lev.level_name ? 'border-amber-500' : 'border-slate-100'}`}
                                            ></div>
                                            <div
                                                className={`text-center text-sm ${data.level === lev.level_name ? 'text-amber-500' : 'text-gray-500'}`}
                                            >
                                                {lev.level_name}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* <Dropdown
                            name="category"
                            value={data.category}
                            label={'Category'}
                            onChange={(e) =>
                                setData('category', e.target.value)
                            }
                            options={category.map((item) => ({
                                label: item.category_name,
                                value: item.id,
                            }))}
                        /> */}
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="grid grid-cols-2">
                        <div className="flex flex-col items-center justify-between rounded-sm p-2">
                            <div className="w-full text-start">Icon</div>
                            <i className="devicon-react-original text-6xl"></i>
                            <div>{data.name && `react-${data.name}`}</div>
                        </div>
                        <div className="gap-2">
                            <div className="hidden">
                                {/* <Input
                                type="text"
                                label="Icon"
                                placeholder="Enter Icon"
                                // value={data.title}
                                disabled
                            />
                            <Input
                                label="category"
                                disabled
                                // value={data.icon_category}
                            /> */}
                            </div>
                            <div className="space-y-5">
                                {/* <div className="">
                                    <Dropdown
                                        name="icon"
                                        options={[
                                            'bootstrap-icons',
                                            'dev-icons',
                                            'image',
                                        ]}
                                        // value={data.icon_type}
                                        onChange={(e) =>
                                            setData('iconType', e.target.value)
                                        }
                                        label="Type"
                                    />
                                </div> */}
                                <CostumSelect label="Icon Type" />
                                <CustomInput label="Icon Name" />
                                {/* <Input
                                label="Source"
                                onChange={(e) =>
                                    setData('iconSource', e.target.value)
                                }
                                value={data.iconSource}
                                placeholder="Enter Source"
                            /> */}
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
