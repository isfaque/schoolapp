import { GraduationCap, Phone, Mail } from 'lucide-react';
import type { Teacher } from '@/modules/teacher/Teachers';

interface TeacherDetailsProps {
    teacher: Teacher;
}

export const TeacherDetails = ({ teacher }: TeacherDetailsProps) => {
    // Dummy similar teachers images to match the screenshot
    const similarTeachers = [
        "https://i.pravatar.cc/150?img=1",
        "https://i.pravatar.cc/150?img=2",
        "https://i.pravatar.cc/150?img=3",
        "https://i.pravatar.cc/150?img=4",
        "https://i.pravatar.cc/150?img=5"
    ];

    return (
        <div className="flex flex-col md:flex-row mt-8 mx-auto max-w-5xl gap-12 md:gap-24 items-center md:items-start justify-center relative min-h-[400px]">
            {/* Left Section container */}
            <div className="flex flex-col items-center flex-1 w-full max-w-[320px]">
                {/* Avatar */}
                <div className="w-[280px] h-[280px] rounded-full overflow-hidden mb-6 border-[6px] border-white shadow-sm">
                    <img
                        src={teacher.image}
                        alt={teacher.name}
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* Name & Title */}
                <h2 className="text-[22px] font-bold text-[#1A1A1A] mb-1">{teacher.name}</h2>
                <p className="text-[#A0A0A0] text-[15px] font-medium mb-8">
                    {teacher.subject} teacher
                </p>

                {/* Action Icons */}
                <div className="flex items-center gap-4">
                    <button className="w-12 h-12 rounded-lg bg-[#F5F6F8] flex items-center justify-center hover:bg-[#E5E7EB] transition-colors">
                        <GraduationCap className="h-[22px] w-[22px] text-[#A0A0A0]" strokeWidth={1.5} />
                    </button>
                    <button className="w-12 h-12 rounded-lg bg-[#F5F6F8] flex items-center justify-center hover:bg-[#E5E7EB] transition-colors">
                        <Phone className="h-[20px] w-[20px] text-[#A0A0A0]" strokeWidth={1.5} />
                    </button>
                    <a
                        href={`mailto:${teacher.email}`}
                        className="w-12 h-12 rounded-lg bg-[#F5F6F8] flex items-center justify-center hover:bg-[#E5E7EB] transition-colors"
                    >
                        <Mail className="h-[20px] w-[20px] text-[#A0A0A0]" strokeWidth={1.5} />
                    </a>
                </div>
            </div>

            {/* Right Section container */}
            <div className="flex flex-col flex-1 w-full max-w-[480px] pt-8">
                {/* About */}
                <div className="mb-10">
                    <h3 className="text-[17px] font-bold text-[#1A1A1A] mb-4">About</h3>
                    <p className="text-[#A0A0A0] text-[15px] leading-relaxed">
                        Nulla Lorem mollit cupidatat irure. Laborum magna nulla duis ullamco cillum dolor. Voluptate exercitation incididunt aliquip deserunt reprehenderit elit laborum. Nulla Lorem mollit cupidatat irure. Laborum magna nulla duis ullamco cillum dolor. Voluptate exercitation incididunt aliquip deserunt reprehenderit elit laborum.
                    </p>
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-2 gap-x-12 mb-10">
                    <div>
                        <h4 className="text-[14px] font-bold text-[#1A1A1A] mb-2">Age</h4>
                        <p className="text-[#A0A0A0] text-[15px]">34</p>
                    </div>
                    <div>
                        <h4 className="text-[14px] font-bold text-[#1A1A1A] mb-2">Gender</h4>
                        <p className="text-[#A0A0A0] text-[15px]">{teacher.gender}</p>
                    </div>
                </div>

                {/* Similar Teachers */}
                <div>
                    <h4 className="text-[14px] font-bold text-[#1A1A1A] mb-4">Teachers from the same class</h4>
                    <div className="flex items-center">
                        <div className="flex -space-x-3">
                            {similarTeachers.map((src, idx) => (
                                <img
                                    key={idx}
                                    src={src}
                                    className="w-10 h-10 rounded-full border-2 border-white object-cover"
                                    alt={`Similar teacher ${idx + 1}`}
                                />
                            ))}
                        </div>
                        <span className="text-[#509CDB] text-[12px] font-semibold ml-3 cursor-pointer hover:underline">
                            +12 more
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
};
