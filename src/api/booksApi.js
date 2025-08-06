
/**
 * booksApi.js
 * API functions for managing books in Supabase.
 * Each function handles a specific CRUD operation for books.
 */

import supabase from "@/utils/supbase";

// =========================
// Book CRUD Operations
// =========================

/**
 * Delete a book by id
 * @param {number} id
 */
export const deleteBook = async (id) => {
  const { error } = await supabase.from('books').delete().eq('id', id);
  if (error) {
    console.log("Supabase error:", error);
    throw new Error("Error while deleting book. Try again later.");
  }
  return true;
};

/**
 * Get all books
 * @returns {Array} books
 */
export const getBooks = async () => {
  const { data: books, error } = await supabase.from('books').select('*');
  if (error) {
    console.log("Supabase error:", error);
    throw new Error("Error while getting list of books. Try again later.");
  }
  return books;
};

/**
 * Add a new book
 * @param {Object} book
 * @returns {Array} inserted book
 */
export const addBook = async (book) => {
  const { data, error } = await supabase.from('books').insert([book]).select();
  if (error) {
    console.log("Supabase error:", error);
    throw new Error("Error while adding book. Try again later.");
  }
  return data;
};

/**
 * Update a book by id
 * Expects: { id, book } where book is an object with updated fields
 * @param {Object} param0 - { id, book }
 * @returns {Array} updated book
 */
export const updateBook = async ({ id, book }) => {
  const { data, error } = await supabase.from('books').update(book).eq('id', id).select();
  if (error) {
    console.log("Supabase error:", error);
    throw new Error("Error while updating book. Try again later.");
  }
  return data;
};

/**
 * Get a single book by id
 * @param {number} id
 * @returns {Object|null} book
 */
export const getSingleBook = async (id) => {
  const { data, error } = await supabase.from('books').select('*').eq('id', id).single();
  if (error && error.code !== 'PGRST116') {
    throw error;
  }
  return data || null;
};
