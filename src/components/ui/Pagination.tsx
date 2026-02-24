
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationProps {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
}

export const Pagination = ({ currentPage, totalPages, onPageChange }: PaginationProps) => {
    const handlePageChange = (newPage: number) => {
        if (newPage >= 1 && newPage <= totalPages) {
            onPageChange(newPage);
        }
    };

    return (
        <div className="flex items-center justify-center mt-4 gap-1">
            <button
                onClick={() => handlePageChange(1)}
                disabled={currentPage === 1}
                className="h-6 w-6 flex items-center justify-center rounded bg-gray-100 text-gray-400 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                <span className="sr-only">First</span>
                <span className="text-[10px]">{'<<'}</span>
            </button>
            <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="h-6 w-6 flex items-center justify-center rounded bg-gray-100 text-gray-400 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                <ChevronLeft className="h-3 w-3" />
            </button>

            {/* Page Numbers - Dynamic Logic could be more complex, keeping simple for now */}
            {currentPage > 1 && (
                <button
                    onClick={() => handlePageChange(currentPage - 1)}
                    className="h-6 w-6 flex items-center justify-center rounded bg-transparent text-gray-400 font-medium hover:bg-gray-50 text-xs"
                >
                    {currentPage - 1}
                </button>
            )}

            <button className="h-6 w-6 flex items-center justify-center rounded bg-gray-100 text-gray-600 font-bold hover:bg-gray-200 text-xs">
                {currentPage}
            </button>

            {currentPage < totalPages && (
                <button
                    onClick={() => handlePageChange(currentPage + 1)}
                    className="h-6 w-6 flex items-center justify-center rounded bg-transparent text-gray-400 font-medium hover:bg-gray-50 text-xs"
                >
                    {currentPage + 1}
                </button>
            )}

            <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage >= totalPages}
                className="h-6 w-6 flex items-center justify-center rounded bg-gray-100 text-gray-400 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                <ChevronRight className="h-3 w-3" />
            </button>
            <button
                onClick={() => handlePageChange(totalPages)}
                disabled={currentPage >= totalPages}
                className="h-6 w-6 flex items-center justify-center rounded bg-gray-100 text-gray-400 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                <span className="sr-only">Last</span>
                <span className="text-[10px]">{'>>'}</span>
            </button>
        </div>
    );
};
