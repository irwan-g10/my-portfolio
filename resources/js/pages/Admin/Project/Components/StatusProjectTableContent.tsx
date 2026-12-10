import { Button } from '@/components/ui/button';
import {
    Table,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { Link, router } from '@inertiajs/react';
import { PencilLine, Trash2 } from 'lucide-react';

export default function StatusProjectTableContent({ statusProjects }) {
    const handleDelete = (id) => {
        if (confirm('Apakah kamu yakin ingin menghapus data ini?')) {
            // 2. Jalankan request DELETE ke route Laravel
            router.delete(`/api/status-projects/${id}`, {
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
                    <TableHead className="w-10/10 p-3">Status Name</TableHead>
                    <TableHead className="w-1 p-3 text-center">
                        Action
                    </TableHead>
                </TableRow>
            </TableHeader>
            <tbody className="divide-y divide-slate-600">
                {statusProjects.map((project, index) => (
                    <TableRow key={project.id}>
                        <TableCell className="p-3">
                            <input type="checkbox" />
                        </TableCell>
                        <TableCell className="p-3 whitespace-nowrap">
                            {index + 1}
                        </TableCell>
                        <TableCell className="p-3">
                            {project.status_name}
                        </TableCell>
                        <TableCell className="p-3">
                            <Button variant="alert">
                                <Link
                                    href={`/status-projects/edit/${project.id}`}
                                >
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
            </tbody>
        </Table>
    );
}
