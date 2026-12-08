import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { Link, router } from '@inertiajs/react';
import { Award, PencilLine, Trash2 } from 'lucide-react';

export default function SkillTable({ skills }) {
    const handleDelete = (id) => {
        if (confirm('Apakah kamu yakin ingin menghapus data ini?')) {
            // 2. Jalankan request DELETE ke route Laravel
            router.delete(`/api/skills/${id}`, {
                onSuccess: () => {
                    // Opsional: Pesan sukses atau aksi setelah terhapus
                    console.log('Data berhasil dihapus');
                },
            });
        }
    };
    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead className="w-1">
                        <input type="checkbox" />
                    </TableHead>
                    <TableHead className="w-1 font-bold">No</TableHead>
                    <TableHead className="font-bold">Skill Name</TableHead>
                    <TableHead className="font-bold">Category</TableHead>
                    <TableHead className="w-1 font-bold">Level</TableHead>
                    <TableHead className="w-1 text-center font-bold">
                        Action
                    </TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {skills.map((skill, index) => (
                    <TableRow key={skill.id}>
                        <TableCell>
                            <input type="checkbox" />
                        </TableCell>
                        <TableCell>{index + 1}</TableCell>
                        <TableCell className="flex items-center gap-2">
                            <Award />
                            <div>{skill.skill_name}</div>
                        </TableCell>
                        <TableCell>
                            {skill.category_id
                                ? skill.category.category_name
                                : '-'}
                        </TableCell>
                        <TableCell className="space-y-2">
                            <div className="flex justify-between">
                                <div className="text-xs">
                                    {skill.level_id
                                        ? skill.level.level_name
                                        : '-'}
                                </div>
                                <div className="font-semibold">
                                    {skill.percentage} %
                                </div>
                            </div>
                            <div className="w-50">
                                <Progress value={skill.percentage} />
                            </div>
                        </TableCell>
                        <TableCell>
                            <Button variant="alert">
                                <Link href={`/skills/edit/${skill.id}`}>
                                    <PencilLine />
                                </Link>
                            </Button>
                            <Button
                                variant="destructive"
                                onClick={() => handleDelete(skill.id)}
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
