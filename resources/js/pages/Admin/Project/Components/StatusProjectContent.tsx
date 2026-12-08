import TableHeader from '@/components/Common/Admin/table-toolbar';
import TableFooter from '@/components/Common/table-footer';
import Pagination from '@/components/costum-pagination';
import Card from '@/components/ui/costumCard';
import StatusProjectTableContent from './StatusProjectTableContent';

export default function StatusProjectContent({ statusProjects }) {
    // console.log(statusProjects);
    return (
        <Card className="relative grid gap-5 text-xs">
            <TableHeader
                addUrl="/status-projects/create"
                title={'Status'}
            />
            <StatusProjectTableContent statusProjects={statusProjects.data} />
            <TableFooter />
            <Pagination data={statusProjects} />
        </Card>
    );
}
