import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import CostumSelect from '@/components/ui/costum-select';
import CustomInput from '@/components/ui/custom-input';
import AdminLayout from '@/layouts/admin-layout';
import { useForm } from '@inertiajs/react';

export default function TechStackEdit({ techStack }) {
    const { data, setData, post, put, processing, errors, reset } = useForm({
        tech_stack_name: techStack ? techStack.tech_stack_name : '',
        job_desc: techStack ? techStack.job_desc : '',
        description: techStack ? techStack.description : '',

        icon_type: techStack.icon_id ? techStack.icon.type : '',
        icon_source: techStack.icon_id ? techStack.icon.source : '',
    });

    const handleSubmit = (e) => {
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
        post('/api/tech-stacks', {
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
                onSubmit={handleSubmit}
                className="space-y-4"
            >
                <Card>
                    <CardContent className="space-y-4">
                        <CustomInput
                            label="Tech Stack Name"
                            placeholder="Enter Tech Stack Name"
                            value={data.tech_stack_name}
                            onChange={(e) =>
                                setData('tech_stack_name', e.target.value)
                            }
                        />
                        <CustomInput
                            label="Job Description"
                            placeholder="Enter Job Description"
                            value={data.job_desc}
                            onChange={(e) =>
                                setData('job_desc', e.target.value)
                            }
                        />
                        <CustomInput
                            label="Description"
                            placeholder="Enter Description"
                            value={data.description}
                            onChange={(e) =>
                                setData('description', e.target.value)
                            }
                            // rows={4}
                        />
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
                                <CostumSelect
                                    title="Icon Type"
                                    label={data.icon_type}
                                    value={
                                        techStack.icon_id
                                            ? techStack.icon.id
                                            : ''
                                    }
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
                <div className="flex justify-end gap-2">
                    <Button type="submit">Create Tech Stack</Button>
                </div>
            </form>
        </AdminLayout>
    );
}
