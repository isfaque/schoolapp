
import { cn } from '@/utils/cn';

export interface Column<T> {
    header: string;
    accessorKey?: keyof T;
    cell?: (item: T) => React.ReactNode;
    className?: string; // Header class name
    cellClassName?: string; // Cell class name
}

interface TableProps<T> {
    data: T[];
    columns: Column<T>[];
    loading?: boolean;
    onRowClick?: (item: T) => void;
    activeRowId?: number | string;
}

export const Table = <T extends { id: number | string }>({ data, columns, loading, onRowClick, activeRowId }: TableProps<T>) => {
    return (
        <div className="bg-white rounded-lg overflow-hidden flex-1 border border-gray-100 relative min-h-[200px]">
            {loading ? (
                <div className="absolute inset-0 flex items-center justify-center bg-white z-10">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#509CDB]"></div>
                </div>
            ) : (
                <div className="w-full overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="text-left border-b border-gray-100 bg-gray-50/50">
                                {columns.map((column, index) => (
                                    <th
                                        key={index}
                                        className={cn(
                                            "px-4 py-3 text-[12px] font-bold text-gray-900 tracking-wider",
                                            column.className
                                        )}
                                    >
                                        {column.header}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {data.length > 0 ? (
                                data.map((item, rowIndex) => (
                                    <tr
                                        key={item.id}
                                        onClick={() => onRowClick && onRowClick(item)}
                                        className={cn(
                                            "transition-colors",
                                            onRowClick && "cursor-pointer",
                                            activeRowId === item.id
                                                ? "bg-[#509CDB] text-white hover:bg-[#4a8fc7]"
                                                : rowIndex % 2 !== 0
                                                    ? "bg-[#EBF6FF80] hover:bg-gray-50"
                                                    : "bg-white hover:bg-gray-50"
                                        )}
                                    >
                                        {columns.map((column, colIndex) => (
                                            <td
                                                key={`${item.id}-${colIndex}`}
                                                className={cn(
                                                    "px-4 py-2.5 whitespace-nowrap text-xs",
                                                    activeRowId === item.id ? "text-white" : "text-gray-600",
                                                    column.cellClassName
                                                )}
                                            >
                                                {column.cell
                                                    ? column.cell(item)
                                                    : (item[column.accessorKey as keyof T] as React.ReactNode)}
                                            </td>
                                        ))}
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={columns.length} className="px-4 py-8 text-center text-sm text-gray-500">
                                        No data found
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};
