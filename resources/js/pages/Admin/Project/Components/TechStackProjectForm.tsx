import { Card, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

export default function TechStackProjectForm({ data, setData, techStack }) {
    const dummyTechs = [
        'Frontend Development',
        'UI/UX Design',
        'State Management',
        'RESTful API Integration',
        'Git & Version Control',
    ];
    console.log(techStack);
    return (
        <Card title="Tech Stack">
            <CardContent>
                <div className="space-y-4">
                    <Label className="font-bold whitespace-nowrap">
                        Tech Stack
                    </Label>
                    <RadioGroup className="flex flex-wrap">
                        <div className="flex items-center gap-3">
                            <RadioGroupItem
                                value="tech-one"
                                id="tech-one"
                            />
                            <Label htmlFor="tech-one">Option One</Label>
                        </div>

                        <div className="flex items-center gap-3">
                            <RadioGroupItem
                                value="tech-two"
                                id="tech-two"
                            />
                            <Label htmlFor="tech-two">Option Two</Label>
                        </div>
                        <div className="flex items-center gap-3">
                            <RadioGroupItem
                                value="tech-three"
                                id="tech-three"
                            />
                            <Label htmlFor="tech-three">Option three</Label>
                        </div>
                    </RadioGroup>
                </div>
                {/* {techStack.map((tech, index) => (
                    <Input
                        type="radio"
                        label={tech.title}
                        name="tech_stack"
                        value={tech.id}
                        checked={Number(data.tech_stack) === Number(tech.id)}
                        onChange={(e) => setData('tech_stack', e.target.value)}
                    />
                ))} */}
            </CardContent>
        </Card>
    );
}
