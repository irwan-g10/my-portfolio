import { Card, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

export default function StatusProjectForm({ data, setData, statusProject }) {
    return (
        <Card title="Status Project">
            <CardContent className="">
                <div className="space-y-4">
                    <Label className="font-bold whitespace-nowrap">
                        Status Project
                    </Label>
                    <RadioGroup className="flex flex-wrap">
                        <div className="flex items-center gap-3">
                            <RadioGroupItem
                                value="option-one"
                                id="option-one"
                            />
                            <Label htmlFor="option-one">Option One</Label>
                        </div>

                        <div className="flex items-center gap-3">
                            <RadioGroupItem
                                value="option-two"
                                id="option-two"
                            />
                            <Label htmlFor="option-two">Option Two</Label>
                        </div>
                        <div className="flex items-center gap-3">
                            <RadioGroupItem
                                value="option-three"
                                id="option-three"
                            />
                            <Label htmlFor="option-three">Option three</Label>
                        </div>
                    </RadioGroup>
                </div>
                {/* {statusProject.map((stat, index) => (
                    <Input
                        type="radio"
                        label={stat.status}
                        name="status"
                        value={stat.id}
                        checked={Number(data.status) === Number(stat.id)}
                        onChange={(e) => setData('status', e.target.value)}
                    />
                ))} */}
                {/* <label className="flex flex-col items-center gap-2 rounded-lg border-2 border-emerald-500/50 bg-slate-950 p-2 hover:bg-emerald-500/10 has-[:checked]:border-emerald-500 has-[:checked]:bg-emerald-500/10">
                    <input
                        type="radio"
                        name="status"
                        value={'Selesai'}
                        checked={data.status === 'Selesai'}
                        onChange={(e) => setData('status', e.target.value)}
                        className="mt-3 h-4 w-4 cursor-pointer rounded-full border-2 border-emerald-500/50 bg-slate-900 checked:border-emerald-500 checked:bg-emerald-500"
                    />
                    Selesai
                </label> */}
                {/* <label className="flex flex-col items-center gap-2 rounded-lg border-2 border-amber-500/50 bg-slate-950 p-2 hover:bg-amber-500/10 has-[:checked]:border-amber-500 has-[:checked]:bg-amber-500/10">
                    <input
                        type="radio"
                        name="status"
                        checked={data.status === 'Dalam Proses'}
                        value={'Dalam Proses'}
                        onChange={(e) => setData('status', e.target.value)}
                        className="mt-3 h-4 w-4 cursor-pointer rounded-full border-2 border-amber-500/50 bg-slate-900 checked:border-amber-500 checked:bg-amber-500"
                    />
                    Dalam Proses
                </label>
                <label className="flex flex-col items-center gap-2 rounded-lg border-2 border-indigo-500/50 bg-slate-950 p-2 hover:bg-indigo-500/10 has-[:checked]:border-indigo-500 has-[:checked]:bg-indigo-500/10">
                    <input
                        type="radio"
                        name="status"
                        value={'Tertunda'}
                        checked={data.status === 'Tertunda'}
                        onChange={(e) => setData('status', e.target.value)}
                        className="mt-3 h-4 w-4 cursor-pointer rounded-full border-2 border-indigo-500/50 bg-slate-900 checked:border-indigo-500 checked:bg-indigo-500"
                    />
                    Tertunda
                </label> */}
            </CardContent>
        </Card>
    );
}
