import NavbarMain from '@/components/Navigation/NavbarMain';
import SectionTitle from '@/components/ui/SectionTitle';
import { ReactNode } from 'react';

interface AdminLayoutProps {
    children: ReactNode;
    title?: string;
}
export default function AdminLayout({ children, title }: AdminLayoutProps) {
    return (
        <>
            <div className="relative overflow-hidden bg-slate-50">
                <div className="relative z-50 grid h-screen w-screen grid-cols-20">
                    <div className="col-span-6">
                        <NavbarMain />
                    </div>
                    <div className="relative col-span-14 overflow-auto p-10">
                        <SectionTitle title={title} />
                        {children}
                    </div>
                </div>
            </div>
        </>
    );
}
