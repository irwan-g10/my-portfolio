import StatisticCard from '@/components/StatisticCard';
import AdminLayout from '@/layouts/admin-layout';
import CertificateContent from './Components/certificate-content';

interface Certificate {}

export default function Certificate() {
    return (
        <AdminLayout title="Certificate">
            <div className="space-y-4">
                <StatisticCard
                    key={'certificate'}
                    title={'Certificate'}
                    total={'20'}
                    active
                />
                <CertificateContent />
            </div>
        </AdminLayout>
    );
}
