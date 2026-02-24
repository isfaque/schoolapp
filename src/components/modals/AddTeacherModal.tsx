import { ChevronDown, Upload } from 'lucide-react';

interface AddTeacherModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export const AddTeacherModal = ({ isOpen, onClose }: AddTeacherModalProps) => {
    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30 backdrop-blur-[1px] overflow-y-auto"
            onClick={onClose}
        >
            <div
                className="bg-white rounded w-full max-w-[840px] p-6 sm:p-10 md:p-[60px] relative shadow-lg my-auto"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex flex-col sm:flex-row justify-between items-start mb-8 gap-4">
                    <div>
                        <h2 className="text-2xl sm:text-[32px] font-semibold text-[#4A4A4A]">Add Teachers</h2>
                        <div className="mt-2 sm:mt-4 text-[#4A4A4A] text-[16px] font-medium">Manually</div>
                    </div>
                    <div className="w-full sm:w-[280px]">
                        <label className="text-[13px] text-[#A0A0A0] mb-1.5 block">Designation</label>
                        <input
                            type="text"
                            className="w-full h-[42px] border border-[#E0E0E0] rounded px-3 focus:outline-none focus:border-[#509CDB] text-[14px]"
                        />
                    </div>
                </div>

                <form className="flex flex-col gap-6">
                    <div>
                        <label className="text-[13px] text-[#A0A0A0] mb-1.5 block">Full Name</label>
                        <input
                            type="text"
                            className="w-full h-[42px] border border-[#E0E0E0] rounded px-3 focus:outline-none focus:border-[#509CDB] text-[14px]"
                        />
                    </div>

                    <div className="flex flex-col sm:flex-row gap-6 sm:items-end">
                        <div className="w-full sm:flex-[2]">
                            <label className="text-[13px] text-[#A0A0A0] mb-1.5 block">Email address</label>
                            <input
                                type="email"
                                className="w-full h-[42px] border border-[#E0E0E0] rounded px-3 focus:outline-none focus:border-[#509CDB] text-[14px]"
                            />
                        </div>
                        <div className="w-full sm:flex-[1] relative">
                            <select className="w-full h-[42px] border border-[#E0E0E0] rounded px-3 appearance-none focus:outline-none focus:border-[#509CDB] text-[14px] text-[#A0A0A0] bg-white cursor-pointer">
                                <option value="" disabled selected>Class</option>
                                <option>JSS 1</option>
                                <option>JSS 2</option>
                                <option>JSS 3</option>
                                <option>SS 1</option>
                                <option>SS 2</option>
                                <option>SS 3</option>
                            </select>
                            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#A0A0A0] pointer-events-none" />
                        </div>
                        <div className="w-full sm:flex-[1] relative">
                            <select className="w-full h-[42px] border border-[#E0E0E0] rounded px-3 appearance-none focus:outline-none focus:border-[#509CDB] text-[14px] text-[#A0A0A0] bg-white cursor-pointer">
                                <option value="" disabled selected>Gender</option>
                                <option>Male</option>
                                <option>Female</option>
                            </select>
                            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#A0A0A0] pointer-events-none" />
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-6">
                        <div className="w-full sm:flex-1">
                            <label className="text-[13px] text-[#A0A0A0] mb-1.5 block">Password</label>
                            <input
                                type="password"
                                className="w-full h-[42px] border border-[#E0E0E0] rounded px-3 focus:outline-none focus:border-[#509CDB] text-[14px]"
                            />
                        </div>
                        <div className="w-full sm:flex-1">
                            <label className="text-[13px] text-[#A0A0A0] mb-1.5 block">Phone number</label>
                            <input
                                type="text"
                                className="w-full h-[42px] border border-[#E0E0E0] rounded px-3 focus:outline-none focus:border-[#509CDB] text-[14px]"
                            />
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-6 sm:mt-1">
                        <div className="w-full sm:flex-1 relative">
                            <select className="w-full h-[42px] border border-[#E0E0E0] rounded px-3 appearance-none focus:outline-none focus:border-[#509CDB] text-[14px] text-[#A0A0A0] bg-white cursor-pointer">
                                <option value="" disabled selected>Subject</option>
                                <option>Mathematics</option>
                                <option>English</option>
                                <option>Physics</option>
                                <option>Chemistry</option>
                                <option>Biology</option>
                            </select>
                            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#A0A0A0] pointer-events-none" />
                        </div>
                        <div className="w-full sm:flex-1 relative">
                            <input
                                type="file"
                                id="profile-upload"
                                className="hidden"
                            />
                            <label
                                htmlFor="profile-upload"
                                className="w-full h-[42px] border border-[#E0E0E0] rounded px-3 flex items-center justify-between cursor-pointer focus:outline-none text-[14px] text-[#A0A0A0]"
                            >
                                <span>Profile Picture</span>
                                <Upload className="h-4 w-4 text-[#A0A0A0]" />
                            </label>
                        </div>
                    </div>

                    <div className="mt-8">
                        <button
                            type="button"
                            className="bg-[#EAEAEA] text-[#7A7A7A] hover:bg-[#D4D4D4] transition-colors font-semibold text-[13px] px-6 py-2.5 rounded"
                        >
                            Add Teacher
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};
