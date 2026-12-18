import AdminLayout from '@/layouts/admin-layout';
import { useForm } from '@inertiajs/react';
import FeatureProjectForm from './Components/FeatureProjectForm';
import FooterProjectForm from './Components/FooterProjectForm';
import GaleryProjectForm from './Components/GaleryProjectForm';
import MainProjectForm from './Components/MainProjectForm';
import SkillProjectForm from './Components/SkillProjectForm';
import StatusProjectForm from './Components/StatusProjectForm';
import TechStackProjectForm from './Components/TechStackProjectForm';
import ThumbnailProjectForm from './Components/ThumbnailProjectForm';

export default function Create({ skills, statusProject, techStack }) {
    // console.log(statusProject);
    const { data, setData, post, processing, errors, reset } = useForm({
        title: '',
        role: '',
        created_date: '',
        contributor: '',
        label: '',
        description: '',
        is_featured: false,
        demo_url: '',
        github_url: '',
        status_project_id: '',
        tech_stack_id: '',
        features: [] as string[],
        skills: [] as string[],
        thumbnail: '',
        galleries: [] as string[],
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/projects', {
            onSuccess: () => reset(),
            onError: (errors) => console.log(errors),
        });
        // console.log(data);
    };
    return (
        <AdminLayout title="Tambah Data Project">
            <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="flex flex-1 flex-col gap-2">
                        <MainProjectForm
                            data={data}
                            setData={setData}
                        />
                        <StatusProjectForm
                            statusProject={statusProject}
                            data={data}
                            setData={setData}
                        />

                        <TechStackProjectForm
                            techStack={techStack}
                            data={data}
                            setData={setData}
                        />
                    </div>
                    <div className="flex flex-1 flex-col gap-2">
                        <FeatureProjectForm
                            data={data}
                            setData={setData}
                        />
                        <SkillProjectForm
                            skills={skills}
                            data={data}
                            setData={setData}
                        />
                        <ThumbnailProjectForm
                            data={data}
                            setData={setData}
                        />

                        <GaleryProjectForm
                            data={data}
                            setData={setData}
                        />
                    </div>
                </div>
                <FooterProjectForm />
            </form>
        </AdminLayout>
    );
}
