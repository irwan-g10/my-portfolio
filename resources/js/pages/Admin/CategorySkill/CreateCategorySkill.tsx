import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import CustomInput from '@/components/ui/custom-input';
import AdminLayout from '@/layouts/admin-layout';
import { useForm } from '@inertiajs/react';

export default function CreateCategorySkill({ categorySkill }) {
    const { data, setData, post, put, processing, errors, reset } = useForm({
        category_name: categorySkill?.status || '',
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
        post('/api/category-skills', {
            onSuccess: () => reset(),
            onError: (errors) => {
                console.error('Error fetching data:', errors);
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
                            label="Category Name"
                            placeholder="Enter Category Name"
                            // value={data.category_name}
                            // onChange={(e) =>
                            //     setData('category_name', e.target.value)
                            // }
                        />
                        <div className="flex justify-end">
                            <Button type="submit">Tambah Data</Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </AdminLayout>
    );
}
