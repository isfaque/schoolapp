
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { cn } from '@/utils/cn';
import { Eye, EyeOff, Check } from 'lucide-react';

export const Signup = () => {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const step1ValidationSchema = Yup.object({
        adminName: Yup.string().required('Name of admin is required'),
        schoolName: Yup.string().required('Name of school is required'),
        email: Yup.string().email('Invalid email address').required('School email is required'),
    });

    const step2ValidationSchema = Yup.object({
        password: Yup.string().min(8, 'Must be at least 8 characters').required('Password is required'),
        confirmPassword: Yup.string()
            .oneOf([Yup.ref('password')], 'Passwords must match')
            .required('Confirm password is required'),
    });

    const formik = useFormik({
        initialValues: {
            adminName: '',
            schoolName: '',
            email: '',
            password: '',
            confirmPassword: '',
        },
        validationSchema: step === 1 ? step1ValidationSchema : step2ValidationSchema,
        onSubmit: (values, helpers) => {
            if (step === 1) {
                setStep(2);
                helpers.setTouched({});
            } else {
                localStorage.setItem('adminName', values.adminName);
                localStorage.setItem('schoolName', values.schoolName);
                localStorage.setItem('email', values.email);
                localStorage.setItem('password', values.password);
                localStorage.setItem('isLoggedIn', 'false');
                navigate('/login');
            }
        },
    });

    return (
        <div className="flex min-h-screen flex-col items-center justify-between bg-gray-50 dark:bg-gray-900 pb-10">

            {/* Main Content Area */}
            <div className="flex flex-1 w-full flex-col items-center justify-center px-4 mt-10">

                {/* Dynamic Header */}
                <h1 className="mb-12 text-2xl font-bold text-gray-700 dark:text-gray-200 md:text-3xl text-center px-2">
                    {step === 1 && 'Welcome, create your school account'}
                    {step === 2 && 'Udemy school, Choose your password'}
                </h1>

                {/* Form Card */}
                <form onSubmit={formik.handleSubmit} className="w-full max-w-[500px] rounded-xl bg-white p-12 shadow-sm dark:bg-gray-800">

                    {step === 1 && (
                        <div className="space-y-6">
                            <div className="text-center mb-10">
                                <p className="text-lg text-gray-600 dark:text-gray-400 font-medium">
                                    It is our great pleasure to have
                                    <br />
                                    you on board!
                                </p>
                            </div>
                            <div className="space-y-4">
                                <Input
                                    id="adminName"
                                    name="adminName"
                                    placeholder="Enter the name of admin"
                                    value={formik.values.adminName}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    className="h-12"
                                    error={formik.touched.adminName && formik.errors.adminName ? formik.errors.adminName : ''}
                                />
                                <Input
                                    id="schoolName"
                                    name="schoolName"
                                    placeholder="Enter the name of school"
                                    value={formik.values.schoolName}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    className="h-12"
                                    error={formik.touched.schoolName && formik.errors.schoolName ? formik.errors.schoolName : ''}
                                />
                                <Input
                                    id="email"
                                    name="email"
                                    placeholder="Enter the school email"
                                    value={formik.values.email}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    className="h-12"
                                    error={formik.touched.email && formik.errors.email ? formik.errors.email : ''}
                                />
                            </div>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="space-y-6">
                            <div className="space-y-4 pt-4">
                                <div className="relative">
                                    <Input
                                        id="password"
                                        name="password"
                                        label="Choose a password"
                                        type={showPassword ? 'text' : 'password'}
                                        placeholder="••••••••"
                                        value={formik.values.password}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        className="h-12 pr-10"
                                        error={formik.touched.password && formik.errors.password ? formik.errors.password : ''}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className={cn(
                                            "absolute right-3 text-gray-400 hover:text-gray-600 top-9"
                                        )}
                                    >
                                        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                    </button>
                                </div>
                                <div className="relative">
                                    <Input
                                        id="confirmPassword"
                                        name="confirmPassword"
                                        label="Confirm password"
                                        type={showConfirmPassword ? 'text' : 'password'}
                                        placeholder="••••••••"
                                        value={formik.values.confirmPassword}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        className="h-12 pr-10"
                                        error={formik.touched.confirmPassword && formik.errors.confirmPassword ? formik.errors.confirmPassword : ''}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                        className={cn(
                                            "absolute right-3 text-gray-400 hover:text-gray-600 top-9"
                                        )}
                                    >
                                        {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                    </button>
                                </div>
                                <p className="text-xs text-gray-500">Must be at least 8 characters.</p>
                            </div>
                        </div>
                    )}

                    <div className="mt-8">
                        <Button
                            type="submit"
                            className="w-full h-12 bg-[#2D88D4] hover:bg-[#2573b5] text-white font-medium rounded-md"
                        >
                            Next
                        </Button>

                        {step === 1 && (
                            <div className="text-center mt-6">
                                <p className="text-sm text-gray-500">
                                    Already have an account?{' '}
                                    <button onClick={() => navigate('/login')} className="font-bold text-[#2D88D4] hover:underline">
                                        Login
                                    </button>
                                </p>
                            </div>
                        )}
                    </div>

                </form>
            </div>

            {/* Progress Footer */}
            <div className="w-full max-w-[500px] border-t-0 p-4 mt-auto">
                <div className="relative flex items-start justify-between mt-4">
                    <div className="absolute top-4 left-[25%] right-[25%] h-[2px] bg-gray-200 z-0" />

                    {/* Steps */}
                    {[
                        { id: 1, title: 'Your details', subtitle: 'Name and email' },
                        { id: 2, title: 'Choose a password', subtitle: 'Choose a secure password' },
                    ].map((s) => {
                        const isCompleted = step > s.id;
                        const isCurrent = step === s.id;

                        return (
                            <div key={s.id} className="flex flex-col items-center px-1 lg:px-4 w-1/2">
                                <div
                                    className={cn(
                                        "flex h-8 w-8 items-center justify-center rounded-full border-2 transition-colors duration-300 relative z-10 bg-white",
                                        isCompleted || isCurrent ? "border-[#2D88D4] bg-[#2D88D4]" : "border-gray-200 bg-white"
                                    )}
                                >
                                    {isCompleted ? (
                                        <Check className="h-4 w-4 text-white" />
                                    ) : isCurrent ? (
                                        <div className="h-2.5 w-2.5 rounded-full bg-white" />
                                    ) : (
                                        <div className="h-2.5 w-2.5 rounded-full bg-gray-100" />
                                    )}
                                </div>
                                <div className="mt-2 text-center">
                                    <p className={cn("text-xs font-semibold", isCompleted || isCurrent ? "text-[#2D88D4]" : "text-gray-500")}>
                                        {s.title}
                                    </p>
                                    <p className="text-[10px] text-gray-400">{s.subtitle}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};
