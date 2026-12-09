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

export default function LevelSkillTable({ level }) {
    const handleDelete = (id) => {
        if (confirm('Apakah kamu yakin ingin menghapus data ini?')) {
            // 2. Jalankan request DELETE ke route Laravel
            router.delete(`/api/level-skills/${id}`, {
                onSuccess: () => {
                    // Opsional: Pesan sukses atau aksi setelah terhapus
                    console.log('Data berhasil dihapus');
                },
            });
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
                {level.map((lvl, index) => (
                    <TableRow key={lvl.id}>
                        <TableCell className="p-3">
                            <input
                                type="checkbox"
                                value={lvl.id}
                                // checked={selectedCategory.includes(category.id)}
                                // onChange={() =>
                                //     handleCheckboxChange(category.id)
                                // }
                            />
                        </TableCell>
                        <TableCell className="p-3 whitespace-nowrap">
                            {index + 1}
                        </TableCell>
                        <TableCell className="p-3">{lvl.level_name}</TableCell>
                        <TableCell className="p-3">
                            <Button variant="alert">
                                <Link href={`/level-skills/edit/${lvl.id}`}>
                                    <PencilLine />
                                </Link>
                            </Button>
                            <Button
                                variant="destructive"
                                onClick={() => handleDelete(lvl.id)}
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
