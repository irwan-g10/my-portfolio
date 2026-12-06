import CustomInput from '@/components/ui/custom-input';
import FormLayout from '../../Project/Components/FormLayout';

export default function MainJourneyForm() {
    return (
        <FormLayout addForm={false}>
            <div className="grid grid-cols-2 gap-2">
                <CustomInput
                    label="Nama Perusahaan / Instansi"
                    icon={<i className="bi bi-building"></i>}
                />
                <CustomInput
                    label="Posisi / Jabatan"
                    icon={<i className="bi bi-briefcase"></i>}
                />
            </div>
            <div className="grid grid-cols-2 gap-2">
                <CustomInput
                    label="Jenis Pengalaman"
                    icon={<i className="bi bi-briefcase"></i>}
                />
                <CustomInput
                    label="Lokasi"
                    icon={<i className="bi bi-geo-alt"></i>}
                />
            </div>
            <div className="grid grid-cols-3 gap-2">
                <CustomInput
                    label="Mulai Bekerja"
                    type="date"
                    // value={data.title}
                    icon={<i className="bi bi-calendar2-date"></i>}
                    // onChange={(e) => setData('title', e.target.value)}
                />
                <CustomInput
                    label="Akhir Bekerja"
                    type="date"
                    // value={data.title}
                    icon={<i className="bi bi-calendar2-date"></i>}
                    // onChange={(e) => setData('title', e.target.value)}
                />
                <div className="flex items-end">
                    <CustomInput
                        label="Masih Aktif di posisi ini"
                        type="checkbox"
                    />
                </div>
            </div>
            <CustomInput
                label="Deskripsi Pengalaman"
                type="textarea"
            />
        </FormLayout>
    );
}
