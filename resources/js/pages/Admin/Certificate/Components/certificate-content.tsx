import TableFooter from '@/components/Common/Admin/TableFooter';
import TableHeader from '@/components/Common/Admin/TableHeader';
import { Card, CardContent } from '@/components/ui/card';

export default function CertificateContent() {
    return (
        <Card className="relative grid gap-5 text-xs">
            <CardContent>
                <TableHeader
                    addUrl={'/projects/create'}
                    title={'Project'}
                />
                {/* <ProjectTableContent data={[]} /> */}
                <TableFooter />
                {/* <CostumPagination data={[]} /> */}
            </CardContent>
        </Card>
    );
}
