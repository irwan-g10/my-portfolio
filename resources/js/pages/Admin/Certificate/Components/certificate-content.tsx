import TableHeader from '@/components/Common/Admin/table-toolbar';
import TableFooter from '@/components/Common/table-footer';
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
