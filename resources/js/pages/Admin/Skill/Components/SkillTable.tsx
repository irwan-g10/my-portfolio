import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { router } from '@inertiajs/react';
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
        // <div className="w-full">
        //     <table className="w-full border-collapse text-left">
        //         <thead>
        //             <tr className="bg-slate-950/50 text-xs text-slate-400 uppercase">
        //                 <th className="w-1 p-3">
        //                     <input type="checkbox" />
        //                 </th>
        //                 <th className="w-1 p-3">No</th>
        //                 <th className="w-1 p-3">Icon</th>
        //                 <th className="w-4/10 p-3">Skill Name</th>
        //                 <th className="w-3/10 p-3">Category</th>
        //                 <th className="w-3/10 p-3">Level</th>
        //                 <th className="w-3/10 p-3">Percentage</th>
        //                 <th className="w-1 p-3 text-center">Action</th>
        //             </tr>
        //         </thead>
        //         <tbody className="divide-y divide-slate-600">
        //             {skills.map((skill, index) => (
        //                 <tr
        //                     key={skill.id}
        //                     className={`hover:bg-slate-600 ${index % 2 === 0 ? '' : 'bg-slate-950/50'} `}
        //                 >
        //                     <td className="p-3 text-center whitespace-nowrap">
        //                         <input type="checkbox" />
        //                     </td>
        //                     <td className="p-3">{index + 1}</td>
        //                     <td className="p-3">
        //                         {skill.icon_id}
        //                         {/* <IconGenerate
        //                             icon={skill.icon}
        //                             className="text-lg"
        //                         /> */}
        //                     </td>
        //                     <td className="p-3">{skill.skill_name}</td>
        //                     <td className="p-3">{skill.category_id}</td>
        //                     <td className="p-3">{skill.level_id}</td>
        //                     <td className="p-3">{skill.percentage}</td>
        //                     <td className="p-3">
        //                         <ActionButton
        //                             handleDelete={() => handleDelete(skill.id)}
        //                             href={`/tech-stacks/${skill.id}/update`}
        //                         />
        //                     </td>
        //                 </tr>
        //             ))}
        //         </tbody>
        //     </table>
        // </div>
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead className="w-1">
                        <input type="checkbox" />
                    </TableHead>
                    <TableHead className="w-1">No</TableHead>
                    <TableHead className="">Skill Name</TableHead>
                    <TableHead className="">Category</TableHead>
                    <TableHead className="w-1">Level</TableHead>
                    <TableHead className="w-1 text-center">Action</TableHead>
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
                        <TableCell>Category ke-{skill.category_id}</TableCell>
                        <TableCell className="space-y-2">
                            <div className="flex justify-between">
                                <div className="text-xs">
                                    Level {skill.level_id}
                                </div>
                                <div className="font-semibold">
                                    {skill.percentage} %
                                </div>
                            </div>
                            <div className="w-50">
                                <Slider
                                    value={[skill.percentage]}
                                    max={100}
                                    step={1}
                                    className="mx-auto w-full max-w-xs"
                                />
                            </div>
                        </TableCell>
                        <TableCell>
                            <Button variant="destructive">
                                <Trash2 />
                            </Button>
                            <Button variant="alert">
                                <PencilLine />
                            </Button>
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    );
}
