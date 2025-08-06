
/**
 * IssueBook.jsx
 * UI component for issuing a book to a student.
 * Fetches students and books, allows selection, and issues a book via API.
 */

import React, { useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { getStudents } from '@/api/studentsApi';
import { getBooks } from '@/api/booksApi';
import { issueBook } from '@/api/studentsApi';
import { toast } from 'sonner';

const IssueBook = () => {
  // State for selected book and student
  const [selectedBook, setSelectedBook] = useState('');
  const [selectedStudent, setSelectedStudent] = useState('');

  // Fetch students and books from API
  const { data: students = [], isLoading: studentsLoading } = useQuery({
    queryKey: ['students'],
    queryFn: getStudents,
  });
  const { data: books = [], isLoading: booksLoading } = useQuery({
    queryKey: ['books'],
    queryFn: getBooks,
  });

  // Mutation for issuing a book
  const { isPending, mutateAsync } = useMutation({
    mutationKey: ['issueBook'],
    mutationFn: issueBook,
    onSuccess: () => {
      toast('Book issued successfully!');
      setSelectedBook('');
      setSelectedStudent('');
    },
    onError: (error) => toast(`Error: ${error.message}`),
  });

  /**
   * Handles form submission to issue a book
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedBook || !selectedStudent) {
      toast('Please select both a book and a student.');
      return;
    }
    // Find the selected book and student objects
    const bookObj = books.find(book => String(book.id) === String(selectedBook));
    const studentObj = students.find(student => String(student.id) === String(selectedStudent));
    // Compose the names
    const bookName = bookObj ? bookObj.name : '';
    const studentName = studentObj ? `${studentObj.first_name} ${studentObj.middle_name} ${studentObj.last_name}`.replace(/  +/g, ' ').trim() : '';
    await mutateAsync({ bookName, studentName });
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-6 text-center">Issue Book</h2>
      <form onSubmit={handleSubmit}>
        {/* Book selection dropdown */}
        <div className="mb-4">
          <label className="block mb-2 font-semibold">Select Book</label>
          <select
            className="w-full border rounded px-3 py-2"
            value={selectedBook}
            onChange={e => setSelectedBook(e.target.value)}
            disabled={booksLoading}
          >
            <option value="">-- Select a Book --</option>
            {books.map(book => (
              <option key={book.id} value={book.id}>{book.name}</option>
            ))}
          </select>
        </div>
        {/* Student selection dropdown */}
        <div className="mb-6">
          <label className="block mb-2 font-semibold">Select Student</label>
          <select
            className="w-full border rounded px-3 py-2"
            value={selectedStudent}
            onChange={e => setSelectedStudent(e.target.value)}
            disabled={studentsLoading}
          >
            <option value="">-- Select a Student --</option>
            {students.map(student => (
              <option key={student.id} value={student.id}>{student.first_name} {student.middle_name} {student.last_name}</option>
            ))}
          </select>
        </div>
        {/* Submit button */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
          disabled={isPending}
        >
          {isPending ? 'Issuing...' : 'Issue Book'}
        </button>
      </form>
    </div>
  );
};

export default IssueBook;