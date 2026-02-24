
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Header } from './Header';

export const DashboardLayout = () => {
    return (
        <div className="flex h-screen overflow-hidden bg-white dark:bg-black">
            <Sidebar />
            <div className="flex flex-1 flex-col overflow-hidden">
                <Header />
                <main className="flex-1 overflow-y-auto bg-gray-50 dark:bg-black">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};
