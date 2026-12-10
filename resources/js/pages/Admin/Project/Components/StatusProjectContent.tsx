import TableFooter from '@/components/Common/table-footer';
import TableToolbar from '@/components/Common/table-toolbar';
import Pagination from '@/components/costum-pagination';
import { Card, CardContent } from '@/components/ui/card';
import StatusProjectTableContent from './StatusProjectTableContent';

export default function StatusProjectContent({ statusProjects }) {
    // console.log(statusProjects);
    return (
        <Card className="relative grid gap-5 text-xs">
            <CardContent className="space-y-4">
                <TableToolbar
                    addUrl="/status-projects/create"
                    title={'Status'}
                />
                <StatusProjectTableContent
                    statusProjects={statusProjects.data}
                />
                <TableFooter />
                <Pagination data={statusProjects} />
            </CardContent>
        </Card>
    );
}
