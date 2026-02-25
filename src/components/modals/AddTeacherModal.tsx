import { ChevronDown, Upload } from 'lucide-react';
import { useFormik } from 'formik';
import * as Yup from 'yup';

interface AddTeacherModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export const AddTeacherModal = ({ isOpen, onClose }: AddTeacherModalProps) => {
    const formik = useFormik({
        initialValues: {
            designation: '',
            fullName: '',
            email: '',
            class: '',
            gender: '',
            password: '',
            phone: '',
            subject: '',
            profilePicture: null as File | null,
        },
        validationSchema: Yup.object({
            designation: Yup.string().required('Designation is required'),
            fullName: Yup.string().required('Full Name is required'),
            email: Yup.string().email('Invalid email address').required('Email address is required'),
            class: Yup.string().required('Class is required'),
            gender: Yup.string().required('Gender is required'),
            password: Yup.string().required('Password is required'),
            phone: Yup.string().required('Phone number is required'),
            subject: Yup.string().required('Subject is required'),
            profilePicture: Yup.mixed().required('Profile Picture is required'),
        }),
        onSubmit: (values) => {
            console.log('Form submitted successfully:', values);
            formik.resetForm();
            onClose();
        },
    });

    const handleClose = () => {
        formik.resetForm();
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30 backdrop-blur-[1px] overflow-y-auto"
            onClick={handleClose}
        >
            <div
                className="bg-white rounded w-full max-w-[840px] p-6 sm:p-10 md:p-[60px] relative shadow-lg my-auto"
                onClick={(e) => e.stopPropagation()}
            >
                <form onSubmit={formik.handleSubmit} className="flex flex-col gap-6">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-2 gap-4">
                        <div className="mb-2 sm:mb-0">
                            <h2 className="text-2xl sm:text-[32px] font-semibold text-[#4A4A4A]">Add Teachers</h2>
                            <div className="mt-2 text-[#4A4A4A] text-[16px] font-medium">Manually</div>
                        </div>
                        <div className="w-full sm:w-[280px]">
                            <label className="text-[13px] text-[#A0A0A0] mb-1.5 block">Designation <span className="text-red-500">*</span></label>
                            <input
                                type="text"
                                name="designation"
                                value={formik.values.designation}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                className={`w-full h-[42px] border ${formik.touched.designation && formik.errors.designation ? 'border-red-500' : 'border-[#E0E0E0]'} rounded px-3 focus:outline-none focus:border-[#509CDB] text-[14px]`}
                            />
                            {formik.touched.designation && formik.errors.designation && (
                                <div className="text-red-500 text-xs mt-1">{formik.errors.designation as string}</div>
                            )}
                        </div>
                    </div>

                    <div>
                        <label className="text-[13px] text-[#A0A0A0] mb-1.5 block">Full Name <span className="text-red-500">*</span></label>
                        <input
                            type="text"
                            name="fullName"
                            value={formik.values.fullName}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            className={`w-full h-[42px] border ${formik.touched.fullName && formik.errors.fullName ? 'border-red-500' : 'border-[#E0E0E0]'} rounded px-3 focus:outline-none focus:border-[#509CDB] text-[14px]`}
                        />
                        {formik.touched.fullName && formik.errors.fullName && (
                            <div className="text-red-500 text-xs mt-1">{formik.errors.fullName as string}</div>
                        )}
                    </div>

                    <div className="flex flex-col sm:flex-row gap-6 sm:items-start">
                        <div className="w-full sm:flex-[2]">
                            <label className="text-[13px] text-[#A0A0A0] mb-1.5 block">Email address <span className="text-red-500">*</span></label>
                            <input
                                type="email"
                                name="email"
                                value={formik.values.email}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                className={`w-full h-[42px] border ${formik.touched.email && formik.errors.email ? 'border-red-500' : 'border-[#E0E0E0]'} rounded px-3 focus:outline-none focus:border-[#509CDB] text-[14px]`}
                            />
                            {formik.touched.email && formik.errors.email && (
                                <div className="text-red-500 text-xs mt-1">{formik.errors.email as string}</div>
                            )}
                        </div>
                        <div className="w-full sm:flex-[1]">
                            <label className="text-[13px] text-[#A0A0A0] mb-1.5 block">Class <span className="text-red-500">*</span></label>
                            <div className="relative">
                                <select
                                    name="class"
                                    value={formik.values.class}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    className={`w-full h-[42px] border ${formik.touched.class && formik.errors.class ? 'border-red-500' : 'border-[#E0E0E0]'} rounded px-3 appearance-none focus:outline-none focus:border-[#509CDB] text-[14px] ${formik.values.class ? 'text-[#4A4A4A]' : 'text-[#A0A0A0]'} bg-white cursor-pointer`}
                                >
                                    <option value="" disabled hidden>Class</option>
                                    <option value="JSS 1">JSS 1</option>
                                    <option value="JSS 2">JSS 2</option>
                                    <option value="JSS 3">JSS 3</option>
                                    <option value="SS 1">SS 1</option>
                                    <option value="SS 2">SS 2</option>
                                    <option value="SS 3">SS 3</option>
                                </select>
                                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#A0A0A0] pointer-events-none" />
                            </div>
                            {formik.touched.class && formik.errors.class && (
                                <div className="text-red-500 text-xs mt-1">{formik.errors.class as string}</div>
                            )}
                        </div>
                        <div className="w-full sm:flex-[1]">
                            <label className="text-[13px] text-[#A0A0A0] mb-1.5 block">Gender <span className="text-red-500">*</span></label>
                            <div className="relative">
                                <select
                                    name="gender"
                                    value={formik.values.gender}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    className={`w-full h-[42px] border ${formik.touched.gender && formik.errors.gender ? 'border-red-500' : 'border-[#E0E0E0]'} rounded px-3 appearance-none focus:outline-none focus:border-[#509CDB] text-[14px] ${formik.values.gender ? 'text-[#4A4A4A]' : 'text-[#A0A0A0]'} bg-white cursor-pointer`}
                                >
                                    <option value="" disabled hidden>Gender</option>
                                    <option value="Male">Male</option>
                                    <option value="Female">Female</option>
                                </select>
                                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#A0A0A0] pointer-events-none" />
                            </div>
                            {formik.touched.gender && formik.errors.gender && (
                                <div className="text-red-500 text-xs mt-1">{formik.errors.gender as string}</div>
                            )}
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-6">
                        <div className="w-full sm:flex-1">
                            <label className="text-[13px] text-[#A0A0A0] mb-1.5 block">Password <span className="text-red-500">*</span></label>
                            <input
                                type="password"
                                name="password"
                                value={formik.values.password}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                className={`w-full h-[42px] border ${formik.touched.password && formik.errors.password ? 'border-red-500' : 'border-[#E0E0E0]'} rounded px-3 focus:outline-none focus:border-[#509CDB] text-[14px]`}
                            />
                            {formik.touched.password && formik.errors.password && (
                                <div className="text-red-500 text-xs mt-1">{formik.errors.password as string}</div>
                            )}
                        </div>
                        <div className="w-full sm:flex-1">
                            <label className="text-[13px] text-[#A0A0A0] mb-1.5 block">Phone number <span className="text-red-500">*</span></label>
                            <input
                                type="text"
                                name="phone"
                                value={formik.values.phone}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                className={`w-full h-[42px] border ${formik.touched.phone && formik.errors.phone ? 'border-red-500' : 'border-[#E0E0E0]'} rounded px-3 focus:outline-none focus:border-[#509CDB] text-[14px]`}
                            />
                            {formik.touched.phone && formik.errors.phone && (
                                <div className="text-red-500 text-xs mt-1">{formik.errors.phone as string}</div>
                            )}
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-6">
                        <div className="w-full sm:flex-1">
                            <label className="text-[13px] text-[#A0A0A0] mb-1.5 block">Subject <span className="text-red-500">*</span></label>
                            <div className="relative">
                                <select
                                    name="subject"
                                    value={formik.values.subject}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    className={`w-full h-[42px] border ${formik.touched.subject && formik.errors.subject ? 'border-red-500' : 'border-[#E0E0E0]'} rounded px-3 appearance-none focus:outline-none focus:border-[#509CDB] text-[14px] ${formik.values.subject ? 'text-[#4A4A4A]' : 'text-[#A0A0A0]'} bg-white cursor-pointer`}
                                >
                                    <option value="" disabled hidden>Subject</option>
                                    <option value="Mathematics">Mathematics</option>
                                    <option value="English">English</option>
                                    <option value="Physics">Physics</option>
                                    <option value="Chemistry">Chemistry</option>
                                    <option value="Biology">Biology</option>
                                </select>
                                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#A0A0A0] pointer-events-none" />
                            </div>
                            {formik.touched.subject && formik.errors.subject && (
                                <div className="text-red-500 text-xs mt-1">{formik.errors.subject as string}</div>
                            )}
                        </div>
                        <div className="w-full sm:flex-1">
                            <label className="text-[13px] text-[#A0A0A0] mb-1.5 block">Profile Picture <span className="text-red-500">*</span></label>
                            <div className="relative">
                                <input
                                    type="file"
                                    id="profile-upload"
                                    accept="image/*"
                                    className="hidden"
                                    onChange={(event) => {
                                        const file = event.currentTarget.files?.[0];
                                        if (file) {
                                            if (file.type.startsWith('image/')) {
                                                formik.setFieldValue("profilePicture", file);
                                            } else {
                                                formik.setFieldError("profilePicture", "Only image files are allowed");
                                            }
                                        }
                                    }}
                                    onBlur={() => formik.setFieldTouched("profilePicture", true)}
                                />
                                <label
                                    htmlFor="profile-upload"
                                    className={`w-full h-[42px] border ${formik.touched.profilePicture && formik.errors.profilePicture ? 'border-red-500' : 'border-[#E0E0E0]'} rounded px-3 flex items-center justify-between cursor-pointer focus:outline-none text-[14px] ${formik.values.profilePicture ? 'text-[#4A4A4A]' : 'text-[#A0A0A0]'}`}
                                >
                                    <span className="truncate pr-2">{formik.values.profilePicture ? formik.values.profilePicture.name : 'Profile Picture'}</span>
                                    <Upload className="h-4 w-4 shrink-0 text-[#A0A0A0]" />
                                </label>
                            </div>
                            {formik.touched.profilePicture && formik.errors.profilePicture && (
                                <div className="text-red-500 text-xs mt-1">{formik.errors.profilePicture as string}</div>
                            )}
                        </div>
                    </div>

                    <div className="mt-8">
                        <button
                            type="submit"
                            className="bg-[#2D88D4] text-white hover:bg-[#2573b5] transition-colors font-semibold text-[13px] px-6 py-2.5 rounded"
                        >
                            Add Teacher
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};
