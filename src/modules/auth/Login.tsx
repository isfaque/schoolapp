
import { useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export const Login = () => {
    const navigate = useNavigate();
    const { login } = useAuth();

    const validationSchema = Yup.object({
        email: Yup.string().email('Invalid email address').required('Email is required'),
        password: Yup.string().required('Password is required'),
    });

    const formik = useFormik({
        initialValues: {
            email: '',
            password: '',
        },
        validationSchema,
        onSubmit: (values, { setFieldError }) => {
            console.log('Login values:', values);
            const storedEmail = localStorage.getItem('email');
            const storedPassword = localStorage.getItem('password');

            if (storedEmail === values.email && storedPassword === values.password) {
                // Match successful
                localStorage.setItem('isLoggedIn', 'true');
                login();
                navigate('/dashboard');
            } else {
                setFieldError('password', 'Invalid email or password');
            }
        },
    });

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-4 dark:bg-gray-900">
            {/* Header Section */}
            <h1 className="mb-12 text-2xl font-bold text-gray-700 dark:text-gray-200 md:text-3xl lg:text-4xl text-center">
                Welcome, Log into your account
            </h1>

            {/* Card Section */}
            <div className="w-full max-w-[500px] rounded-xl bg-white p-12 shadow-sm dark:bg-gray-800">
                <div className="text-center mb-10">
                    <p className="text-lg text-gray-600 dark:text-gray-400 font-medium">
                        It is our great pleasure to have
                        <br />
                        you on board!
                    </p>
                </div>

                <form className="space-y-6" onSubmit={formik.handleSubmit}>
                    <div className="space-y-4">
                        <Input
                            id="email"
                            name="email"
                            placeholder="Enter your email"
                            value={formik.values.email}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            className="h-12 border-gray-200 bg-white placeholder:text-gray-400"
                            error={formik.touched.email && formik.errors.email ? formik.errors.email : ''}
                        />
                        <Input
                            id="password"
                            name="password"
                            type="password"
                            placeholder="Enter Password"
                            value={formik.values.password}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            className="h-12 border-gray-200 bg-white placeholder:text-gray-400"
                            error={formik.touched.password && formik.errors.password ? formik.errors.password : ''}
                        />
                    </div>

                    <Button
                        type="submit"
                        className="w-full h-12 bg-[#2D88D4] hover:bg-[#2573b5] text-white font-medium rounded-md mt-2"
                    >
                        Login
                    </Button>

                    <div className="text-center mt-6">
                        <p className="text-sm text-gray-500">
                            Already have an account?{' '}
                            <button
                                type="button"
                                onClick={() => navigate('/signup')}
                                className="font-bold text-[#2D88D4] hover:underline"
                            >
                                Sign up
                            </button>
                        </p>
                    </div>
                </form>
            </div>
        </div>
    );
};
