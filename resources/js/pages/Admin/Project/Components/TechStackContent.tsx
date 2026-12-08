import TableHeader from '@/components/Common/Admin/table-toolbar';
import TableFooter from '@/components/Common/table-footer';
import Pagination from '@/components/costum-pagination';
import Card from '@/components/ui/costumCard';
import TechStackTableContent from './TechStackTableContent';

export default function TechStackContent({ techStacks }) {
    return (
        <Card className="relative grid gap-5 text-xs">
            <TableHeader
                addUrl="/tech-stacks/create"
                title={'Tech Stack'}
            />
            <TechStackTableContent techStacks={techStacks.data} />
            <TableFooter />
            <Pagination data={techStacks} />
        </Card>
    );
}
