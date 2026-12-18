import { Card, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

export default function StatusProjectForm({ data, setData, statusProject }) {
    // console.log(statusProject);
    return (
        <Card title="Status Project">
            <CardContent className="">
                <div className="space-y-4">
                    <Label className="font-bold whitespace-nowrap">
                        Status Project
                    </Label>
                    <RadioGroup
                        className="flex flex-wrap"
                        value={data.status_project_id ?? ''}
                        onValueChange={(value) =>
                            setData('status_project_id', value)
                        }
                    >
                        {statusProject.map((item) => (
                            <div
                                className="flex items-center gap-3"
                                key={item.id}
                            >
                                <RadioGroupItem
                                    value={item.id}
                                    id={item.id}
                                />
                                <Label htmlFor={item.id}>
                                    {item.status_name}
                                </Label>
                            </div>
                        ))}
                    </RadioGroup>
                </div>
            </CardContent>
        </Card>
    );
}
