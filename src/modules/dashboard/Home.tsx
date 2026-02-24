
import { UserPlus, School, GraduationCap, Headphones } from 'lucide-react';

export const Home = () => {
    return (
        <div className="flex flex-col h-full relative">
            <div className="pt-8 px-8 mb-16">
                <h1 className="text-3xl font-bold text-gray-700 mb-2">
                    Welcome to your dashboard, Udemy school
                </h1>
                <p className="text-lg text-gray-500 font-medium ml-10">
                    Uyo/school/@teachable.com
                </p>
            </div>

            <div className="flex flex-col gap-10 px-8 max-w-4xl mx-auto w-full">
                {/* Add other admins */}
                <div className="flex gap-6">
                    <div className="flex-shrink-0">
                        <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-[#EFF3FA]">
                            <UserPlus className="h-7 w-7 text-[#2F4F4F]" />
                        </div>
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold text-gray-600 mb-1">Add other admins</h3>
                        <p className="text-sm text-gray-500 leading-relaxed max-w-lg">
                            Create rich course content and coaching products for your students.<br />
                            When you give them a pricing plan, they'll appear on your site!
                        </p>
                    </div>
                </div>

                {/* Add classes */}
                <div className="flex gap-6">
                    <div className="flex-shrink-0">
                        <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-[#EFF3FA]">
                            <School className="h-7 w-7 text-[#2F4F4F]" />
                        </div>
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold text-gray-600 mb-1">Add classes</h3>
                        <p className="text-sm text-gray-500 leading-relaxed max-w-lg">
                            Create rich course content and coaching products for your students.<br />
                            When you give them a pricing plan, they'll appear on your site!
                        </p>
                    </div>
                </div>

                {/* Add students */}
                <div className="flex gap-6">
                    <div className="flex-shrink-0">
                        <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-[#EFF3FA]">
                            <GraduationCap className="h-7 w-7 text-[#2F4F4F]" />
                        </div>
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold text-gray-600 mb-1">Add students</h3>
                        <p className="text-sm text-gray-500 leading-relaxed max-w-lg">
                            Create rich course content and coaching products for your students.<br />
                            When you give them a pricing plan, they'll appear on your site!
                        </p>
                    </div>
                </div>
            </div>

            {/* Support Button */}
            <div className="fixed bottom-10 right-10">
                <button className="flex items-center gap-3 bg-[#152259] text-white px-8 py-3 rounded-full shadow-lg hover:bg-[#101a45] transition-colors">
                    <Headphones className="h-5 w-5" />
                    <span className="font-medium">Support</span>
                    <span className="ml-2">^</span>
                </button>
            </div>
        </div>
    );
};
