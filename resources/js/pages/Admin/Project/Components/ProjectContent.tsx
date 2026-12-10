import TableFooter from '@/components/Common/table-footer';
import TableToolbar from '@/components/Common/table-toolbar';
import Pagination from '@/components/costum-pagination';
import { Card, CardContent } from '@/components/ui/card';
import ProjectTableContent from './ProjectTableContent';

export default function ProjectContent({ projects }) {
    return (
        <Card className="relative grid gap-5 text-xs">
            <CardContent className="space-y-4">
                <TableToolbar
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
