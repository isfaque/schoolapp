import { useState, useEffect } from 'react';
import { Search, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Table, type Column } from '@/components/ui/Table';
import { Pagination } from '@/components/ui/Pagination';
import { useDebounce } from '@/hooks/useDebounce';
import { useGetUsersQuery } from '@/store/api';
import { AddTeacherModal } from '@/components/modals/AddTeacherModal';
import { useNavigate } from 'react-router-dom';
import { downloadCSV } from '@/utils/csv';

export interface Teacher {
    id: number;
    name: string;
    subject: string;
    class: string;
    email: string;
    gender: string;
    image: string;
}

export const Teachers = () => {
    const [teachers, setTeachers] = useState<Teacher[]>([]);
    const [page, setPage] = useState(1);
    const [total, setTotal] = useState(0);
    const [searchQuery, setSearchQuery] = useState('');
    const debouncedSearchQuery = useDebounce(searchQuery, 500);
    const limit = 10;
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        setPage(1);
    }, [debouncedSearchQuery]);

    const skip = (page - 1) * limit;

    const { data: usersData, isFetching: loading } = useGetUsersQuery({
        limit,
        skip,
        search: debouncedSearchQuery
    });

    useEffect(() => {
        if (usersData) {
            const subjects = ['Mathematics', 'English', 'Physics', 'Chemistry', 'Biology', 'History', 'Geography'];
            const classes = ['JSS 1', 'JSS 2', 'JSS 3', 'SS 1', 'SS 2', 'SS 3'];

            const mappedTeachers = usersData.users.map((user: any) => ({
                id: user.id,
                name: `${user.firstName} ${user.lastName}`,
                subject: subjects[Math.floor(Math.random() * subjects.length)],
                class: classes[Math.floor(Math.random() * classes.length)],
                email: user.email,
                gender: user.gender.charAt(0).toUpperCase() + user.gender.slice(1),
                image: user.image
            }));

            setTeachers(mappedTeachers);
            setTotal(usersData.total);
        }
    }, [usersData]);

    const totalPages = Math.ceil(total / limit);

    const columns: Column<Teacher>[] = [
        {
            header: 'Name',
            cell: (teacher) => (
                <div className="flex items-center gap-2">
                    <img
                        src={teacher.image}
                        alt={teacher.name}
                        className="h-6 w-6 rounded-full object-cover"
                    />
                    <span className="text-xs font-medium">{teacher.name}</span>
                </div>
            )
        },
        { header: 'Subject', accessorKey: 'subject' },
        { header: 'Class', accessorKey: 'class' },
        { header: 'Email address', accessorKey: 'email' },
        { header: 'Gender', accessorKey: 'gender' },
    ];

    return (
        <div className="flex flex-col h-full bg-[#fcfcfc] w-full overflow-hidden">

            <div className="px-6 pt-4 pb-4 w-full h-full flex flex-col">
                {/* Action Header */}
                <div className="flex justify-between items-center mb-4">
                    <div className="flex items-center gap-4">
                        <button
                            className="text-sm font-bold text-[#509CDB] hover:text-[#4a8fc7]"
                            onClick={() => {
                                if (!teachers.length) return;

                                const csvData = teachers.map(teacher => ({
                                    Name: teacher.name,
                                    Subject: teacher.subject,
                                    Class: teacher.class,
                                    Email: teacher.email,
                                    Gender: teacher.gender
                                }));

                                downloadCSV(csvData, 'teachers.csv');
                            }}
                        >
                            Export CSV
                        </button>

                        <Button
                            className="bg-[#509CDB] hover:bg-[#4a8fc7] text-white font-medium px-6 h-9"
                            onClick={() => setIsAddModalOpen(true)}
                        >
                            Add Teachers
                        </Button>
                    </div>
                </div>

                {/* Search and Filter */}
                <div className="flex items-center justify-between mb-4 bg-gray-50/50 p-1.5 rounded-md">
                    <div className="flex items-center gap-4 flex-1">
                        <div className="relative flex items-center gap-2 cursor-pointer text-gray-500 hover:text-gray-700">
                            <span className="font-medium text-xs">Add filter</span>
                            <ChevronDown className="h-3.5 w-3.5" />
                        </div>

                        <div className="relative flex-1 max-w-lg">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search for a teachers by name or email"
                                className="w-full bg-transparent border-none focus:ring-0 pl-9 text-xs placeholder:text-gray-400 h-8"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                    </div>
                </div>

                {/* Table */}
                <div className="w-full overflow-x-auto">
                    <Table
                        data={teachers}
                        columns={columns}
                        loading={loading}
                        onRowClick={(teacher) => navigate(`/dashboard/teachers/${teacher.id}`, { state: { teacher } })}
                    />
                </div>

                {/* Pagination */}
                <Pagination
                    currentPage={page}
                    totalPages={totalPages}
                    onPageChange={setPage}
                />
            </div>

            <AddTeacherModal
                isOpen={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
            />
        </div>
    );
};
