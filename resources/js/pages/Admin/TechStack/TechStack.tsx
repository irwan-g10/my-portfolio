import StatisticCard from '@/components/StatisticCard';
import AdminLayout from '@/layouts/admin-layout';
import TechStackContent from './Components/TechStackContent';

export default function TechStack({ techStacks }) {
    // console.log(techStacks);
    console.log(techStacks);
    return (
        <AdminLayout title="Tech Stack">
            <div className="space-y-4">
                <StatisticCard
                    title="Tech Stack"
                    total={techStacks?.total.toString()}
                />
                {/* <div>
                </div>
                */}
                <TechStackContent techStacks={techStacks} />
            </div>
        </AdminLayout>
    );
}
