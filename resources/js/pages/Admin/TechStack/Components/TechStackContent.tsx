import TableFooter from '@/components/Common/table-footer';
import TableToolbar from '@/components/Common/table-toolbar';
import CostumPagination from '@/components/costum-pagination';
import { Card, CardContent } from '@/components/ui/card';
import TechStackTableContent from '../../Project/Components/TechStackTableContent';

export default function TechStackContent({ techStacks }) {
    return (
        <Card className="relative grid gap-5 text-xs">
            <CardContent className="space-y-4">
                <TableToolbar
                    addUrl={'/tech-stacks/create'}
                    title={'Tech Stacks'}
                />
                <TechStackTableContent techStacks={techStacks.data} />
                <TableFooter />
                <CostumPagination data={techStacks} />
            </CardContent>
        </Card>
    );
}
