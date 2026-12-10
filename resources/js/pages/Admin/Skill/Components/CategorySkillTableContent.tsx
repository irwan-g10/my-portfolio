import { Button } from '@/components/ui/button';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { Link, router } from '@inertiajs/react';
import { PencilLine, Trash2 } from 'lucide-react';

export default function CategorySkillTableContent({
    categorySkills,
    selectedCategory,
    setSelectedCategory,
}) {
    const handleDelete = (id) => {
        if (confirm('Apakah kamu yakin ingin menghapus data ini?')) {
            // 2. Jalankan request DELETE ke route Laravel
            router.delete(`/api/category-skills/${id}`, {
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
        <Table className="w-full border-collapse text-left">
            <TableHeader>
                <TableRow>
                    <TableHead className="w-1 p-3 font-bold">
                        <input type="checkbox" />
                    </TableHead>
                    <TableHead className="w-1 p-3 font-bold">No</TableHead>
                    <TableHead className="w-10/10 p-3 font-bold">
                        Category Name
                    </TableHead>
                    <TableHead className="w-1 p-3 text-center font-bold">
                        Action
                    </TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {categorySkills.map((category, index) => (
                    <TableRow key={category.id}>
                        <TableCell className="p-3">
                            <input
                                type="checkbox"
                                value={category.id}
                                checked={selectedCategory.includes(category.id)}
                                onChange={() =>
                                    handleCheckboxChange(category.id)
                                }
                            />
                        </TableCell>
                        <TableCell className="p-3 whitespace-nowrap">
                            {index + 1}
                        </TableCell>
                        <TableCell className="p-3">
                            {category.category_name}
                        </TableCell>
                        <TableCell className="p-3">
                            <Button variant="alert">
                                <Link href={`/category-skills/${category.id}`}>
                                    <PencilLine />
                                </Link>
                            </Button>
                            <Button
                                variant="destructive"
                                onClick={() => handleDelete(category.id)}
                            >
                                <Trash2 />
                            </Button>
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    );
}
