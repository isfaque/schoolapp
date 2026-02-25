import { Routes, Route, Navigate } from 'react-router-dom';
import { Login } from '@/modules/auth/Login';
import { Signup } from '@/modules/auth/Signup';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { ProtectedRoute } from './ProtectedRoute';
import { Home } from '@/modules/dashboard/Home';
import { Teachers } from '@/modules/teacher/Teachers';
import { Students } from '@/modules/student/Students';
import { TeacherDetailsPage } from '@/modules/teacher/TeacherDetailsPage';
import { Billing } from '@/modules/billing/Billing';
import { Settings } from '@/modules/settings/Settings';
import { Exams } from '@/modules/exams/Exams';
import { useAuth } from '@/context/AuthContext';

export const AppRoutes = () => {
    const { isAuthenticated } = useAuth();

    const getInitialRoute = () => {
        const email = localStorage.getItem('email');
        const isLoggedIn = localStorage.getItem('isLoggedIn');

        if (email) {
            if (isLoggedIn === 'true' || isAuthenticated) {
                return <Navigate to="/dashboard" replace />;
            }
            return <Navigate to="/login" replace />;
        }
        return <Navigate to="/signup" replace />;
    };

    return (
        <Routes>
            {/* Public Routes */}
            <Route path="/" element={getInitialRoute()} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/login" element={<Login />} />

            {/* Protected Routes */}
            <Route element={<ProtectedRoute />}>
                <Route path="/dashboard" element={<DashboardLayout />}>
                    <Route index element={<Home />} />
                    <Route path="teachers" element={<Teachers />} />
                    <Route path="teachers/:id" element={<TeacherDetailsPage />} />
                    <Route path="students" element={<Students />} />
                    <Route path="billing" element={<Billing />} />
                    <Route path="settings" element={<Settings />} />
                    <Route path="exams" element={<Exams />} />
                </Route>
            </Route>

            {/* Catch all */}
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    );
};
