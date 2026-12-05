import Button from '@/components/ui/CustomButton';
import { router } from '@inertiajs/react';

export default function CategorySkillTableContent({
    categorySkills,
    selectedCategory,
    setSelectedCategory,
}) {
    const handleDelete = (id) => {
        if (confirm('Apakah kamu yakin ingin menghapus data ini?')) {
            // 2. Jalankan request DELETE ke route Laravel
            router.delete(`/api/tech-stacks/${id}`, {
                onSuccess: () => {
                    // Opsional: Pesan sukses atau aksi setelah terhapus
                    console.log('Data berhasil dihapus');
                },
            });
        }
    };

    const handleCheckboxChange = (id) => {
        if (selectedCategory.includes(id)) {
            setSelectedCategory(selectedCategory.filter((item) => item !== id));
        } else {
            setSelectedCategory([...selectedCategory, id]);
        }
    };
    return (
        <div className="w-full">
            <table className="w-full border-collapse text-left">
                <thead>
                    <tr className="bg-slate-950/50 text-xs text-slate-400 uppercase">
                        <th className="w-1 p-3">
                            <input type="checkbox" />
                        </th>
                        <th className="w-1 p-3">No</th>
                        <th className="w-10/10 p-3">Category Name</th>
                        <th className="w-1 p-3 text-center">Action</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-600">
                    {categorySkills.map((category, index) => (
                        <tr
                            key={category.id}
                            className={`hover:bg-slate-600 ${index % 2 === 0 ? '' : 'bg-slate-950/50'}`}
                        >
                            <td className="p-3">
                                <input
                                    type="checkbox"
                                    value={category.id}
                                    checked={selectedCategory.includes(
                                        category.id,
                                    )}
                                    onChange={() =>
                                        handleCheckboxChange(category.id)
                                    }
                                />
                            </td>
                            <td className="p-3 whitespace-nowrap">
                                {index + 1}
                            </td>
                            <td className="p-3">{category.category_name}</td>
                            <td className="p-3">
                                <div className="flex gap-2">
                                    <Button
                                        icon={<i className="bi bi-trash3"></i>}
                                        className="h-7 w-7 rounded-sm text-xs"
                                        onClick={() =>
                                            handleDelete(category.id)
                                        }
                                    />
                                    <Button
                                        icon={
                                            <i className="bi bi-pencil-square"></i>
                                        }
                                        href={`/tech-stacks/${category.id}/update`}
                                        className="h-7 w-7 rounded-sm text-xs"
                                    />
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
