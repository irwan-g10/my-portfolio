import TableFooter from '@/components/Common/Admin/TableFooter';
import TableHeader from '@/components/Common/Admin/TableHeader';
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
