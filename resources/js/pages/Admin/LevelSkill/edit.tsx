import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import CustomInput from '@/components/ui/custom-input';
import AdminLayout from '@/layouts/admin-layout';
import { useForm } from '@inertiajs/react';

export default function SkillEdit({ level }) {
    const { data, setData, post, put, processing, errors, reset } = useForm({
        level_name: level.level_name || '',
    });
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
        put(`/api/level-skills/${level.id}`, {
            onSuccess: () => reset(),
            onError: (errors) => {
                console.log(errors);
            },
        });
        // }
    };
    return (
        <AdminLayout>
            <Card className="grid gap-2">
                <CardContent>
                    <form
                        className="grid gap-2"
                        onSubmit={handleSumbit}
                    >
                        <CustomInput
                            label="Level Name"
                            placeholder="Enter Level Name"
                            value={data.level_name}
                            onChange={(e) =>
                                setData('level_name', e.target.value)
                            }
                        />
                        <div className="flex justify-end">
                            <Button type="submit">Tambah data </Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </AdminLayout>
    );
}
