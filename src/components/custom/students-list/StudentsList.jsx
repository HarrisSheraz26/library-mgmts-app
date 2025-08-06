
/**
 * StudentsList.jsx
 * Displays a list of students with edit/delete actions using AG Grid.
 * Includes search/filter and handles student deletion.
 */

import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getStudents, deleteStudent } from '@/api/studentsApi';
import { AgGridReact } from 'ag-grid-react';
import { AllCommunityModule, ModuleRegistry } from 'ag-grid-community';
import { Edit, Search, Trash2 } from 'lucide-react';

// Register AG Grid modules
ModuleRegistry.registerModules([AllCommunityModule]);

const StudentsList = () => {
  // State for search/filter
  const [searchTerm, setSearchTerm] = useState('');
  const navigator = useNavigate();

  // Mutation for deleting a student
  const queryClient = useQueryClient();
  const { mutate: mutateDelete } = useMutation({
    mutationFn: deleteStudent,
    onSuccess: () => queryClient.invalidateQueries(['students']),
    onError: (error) => alert(error.message),
  });

  // AG Grid column definitions
  const colDefs = useRef([
    { field: 'first_name' },
    { field: 'middle_name' },
    { field: 'last_name' },
    { field: 'class' },
    { field: 'address' },
    { field: 'state' },
    { field: 'postcode' },
    { field: 'phone' },
    {
      field: 'edit',
      maxWidth: 130,
      cellRenderer: (params) => (
        <div className="py-2" onClick={() => navigator(`/students/${params.data.id}`)}>
          <Edit color="gray" className='cursor-pointer' />
        </div>
      ),
    },
    {
      field: 'delete',
      maxWidth: 170,
      cellRenderer: (params) => (
        <div className="py-2" onClick={() => {
          if (window.confirm('Are you sure you want to delete this student?')) {
            mutateDelete(params.data.id);
          }
        }}>
          <Trash2 color="gray" className='cursor-pointer' />
        </div>
      ),
    },
  ]);

  // Fetch students data
  const { data: students, isPending, error } = useQuery({
    queryKey: ['students'],
    queryFn: getStudents,
  });
  console.log('students:', students);
  if (error) console.error('Supabase error:', error);

  if (isPending) {
    return <div className="text-center text-xl my-8">Loading students...</div>;
  }

  return (
    <div>
      <h2 className='text-center text-3xl my-3 font-semibold tracking-wider'>
        Students List
      </h2>
      {error && <p className='text-2xl text-center text-red-500 tracking-wide'>{error.message}</p>}
      {/* Search bar */}
      <div className='border flex my-3 p-2 max-w-sm'>
        <Search />
        <input type="text" placeholder='search...' className='outline-none border-none focus:ring-0 pl-2' onChange={(event) => setSearchTerm(event.target.value)} />
      </div>
      {/* AG Grid Table */}
      <div>
        <div className='ag-theme-quartz' style={{ height: 500 }}>
          <AgGridReact
            rowData={students}
            columnDefs={colDefs.current}
            pagination={true}
            paginationPageSize={10}
            paginationPageSizeSelector={[10, 20, 50, 100]}
            quickFilterText={searchTerm}
          />
        </div>
        {(!students || students.length === 0) && (
          <div className="text-center text-gray-500 mt-4">No students found.</div>
        )}
      </div>
    </div>
  );
};

export default StudentsList;