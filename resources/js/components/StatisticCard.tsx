// import Card from '@/components/ui/costumCard';
import { Award } from 'lucide-react';
import React from 'react';
import { Card, CardContent, CardDescription, CardTitle } from './ui/card';

interface StatisticCardProps {
    total?: string;
    title?: string;
    description?: string;
    addUrl?: string;
    active?: boolean;
    onClick?: () => void;
    children?: React.ReactNode;
}

export default function StatisticCard({
    total,
    title,
    description,
    active = false,
    onClick,
    addUrl = '',
    children,
}: StatisticCardProps) {
    let pulseActive;
    return (
        <Card
            className="h-fit w-full"
            onClick={onClick}
        >
            <CardContent className="relative">
                <div className="absolute right-5">
                    <Award />
                </div>
                <CardTitle className="mb-4">Total {title}</CardTitle>
                <p className="text-4xl font-extrabold">{total}</p>
                <CardDescription className="text-xs font-semibold">
                    Jumlah {title} yang dikelola
                </CardDescription>
                {active && (
                    <div className="mt-4 border-t pt-2 text-xs font-semibold">
                        <div className="flex items-center gap-2 text-amber-500 italic">
                            <i className="bi bi-exclamation-triangle text-xl"></i>
                            <p>2 {title} perlu diperbarui</p>
                        </div>
                    </div>
                )}
            </CardContent>
            {/* <CardContent></CardContent> */}
        </Card>
        // <Card
        //     className={`flex origin-bottom cursor-pointer flex-col justify-between text-xs transition-transform duration-300 ${active && activeStyle}`}
        //     onClick={onClick}
        // >
        //     <div className="flex justify-between border-b-2 border-slate-950 pb-2">
        //         <div className="text-lg font-semibold">{title}</div>
        //         <Card className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-950 p-0">
        //             {pulseActive}
        //         </Card>
        //     </div>
        //     <div className="flex justify-between gap-2">
        //         <div className="flex items-end gap-2">
        //             <span className="text-4xl font-bold">{total}</span>
        //             <span className="text-">Total {title} </span>
        //         </div>
        //     </div>
        // </Card>
    );
}
