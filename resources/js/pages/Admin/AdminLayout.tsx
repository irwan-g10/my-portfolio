import NavbarMain from '@/components/Navigation/NavbarMain';
import SectionTitle from '@/components/ui/SectionTitle';
import { usePage } from '@inertiajs/react';
interface AdminLayoutProps {
    children?: React.ReactNode;
    title?: string;
}

export default function AdminLayout({ children, title }: AdminLayoutProps) {
    const { url } = usePage();
    const currentSegment = url.split('/').filter(Boolean).pop();
    // console.log(currentSegment);
    return (
        <>
            <div className="relative overflow-hidden bg-slate-950 text-slate-100">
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
