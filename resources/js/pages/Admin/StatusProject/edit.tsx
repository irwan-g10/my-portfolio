import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import CustomInput from '@/components/ui/custom-input';
import AdminLayout from '@/layouts/admin-layout';
import { useForm } from '@inertiajs/react';

export default function StatusEdit({ status }) {
    const { data, setData, post, put, processing, errors, reset } = useForm({
        status_name: status ? status.status_name : '',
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
        put(`/api/status-projects/${status.id}`, {
            onSuccess: () => reset(),
            onError: (errors) => {
                console.log(errors);
            },
        });
    };
    return (
        <AdminLayout>
            <form
                className="grid gap-2"
                onSubmit={handleSumbit}
            >
                <Card>
                    <CardContent className="space-y-4">
                        <CustomInput
                            label="Status Project Name"
                            placeholder="Enter Status Project Name"
                            value={data.status_name}
                            onChange={(e) =>
                                setData('status_name', e.target.value)
                            }
                        />
                        <div className="flex justify-end">
                            <Button type="submit">Tambah data</Button>
                        </div>
                    </CardContent>
                </Card>
            </form>
        </AdminLayout>
    );
}
