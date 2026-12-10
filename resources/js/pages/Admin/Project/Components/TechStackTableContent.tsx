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

export default function TechStackTableContent({ techStacks }) {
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
    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead className="w-1 p-3">
                        <input type="checkbox" />
                    </TableHead>
                    <TableHead className="w-1 p-3">No</TableHead>
                    <TableHead className="w-2/10 p-3">
                        Tech Stack Name
                    </TableHead>
                    <TableHead className="w-3/10 p-3">Jobdesc</TableHead>
                    <TableHead className="w-5/10 p-3">Description</TableHead>
                    <TableHead className="w-1 p-3 text-center">
                        Action
                    </TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {techStacks.map((project, index) => (
                    <TableRow key={project.id}>
                        <TableCell className="p-3 text-center whitespace-nowrap">
                            <input type="checkbox" />
                        </TableCell>
                        <TableCell className="p-3">{index + 1}</TableCell>

                        <TableCell className="p-3">
                            {project.tech_stack_name}
                        </TableCell>
                        <TableCell className="p-3">
                            {project.job_desc}
                        </TableCell>
                        <TableCell className="p-3">
                            {project.description}
                        </TableCell>
                        <TableCell className="p-3">
                            <Button variant="alert">
                                <Link href={`/tech-stacks/edit/${project.id}`}>
                                    <PencilLine />
                                </Link>
                            </Button>
                            <Button
                                variant="destructive"
                                onClick={() => handleDelete(project.id)}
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
