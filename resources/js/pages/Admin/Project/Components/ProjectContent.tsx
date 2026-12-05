import TableFooter from '@/components/Common/Admin/TableFooter';
import TableHeader from '@/components/Common/Admin/TableHeader';
import Pagination from '@/components/costum-pagination';
import Card from '@/components/ui/costumCard';
import Dropdown from '@/components/ui/Dropdown';
import ProjectTableContent from './ProjectTableContent';

export default function ProjectContent({ projects }) {
    return (
        <Card className="relative grid gap-5 text-xs">
            <TableHeader
                addUrl={'/projects/create'}
                title={'Project'}
            />
            <ProjectTableContent data={projects.data} />
            <TableFooter>
                <Dropdown label={'Tech Stack'} />
                <Dropdown label={'Status'} />
            </TableFooter>
            <Pagination data={projects} />
        </Card>
    );
}
