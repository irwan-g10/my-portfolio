import SkillTable from '@/components/Common/skill-table';
import TableFooter from '@/components/Common/table-footer';
import TableToolbar from '@/components/Common/table-toolbar';
import Pagination from '@/components/costum-pagination';
import { Card, CardContent } from '@/components/ui/card';

export default function SkillContent({ skills }) {
    return (
        <Card>
            <CardContent className="space-y-5">
                <TableToolbar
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
