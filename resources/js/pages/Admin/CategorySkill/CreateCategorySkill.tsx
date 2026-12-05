import Card from '@/components/ui/costumCard';
import Button from '@/components/ui/CustomButton';
import Input from '@/components/ui/Input';
import { useForm } from '@inertiajs/react';
import AdminLayout from '../AdminLayout';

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
                <form
                    className="grid gap-2"
                    onSubmit={handleSumbit}
                >
                    <Input
                        label="Category Name"
                        placeholder="Enter Category Name"
                        value={data.category_name}
                        onChange={(e) =>
                            setData('category_name', e.target.value)
                        }
                    />
                    <div className="flex justify-end">
                        <Button
                            type="submit"
                            title={'Tambahkan data'}
                        />
                    </div>
                </form>
            </Card>
        </AdminLayout>
    );
}
