
/**
 * BookForm.jsx
 * Form for adding or editing a book, with validation and UI feedback.
 * Uses react-hook-form and zod for schema validation.
 */

import React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";

// =========================
// Validation Schema
// =========================
const formSchema = z.object({
  name: z.string().refine((v) => v.trim() !== "", "This is a required field"),
  author: z.string().refine((v) => v.trim() !== "", "This is a required field"),
  publisher: z.string().refine((v) => v.trim() !== "", "This is a required field"),
  isbn: z.string().refine((v) => v.trim() !== "", "This is a required field"),
});

/**
 * BookForm component
 * @param {function} handleFormSubmit - callback for form submission
 * @param {object} book - book object for edit mode
 * @param {boolean} isPending - loading state
 */
const BookForm = ({ handleFormSubmit, book, isPending }) => {
  // Initialize form with default values and validation
  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: book?.name || "",
      author: book?.author || "",
      publisher: book?.publisher || "",
      isbn: book?.isbn || "",
    },
  });

  // Handle form submission
  const onSubmit = async (values) => {
    let isSuccess;
    if (book) {
      // Edit mode: include id
      isSuccess = await handleFormSubmit({ id: book.id, ...values });
    } else {
      // Add mode
      isSuccess = await handleFormSubmit(values);
      if (!isSuccess) form.reset();
    }
  };

  return (
    <div className='max-w-[500px] mx-auto'>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3">
          {/* Book Name */}
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Name</FormLabel>
                <FormControl>
                  <Input placeholder="Enter book name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          {/* Author */}
          <FormField
            control={form.control}
            name="author"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Author</FormLabel>
                <FormControl>
                  <Input placeholder="Enter author name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          {/* Publisher */}
          <FormField
            control={form.control}
            name="publisher"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Publisher</FormLabel>
                <FormControl>
                  <Input placeholder="Enter book publisher" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          {/* ISBN */}
          <FormField
            control={form.control}
            name="isbn"
            render={({ field }) => (
              <FormItem>
                <FormLabel>ISBN</FormLabel>
                <FormControl>
                  <Input placeholder="Enter book ISBN" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          {/* Submit Button */}
          <Button className="w-full bg-blue-500 text-white" type="submit" disabled={isPending}>
            {book ? "Update" : "Add"} Book
          </Button>
        </form>
      </Form>
    </div>
  );
};

export default BookForm;