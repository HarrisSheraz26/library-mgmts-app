

/**
 * Dashboard.jsx
 * Main dashboard for listing books, editing/deleting, and viewing assigned students.
 * Uses AG Grid for table, and a modal for showing assigned students per book.
 */

import React, { useState, useRef } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getBooks, deleteBook } from '@/api/booksApi';
import supabase from '@/utils/supbase';
import { AgGridReact } from 'ag-grid-react';
import { AllCommunityModule, ModuleRegistry } from 'ag-grid-community';
import { Edit, Search, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// Register AG Grid modules
ModuleRegistry.registerModules([AllCommunityModule]);

const Dashboard = () => {
  // State for search/filter
  const [searchTerm, setSearchTerm] = useState('');
  const navigator = useNavigate();
  const queryClient = useQueryClient();

  // Mutation for deleting a book
  const { mutate: mutateDelete } = useMutation({
    mutationFn: deleteBook,
    onSuccess: () => {
      queryClient.invalidateQueries(['books']);
    },
    onError: (error) => {
      alert(error.message);
    },
  });

  // State for showing assigned students modal
  const [showAssigned, setShowAssigned] = useState(false);
  const [assignedStudents, setAssignedStudents] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);

  /**
   * Fetch assigned students for a book directly from Supabase
   * @param {string} bookName
   */
  const fetchAssignedStudents = async (bookName) => {
    const { data, error } = await supabase
      .from('student_books')
      .select('*')
      .eq('book_name', bookName);
    if (error) {
      console.error('Error fetching assigned students:', error);
      return [];
    }
    return data || [];
  };

  /**
   * Show modal with assigned students for a book
   */
  const handleShowAssigned = async (book) => {
    setSelectedBook(book);
    // Fetch assigned students for this book
    // You may want to use react-query for this in production
    const students = await fetchAssignedStudents(book.name);
    setAssignedStudents(students);
    setShowAssigned(true);
  };

  /**
   * Hide assigned students modal
   */
  const handleHideAssigned = () => {
    setShowAssigned(false);
    setAssignedStudents([]);
    setSelectedBook(null);
  };

  // AG Grid column definitions
  const colDefs = useRef([
    { field: "name" },
    { field: "author" },
    { field: "publisher" },
    { field: "isbn" },
    { field: "assignedTo", cellRenderer: (params) => (
      <span
        className="underline cursor-pointer text-blue-600"
        onClick={() => handleShowAssigned(params.data)}
      >
        Student
      </span>
    ) },
    { field: "edit", maxWidth: 130, cellRenderer: (params) => (
      <div className="py-2" onClick={() => navigator(`/books/${params.data.id}`)}>
        <Edit color="gray" className='cursor-pointer' />
      </div>
    )},
    { field: "delete", maxWidth: 170, cellRenderer: (params) => (
      <div className="py-2" onClick={() => {
        if (window.confirm('Are you sure you want to delete this book?')) {
          mutateDelete(params.data.id);
        }
      }}>
        <Trash2 color="gray" className='cursor-pointer' />
      </div>
    )},
  ]);

  // Fetch books data
  const { data: books, isPending, error } = useQuery({
    queryKey: ['books'],
    queryFn: getBooks,
  });
  console.log({ books });

  return (
    <div>
      <h2 className='text-center text-3xl my-3 font-semibold tracking-wider text-blue-600'>
        Books List
      </h2>
      {error && <p className='text-2xl text-center text-red-500 tracking-wide'>{error.message}</p>}
      {/* Search bar */}
      <div className='border flex my-3 p-2 max-w-sm'>
        <Search />
        <input type="text" placeholder='search...' className='outline-none border-none focus:ring-0 pl-2'  onChange={(event) => setSearchTerm(event.target.value)} />
      </div>
      {/* AG Grid Table */}
      <div>
        <div className='ag-theme-quartz' style={{ height: 500 }}>
          <AgGridReact
            rowData={books}
            columnDefs={colDefs.current}
            pagination={true}
            paginationPageSize={10}
            paginationPageSizeSelector={[10, 20, 50, 100]} // <-- add 10 here
            quickFilterText={searchTerm}
          />
        </div>
      </div>
      {/* Assigned Students Modal */}
      {showAssigned && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(0,0,0,0.3)', zIndex: 200 }} onClick={handleHideAssigned}>
          <div style={{ position: 'absolute', top: '20%', left: '50%', transform: 'translate(-50%, 0)', background: 'white', border: '1px solid #ccc', zIndex: 201, padding: 20, minWidth: 300 }} onClick={e => e.stopPropagation()}>
            <div className="font-bold mb-2">Assigned Students for <span className="text-blue-600">{selectedBook?.name}</span>:</div>
            {assignedStudents.length === 0 ? (
              <div className="text-gray-700 text-sm">No students assigned.</div>
            ) : (
              <ul className="text-sm">
                {assignedStudents.map((student, idx) => (
                  <li key={idx} className="mb-2">
                    <div><b>Name:</b> {student.student_name}</div>
                    {/* Add more student fields here if available */}
                  </li>
                ))}
              </ul>
            )}
            <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded" onClick={handleHideAssigned}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;


