import TableFooter from '@/components/Common/Admin/TableFooter';
import TableHeader from '@/components/Common/Admin/TableHeader';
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
