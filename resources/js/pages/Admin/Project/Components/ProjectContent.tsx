import TableFooter from '@/components/Common/Admin/TableFooter';
import TableHeader from '@/components/Common/Admin/TableHeader';
import Pagination from '@/components/costum-pagination';
import { Card, CardContent } from '@/components/ui/card';
import ProjectTableContent from './ProjectTableContent';

export default function ProjectContent({ projects }) {
    return (
        <Card className="relative grid gap-5 text-xs">
            <CardContent className="space-y-4">
                <TableHeader
                    addUrl={'/projects/create'}
                    title={'Project'}
                />
                <ProjectTableContent data={projects.data} />
                <TableFooter />
                <Pagination data={projects} />
            </CardContent>
        </Card>
    );
}
