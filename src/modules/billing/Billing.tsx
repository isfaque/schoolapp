import { CreditCard } from 'lucide-react';

export const Billing = () => {
    return (
        <div className="flex flex-col items-center justify-center h-full w-full bg-[#fcfcfc]">
            <div className="flex flex-col items-center max-w-md text-center">
                <div className="w-20 h-20 bg-[#EFF3FA] rounded-full flex items-center justify-center mb-6">
                    <CreditCard className="w-10 h-10 text-[#509CDB]" />
                </div>
                <h1 className="text-3xl font-bold text-gray-800 mb-4">Billing</h1>
                <p className="text-gray-500 text-lg mb-8">
                    Our comprehensive billing and invoicing system is currently under development. Check back soon for updates!
                </p>
                <div className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-[#509CDB] hover:bg-[#4a8fc7] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#509CDB]">
                    Coming Soon
                </div>
            </div>
        </div>
    );
};
