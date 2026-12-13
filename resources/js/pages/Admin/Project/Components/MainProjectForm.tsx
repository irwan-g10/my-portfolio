import { Card, CardContent } from '@/components/ui/card';
import CustomInput from '@/components/ui/custom-input';
import {
    Building,
    Calendar,
    Github,
    Globe,
    Terminal,
    Users,
} from 'lucide-react';

export default function MainProjectForm({ data, setData }) {
    return (
        <Card>
            <CardContent>
                <div className="flex flex-col gap-3">
                    <div className="flex gap-2">
                        <div className="flex-1">
                            <CustomInput
                                label="Nama Project"
                                value={data.title}
                                icon={<Terminal />}
                                // icon={<i className="bi bi-terminal"></i>}
                                onChange={(e) =>
                                    setData('title', e.target.value)
                                }
                            />
                        </div>
                        <div className="flex-1">
                            <CustomInput
                                label="Role/Peran Anda"
                                value={data.role}
                                icon={<Users />}
                                // icon={<i className="bi bi-person-vcard"></i>}
                                onChange={(e) =>
                                    setData('role', e.target.value)
                                }
                            />
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <div className="flex-1">
                            <CustomInput
                                label="Tanggal Pembuatan"
                                type="date"
                                value={data.created_date}
                                icon={<Calendar />}
                                // icon={<i className="bi bi-calendar2-date"></i>}
                                onChange={(e) =>
                                    setData('created_date', e.target.value)
                                }
                            />
                        </div>
                        <div className="flex-1">
                            <CustomInput
                                label="Kontributor/Client"
                                value={data.contributor}
                                icon={<Building />}
                                onChange={(e) =>
                                    setData('contributor', e.target.value)
                                }
                            />
                        </div>
                    </div>
                    <div className="">
                        <CustomInput
                            label="Label"
                            value={data.label}
                            onChange={(e) => setData('label', e.target.value)}
                        />
                    </div>
                    <CustomInput
                        label="Deskripsi"
                        type="textarea"
                        value={data.description}
                        onChange={(e) => setData('description', e.target.value)}
                    />
                    <div className="flex gap-2">
                        <div className="flex-1">
                            <CustomInput
                                label="Demo URL"
                                value={data.demo_url}
                                icon={<Globe />}
                                // icon={<i className="bi bi-browser-chrome"></i>}
                                onChange={(e) =>
                                    setData('demo_url', e.target.value)
                                }
                            />
                        </div>
                        <div className="flex-1">
                            <CustomInput
                                label="Github URL"
                                value={data.github_url}
                                icon={<Github />}
                                onChange={(e) =>
                                    setData('github_url', e.target.value)
                                }
                            />
                        </div>
                    </div>

                    {/* </Card> */}
                </div>
            </CardContent>
        </Card>
    );
}
