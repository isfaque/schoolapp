import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/Button';
import { Bell } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const Header = () => {
    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        localStorage.setItem('isLoggedIn', 'false');
        navigate('/login');
    };

    return (
        <header className="flex h-20 items-center justify-between bg-white px-8">
            <div>
                <h2 className="text-sm md:text-base text-gray-500 font-medium">
                    Learn how to launch faster
                </h2>
                <p className="text-xs md:text-sm text-gray-400">
                    watch our webinar for tips from our experts and get a limited time offer.
                </p>
            </div>

            <div className="flex items-center gap-6">
                <button className="relative text-gray-500 hover:text-gray-700">
                    <Bell className="h-6 w-6" />
                    <div className="absolute top-0 right-0 h-2.5 w-2.5 rounded-full bg-blue-400 border-2 border-white translate-x-[2px] translate-y-[-2px]"></div>
                </button>

                <Button
                    onClick={handleLogout}
                    className="bg-[#509CDB] hover:bg-[#4a8fc7] text-white px-8 h-10 rounded-md font-medium whitespace-nowrap"
                >
                    Log out
                </Button>
            </div>
        </header>
    );
};
