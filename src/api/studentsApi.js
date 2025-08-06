
/**
 * studentsApi.js
 * API functions for managing students and book assignments in Supabase.
 * Each function handles a specific CRUD or assignment operation.
 */

import supabase from "@/utils/supbase";

// =========================
// Student CRUD Operations
// =========================

/**
 * Update a student by id
 * @param {Object} param0 - { id, ...fields }
 */
export const updateStudent = async ({ id, ...fields }) => {
  const { error } = await supabase.from('students').update(fields).eq('id', id);
  if (error) throw new Error('Error updating student');
  return true;
};

/**
 * Delete a student by id
 * @param {number} id
 */
export const deleteStudent = async (id) => {
  const { error } = await supabase.from('students').delete().eq('id', id);
  if (error){
    console.log("Supabase error:", error);
    throw new Error("Error while deleting student. Try again later.");
  }
  return true;
};

/**
 * Get all students
 * @returns {Array} students
 */
export const getStudents = async () => {
  const { data, error } = await supabase.from('students').select('*');
  if (error)  {
    console.log("Supabase error:", error);
    throw new Error("Error while getting list of students. Try again later.");
  }
  return data;
};

/**
 * Add a student
 * @param {Object} student
 * @returns {Array} inserted student
 */
export const addStudent = async (student) => {
  const { data, error } = await supabase.from('students').insert([student]).select();
  if (error){
    console.log("Supabase error:", error);
    throw new Error("Error while adding student. Try again later.");
  }
  return data;
};

// =========================
// Book Assignment Operations
// =========================

/**
 * Issue a book to a student (add entry to student_books)
 * @param {Object} param0 - { studentName, bookName }
 */
export const issueBook = async ({ studentName, bookName }) => {
  const { error } = await supabase.from('student_books').insert([
    {
      student_name: studentName,
      book_name: bookName
    }
  ]);
  if (error) {
    console.error('Supabase error (issueBook):', error);
    if (error.code === '42501' || error.code === 'PGRST301' || error.message?.toLowerCase().includes('permission')) {
      throw new Error('Permission denied: Check your Supabase RLS policies for student_books.');
    }
    if (error.code === '42703' || error.message?.toLowerCase().includes('column')) {
      throw new Error('Column error: Check that student_books has columns named student_name and book_name.');
    }
    throw new Error(error.message || "Error issuing book");
  }
  return true;
};

/**
 * Return a book (remove entry from student_books)
 * @param {Object} param0 - { studentName, bookName }
 */
export const returnBook = async ({ studentName, bookName }) => {
  const { error } = await supabase
    .from('student_books')
    .delete()
    .eq('student_name', studentName)
    .eq('book_name', bookName);
  if (error) {
    console.error('Supabase error (returnBook):', error);
    if (error.code === '42501' || error.code === 'PGRST301' || error.message?.toLowerCase().includes('permission')) {
      throw new Error('Permission denied: Check your Supabase RLS policies for student_books.');
    }
    if (error.code === '42703' || error.message?.toLowerCase().includes('column')) {
      throw new Error('Column error: Check that student_books has columns named student_name and book_name.');
    }
    throw new Error(error.message || 'Error returning book');
  }
  return true;
};
