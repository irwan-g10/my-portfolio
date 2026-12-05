import TableFooter from '@/components/Common/Admin/TableFooter';
import TableHeader from '@/components/Common/Admin/TableHeader';
import Pagination from '@/components/costum-pagination';
import { Card, CardContent } from '@/components/ui/card';
import SkillTable from './SkillTable';

export default function SkillContent({ skills }) {
    return (
        <Card>
            <CardContent className="space-y-5">
                <TableHeader
                    addUrl={'/skills/create'}
                    title={'Skill'}
                />
                <SkillTable skills={skills.data} />
                <TableFooter />
                <Pagination data={skills} />
            </CardContent>
        </Card>
    );
}
