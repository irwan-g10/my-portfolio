import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import CustomInput from '@/components/ui/custom-input';
import { useState } from 'react';

export default function FeatureProjectForm({ data, setData }) {
    const [features, setFeatures] = useState([]);

    // console.log(data.features)

    const [inputValue, setInputValue] = useState('');
    const handleCreateFeatures = (e: React.FormEvent) => {
        e.preventDefault();
        if (!inputValue.trim()) return;
        const newFeature = [...data.features, inputValue];
        setData('features', newFeature);
        setInputValue('');
        // console.log(data?.features);
    };

    return (
        <Card>
            <CardContent className="space-y-4">
                <div className="flex-1 font-bold whitespace-nowrap">
                    Features
                </div>
                <div className="flex flex-wrap justify-end gap-2 text-[9px]">
                    {data.features &&
                        data.features.map((value, index) => (
                            <div
                                className="flex items-center justify-between gap-2 rounded border-2 border-blue-500/20 bg-blue-500/10 p-1 px-2 font-semibold"
                                key={value.id}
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
                        <CustomInput
                            placeholder={'tambah data Fitur Proyek'}
                            value={inputValue}
                            onChange={(e: any) => setInputValue(e.target.value)}
                            // icon={<i className="bi bi-stars"></i>}
                        />
                    </div>
                    <div>
                        <Button
                            type="button"
                            className="text-xs"
                            // icon={<i className="bi bi-node-plus"></i>}
                            onClick={handleCreateFeatures}
                        >
                            Tambah
                        </Button>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
