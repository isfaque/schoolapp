import { Mail, GraduationCap, Phone } from 'lucide-react';

export interface StudentDetails {
    id: number;
    name: string;
    studentId: string;
    email: string;
    class: string;
    gender: string;
    image: string;
    age: number;
}

interface StudentDetailsPanelProps {
    student: StudentDetails;
    onClose?: () => void;
}

export const StudentDetailsPanel = ({ student, onClose }: StudentDetailsPanelProps) => {

    return (
        <div className="w-full h-full bg-white flex flex-col p-8 pt-10 border-l border-gray-100 items-center overflow-y-auto relative">
            {/* Close button for desktop (optional context, but uses the prop) */}
            {onClose && (
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
                >
                    ✕
                </button>
            )}
            {/* ID Header */}
            <div className="w-full text-center mb-6">
                <span className="text-gray-700 font-bold text-lg">{student.studentId}</span>
            </div>

            {/* Profile Picture */}
            <div className="relative mb-6">
                <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-gray-100">
                    {/* fallback image mechanism if the dummyjson image fails */}
                    <img
                        src={student.image}
                        alt={student.name}
                        className="w-full h-full object-cover"
                    />
                </div>
            </div>

            {/* Name & Subtitle */}
            <div className="text-center mb-8">
                <h2 className="text-xl font-bold text-gray-800 mb-1">{student.name}</h2>
                <p className="text-sm text-gray-400 font-medium">Science student</p>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 mb-16">
                <button className="h-10 w-10 bg-gray-50 hover:bg-gray-100 flex items-center justify-center rounded-md text-gray-400 transition-colors">
                    <GraduationCap className="h-5 w-5" />
                </button>
                <button className="h-10 w-10 bg-gray-50 hover:bg-gray-100 flex items-center justify-center rounded-md text-gray-400 transition-colors">
                    <Phone className="h-5 w-5" />
                </button>
                <button
                    className="h-10 w-10 bg-gray-50 hover:bg-gray-100 flex items-center justify-center rounded-md text-gray-400 transition-colors"
                    onClick={() => window.location.href = `mailto:${student.email}`}
                >
                    <Mail className="h-5 w-5" />
                </button>
            </div>

            {/* About Section */}
            <div className="w-full text-left">
                <h3 className="text-sm font-bold text-gray-800 mb-4">About</h3>
                <p className="text-sm text-gray-400 mb-8 leading-relaxed">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                </p>

                <div className="flex w-full mb-8">
                    <div className="flex-1">
                        <p className="text-xs font-bold text-gray-800 mb-1">Age</p>
                        <p className="text-sm text-gray-400">{student.age}</p>
                    </div>
                    <div className="flex-1">
                        <p className="text-xs font-bold text-gray-800 mb-1">Gender</p>
                        <p className="text-sm text-gray-400">{student.gender}</p>
                    </div>
                </div>

                {/* People from the same class - dummy section for UI perfection */}
                <div className="w-full">
                    <p className="text-xs font-bold text-gray-800 mb-3">People from the same class</p>
                    <div className="flex items-center">
                        <div className="flex -space-x-2">
                            {/* Quick dummy avatars */}
                            {[1, 2, 3, 4, 5].map((i) => (
                                <img
                                    key={i}
                                    className="inline-block h-8 w-8 rounded-full ring-2 ring-white"
                                    src={`https://dummyjson.com/icon/user${i}/128`}
                                    alt=""
                                />
                            ))}
                        </div>
                        <span className="text-[10px] text-[#509CDB] font-bold ml-3">+12 more</span>
                    </div>
                </div>
            </div>
        </div>
    );
};
