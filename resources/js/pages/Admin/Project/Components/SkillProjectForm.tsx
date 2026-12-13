import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { store } from '@/routes/skills';
import { router } from '@inertiajs/react';
import { useState } from 'react';

export default function SkillProjectForm({ skills, data, setData }) {
    const [newSkill, setNewSkill] = useState('');
    const handleCheckboxChange = (id, checked) => {
        // const value = e.target.value;
        // const isChecked = e.target.checked;
        // console.log(id, checked);

        // // 1. Pastikan data.skills aman (jika belum ada/undefined, ubah jadi array kosong [])
        const currentSkills = Array.isArray(data.skills) ? data.skills : [];

        // // 2. Baru lakukan spread
        let updatedSkills = [...currentSkills];

        if (checked) {
            // Jika dicentang, masukkan ke dalam array
            updatedSkills.push(id);
        } else {
            // Jika batal centang, hapus dari array
            updatedSkills = updatedSkills.filter((item) => item !== id);
        }

        setData('skills', updatedSkills);
    };

    const handleAddSkill = () => {
        const sss = {
            skill_name: newSkill,
        };
        router.post(store.url(), sss, {
            preserveScroll: true,
            onSuccess: () => {
                console.log('data berhasil ditambahkan');
                setNewSkill('');
            },
            onError: (errors) => console.log('error', errors),
        });
        // console.log(skillName);
    };
    return (
        <Card>
            <CardContent className="space-y-4">
                <div className="flex-1 font-bold whitespace-nowrap">Skill</div>

                <div className="flex flex-wrap justify-end gap-2 text-[9px]">
                    {data?.skills.map((value, index) => (
                        <div
                            className="flex items-center justify-between gap-2 rounded border-2 border-blue-500/20 bg-blue-500/10 p-1 px-2 font-semibold"
                            key={value}
                        >
                            <div>{value}</div>
                            <div className="cursor-pointer text-blue-500">
                                x
                            </div>
                        </div>
                    ))}
                </div>

                <div className="flex gap-2">
                    <div className="flex-1">
                        <Input
                            placeholder={'tambah data Fitur Proyek'}
                            value={newSkill}
                            onChange={(e) => setNewSkill(e.target.value)}
                            // icon={<i className="bi bi-stars"></i>}
                        />
                    </div>
                    <div>
                        <Button
                            type="button"
                            className="text-xs"
                            // icon={<i className="bi bi-node-plus"></i>}
                            onClick={handleAddSkill}
                        >
                            Tambah
                        </Button>
                    </div>
                </div>

                <div className="flex flex-wrap justify-start gap-2">
                    {skills?.map((skill, index) => (
                        <div
                            className="flex gap-2"
                            key={skill.id}
                        >
                            <Checkbox
                                value={skill.id}
                                onCheckedChange={(checked) =>
                                    handleCheckboxChange(skill.id, checked)
                                }
                            />
                            <Label>{skill.skill_name}</Label>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
