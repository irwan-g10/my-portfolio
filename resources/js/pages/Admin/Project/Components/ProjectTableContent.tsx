import { Button } from '@/components/ui/button';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { PencilLine, Trash2 } from 'lucide-react';

export default function ProjectTableContent({ data }) {
    // data.map((i) => console.log(i.skills));
    console.log(data);
    return (
        <Table className="w-250">
            <TableHeader>
                <TableRow>
                    <TableHead className="sticky left-0 z-10 w-10 bg-background">
                        <input type="checkbox" />
                    </TableHead>
                    <TableHead className="sticky left-10 z-10 w-12 bg-background">
                        No
                    </TableHead>
                    <TableHead className="">Project Name</TableHead>
                    <TableHead className="">Tech Stack</TableHead>
                    <TableHead className="">Colaborator</TableHead>
                    <TableHead className="">Role</TableHead>
                    <TableHead className="">Skill</TableHead>
                    <TableHead className="">Status</TableHead>
                    <TableHead className="sticky right-0 z-10 w-1 bg-background text-right">
                        Action
                    </TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {/* {data.map((project, index) => ( */}
                <TableRow
                    key="1"
                    className=""
                >
                    <TableCell className="sticky left-0 z-10 w-10 bg-background py-3">
                        <input type="checkbox" />
                    </TableCell>
                    <TableCell className="sticky left-10 z-10 w-12 bg-background py-3 whitespace-nowrap">
                        1
                    </TableCell>
                    <TableCell className="py-3">Title</TableCell>
                    <TableCell className="py-3">TechStack</TableCell>
                    <TableCell className="py-3">Colaborator</TableCell>
                    <TableCell className="py-3">Role</TableCell>
                    <TableCell className="flex gap-2 py-3">Skill</TableCell>
                    <TableCell className="py-3">Status</TableCell>
                    <TableCell className="sticky right-0 z-10 bg-background text-right">
                        <Button variant="alert">
                            <PencilLine />
                        </Button>
                        <Button variant="destructive">
                            <Trash2 />
                        </Button>
                    </TableCell>
                </TableRow>
                {/* ))} */}
            </TableBody>
        </Table>
    );
}
