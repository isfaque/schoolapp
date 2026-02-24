import { useState, useEffect } from 'react';
import { Search, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Table, type Column } from '@/components/ui/Table';
import { Pagination } from '@/components/ui/Pagination';
import { downloadCSV } from '@/utils/csv';
import { useDebounce } from '@/hooks/useDebounce';
import { useGetUsersQuery } from '@/store/api';
import { StudentDetailsPanel, type StudentDetails } from '@/components/details/StudentDetailsPanel';
import { AddStudentModal } from '@/components/modals/AddStudentModal';

export const Students = () => {
    const [students, setStudents] = useState<StudentDetails[]>([]);
    const [page, setPage] = useState(1);
    const [total, setTotal] = useState(0);
    const [searchQuery, setSearchQuery] = useState('');
    const debouncedSearchQuery = useDebounce(searchQuery, 500);
    const limit = 10;
    const [selectedStudent, setSelectedStudent] = useState<StudentDetails | null>(null);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);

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
            const classes = ['JSS 1', 'JSS 2', 'JSS 3', 'SS 1', 'SS 2', 'SS 3'];

            const mappedStudents = usersData.users.map((user: any) => ({
                id: user.id,
                studentId: Math.floor(100000 + Math.random() * 900000).toString(),
                name: `${user.firstName} ${user.lastName}`,
                email: user.email,
                class: classes[Math.floor(Math.random() * classes.length)],
                gender: user.gender.charAt(0).toUpperCase() + user.gender.slice(1),
                image: user.image,
                age: user.age
            }));

            setStudents(mappedStudents);
            setTotal(usersData.total);

            // Keep the panel open for the same student if they are still in the current view
            if (selectedStudent) {
                const stillVisible = mappedStudents.find((s: StudentDetails) => s.id === selectedStudent.id);
                if (!stillVisible) {
                    setSelectedStudent(null);
                }
            }
        }
    }, [usersData]);

    const totalPages = Math.ceil(total / limit);

    const columns: Column<StudentDetails>[] = [
        {
            header: 'Name',
            cell: (student) => (
                <div className="flex items-center gap-2">
                    <img
                        src={student.image}
                        alt={student.name}
                        className="h-6 w-6 rounded-full object-cover shrink-0"
                    />
                    <span className="text-xs font-medium whitespace-nowrap">{student.name}</span>
                </div>
            )
        },
        { header: 'Student ID', accessorKey: 'studentId' },
        {
            header: 'Email address',
            accessorKey: 'email',
            cell: (student) => <span className="truncate block max-w-[150px]">{student.email}</span>
        },
        { header: 'Class', accessorKey: 'class' },
        { header: 'Gender', accessorKey: 'gender' },
    ];

    const handleExport = () => {
        if (!students.length) return;
        const csvData = students.map(student => ({
            Name: student.name,
            'Student ID': student.studentId,
            'Email Address': student.email,
            Class: student.class,
            Gender: student.gender
        }));
        downloadCSV(csvData, 'students.csv');
    };

    return (
        <div className="flex h-full bg-[#fcfcfc] w-full overflow-hidden">

            {/* Main Content Area */}
            <div className={`flex flex-col h-full bg-[#fcfcfc] transition-all duration-300 ${selectedStudent ? 'w-full lg:w-[70%]' : 'w-full'}`}>
                <div className="px-6 pt-4 pb-4 w-full h-full flex flex-col overflow-y-auto">
                    {/* Action Header */}
                    <div className="flex justify-between items-center mb-4">
                        <div className="flex items-center gap-4">
                            <button
                                className="text-sm font-bold text-[#509CDB] hover:text-[#4a8fc7]"
                                onClick={handleExport}
                            >
                                Export CSV
                            </button>

                            <Button
                                className="bg-[#509CDB] hover:bg-[#4a8fc7] text-white font-medium px-6 h-9"
                                onClick={() => setIsAddModalOpen(true)}
                            >
                                Add Student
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
                                    placeholder="Search for a student by name or email"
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
                            data={students}
                            columns={columns}
                            loading={loading}
                            onRowClick={(student) => setSelectedStudent(student)}
                            activeRowId={selectedStudent?.id}
                        />
                    </div>

                    {/* Pagination */}
                    <Pagination
                        currentPage={page}
                        totalPages={totalPages}
                        onPageChange={setPage}
                    />
                </div>
            </div>

            {/* Side Panel Area */}
            {selectedStudent && (
                <div className="hidden lg:block w-[30%] min-w-[300px] h-full shadow-[-4px_0_15px_-5px_rgba(0,0,0,0.05)] z-10">
                    <StudentDetailsPanel student={selectedStudent} onClose={() => setSelectedStudent(null)} />
                </div>
            )}

            {/* Mobile Overlay Panel */}
            {selectedStudent && (
                <div className="fixed inset-0 z-50 lg:hidden flex">
                    <div className="absolute inset-0 bg-black/20" onClick={() => setSelectedStudent(null)} />
                    <div className="relative w-full max-w-sm ml-auto h-full shadow-xl animate-in slide-in-from-right">
                        {/* Close Button Mobile */}
                        <button
                            onClick={() => setSelectedStudent(null)}
                            className="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center bg-gray-100 rounded-full text-gray-500 hover:bg-gray-200"
                        >
                            ✕
                        </button>
                        <StudentDetailsPanel student={selectedStudent} onClose={() => setSelectedStudent(null)} />
                    </div>
                </div>
            )}

            <AddStudentModal
                isOpen={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
            />

        </div>
    );
};
