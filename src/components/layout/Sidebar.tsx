
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    Users,
    GraduationCap,
    CreditCard,
    Settings,
    FileText,
    Gem
} from 'lucide-react';
import { cn } from '@/utils/cn';

const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard, exact: true },
    { name: 'Teachers', href: '/dashboard/teachers', icon: Users },
    { name: 'Students/ classes', href: '/dashboard/students', icon: GraduationCap },
    { name: 'Billing', href: '/dashboard/billing', icon: CreditCard },
    { name: 'Settings and profile', href: '/dashboard/settings', icon: Settings },
    { name: 'Exams', href: '/dashboard/exams', icon: FileText },
];

export const Sidebar = () => {
    return (
        <div className="flex h-full w-64 flex-col bg-[#152259] text-white">
            {/* Logo Area */}
            <div className="flex flex-col items-center pt-8 pb-8 px-6">
                <img src="/src/assets/logo.svg" alt="Udemy Inter. school logo" className="h-12 w-auto mb-3" />
                <span className="text-sm font-semibold text-center">Udemy Inter. school</span>
            </div>

            <div className="w-full h-[1px] bg-white/10 mb-4" />

            {/* Navigation */}
            <nav className="flex-1 space-y-2 px-3">
                {navigation.map((item) => (
                    <NavLink
                        key={item.name}
                        to={item.href}
                        end={item.exact}
                        className={({ isActive }) =>
                            cn(
                                'group flex items-center rounded-md px-4 py-3 text-sm font-medium transition-colors',
                                isActive
                                    ? 'bg-[#509CDB] text-white'
                                    : 'text-gray-300 hover:bg-white/10 hover:text-white'
                            )
                        }
                    >
                        <item.icon className="mr-3 h-5 w-5 flex-shrink-0" />
                        {item.name}
                    </NavLink>
                ))}

                {/* Features Link at bottom of nav list area (or pushed to bottom, keeping structure simple for now) */}
                <div className="pt-20">
                    <NavLink
                        to="/dashboard/features"
                        className={({ isActive }) =>
                            cn(
                                'group flex items-center justify-between rounded-md px-4 py-3 text-sm font-medium transition-colors',
                                isActive
                                    ? 'bg-[#509CDB] text-white'
                                    : 'text-gray-300 hover:bg-white/10 hover:text-white'
                            )
                        }
                    >
                        <div className="flex items-center">
                            <Gem className="mr-3 h-5 w-5 flex-shrink-0" />
                            Features
                        </div>
                        <span className="bg-[#B9D7F1] text-[10px] text-black font-bold px-1.5 py-0.5 rounded-sm uppercase">New</span>
                    </NavLink>
                </div>
            </nav>
        </div>
    );
};
