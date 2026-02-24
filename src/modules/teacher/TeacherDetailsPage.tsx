import { useLocation, useNavigate } from 'react-router-dom';
import { TeacherDetails } from '@/components/details/TeacherDetails';
import type { Teacher } from '@/modules/teacher/Teachers';
import { ArrowLeft } from 'lucide-react';
import { useEffect } from 'react';

export const TeacherDetailsPage = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const teacher = location.state?.teacher as Teacher | undefined;

    useEffect(() => {
        if (!teacher) {
            navigate('/dashboard/teachers', { replace: true });
        }
    }, [teacher, navigate]);

    if (!teacher) {
        return null;
    }

    return (
        <div className="flex flex-col h-full bg-[#fcfcfc] w-full overflow-hidden">
            <div className="px-6 pt-4 pb-4 w-full h-full overflow-y-auto">
                <div className="mb-4 shrink-0">
                    <button
                        onClick={() => navigate('/dashboard/teachers')}
                        className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back to Teachers
                    </button>
                </div>
                <TeacherDetails teacher={teacher} />
            </div>
        </div>
    );
};
