
/**
 * StudentForm.jsx
 * Form for adding or editing a student, with validation and UI feedback.
 * Uses react-hook-form and zod for schema validation.
 */

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';

// =========================
// Validation Schema
// =========================
const formSchema = z.object({
  first_name: z.string().min(1, 'First name is required'),
  middle_name: z.string().optional(),
  last_name: z.string().min(1, 'Last name is required'),
  class: z.string().min(1, 'Class is required'),
  address: z.string().min(1, 'Address is required'),
  state: z.string().min(1, 'State is required'),
  postcode: z.string().min(1, 'Postcode is required'),
  phone: z.string().min(1, 'Phone is required'),
});

/**
 * StudentForm component
 * @param {function} handleFormSubmit - callback for form submission
 * @param {object} student - student object for edit mode
 * @param {boolean} isPending - loading state
 */
const StudentForm = ({ handleFormSubmit, student, isPending }) => {
  // Initialize form with default values and validation
  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      first_name: student?.first_name || '',
      middle_name: student?.middle_name || '',
      last_name: student?.last_name || '',
      class: student?.class || '',
      address: student?.address || '',
      state: student?.state || '',
      postcode: student?.postcode || '',
      phone: student?.phone || '',
    },
  });

  // Handle form submission
  const onSubmit = async (values) => {
    const isSuccess = await handleFormSubmit(values);
    // Optionally reset form if not successful (e.g., on error)
    if (!isSuccess) form.reset();
  };

  return (
    <div className='max-w-[500px] mx-auto'>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-3'>
          {/* First Name */}
          <FormField
            control={form.control}
            name='first_name'
            render={({ field }) => (
              <FormItem>
                <FormLabel>First Name</FormLabel>
                <FormControl>
                  <Input placeholder='Enter first name' {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          {/* Middle Name */}
          <FormField
            control={form.control}
            name='middle_name'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Middle Name</FormLabel>
                <FormControl>
                  <Input placeholder='Enter middle name (optional)' {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          {/* Last Name */}
          <FormField
            control={form.control}
            name='last_name'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Last Name</FormLabel>
                <FormControl>
                  <Input placeholder='Enter last name' {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          {/* Class */}
          <FormField
            control={form.control}
            name='class'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Class</FormLabel>
                <FormControl>
                  <Input placeholder='Enter class' {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          {/* Address */}
          <FormField
            control={form.control}
            name='address'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Address</FormLabel>
                <FormControl>
                  <Input placeholder='Enter address' {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          {/* State */}
          <FormField
            control={form.control}
            name='state'
            render={({ field }) => (
              <FormItem>
                <FormLabel>State</FormLabel>
                <FormControl>
                  <Input placeholder='Enter state' {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          {/* Postcode */}
          <FormField
            control={form.control}
            name='postcode'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Postcode</FormLabel>
                <FormControl>
                  <Input placeholder='Enter postcode' {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          {/* Phone */}
          <FormField
            control={form.control}
            name='phone'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Phone</FormLabel>
                <FormControl>
                  <Input placeholder='Enter phone' {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          {/* Submit Button */}
          <Button className='w-full bg-blue-500 text-white' type='submit' disabled={isPending}>
            {student ? 'Update' : 'Add'} Student
          </Button>
        </form>
      </Form>
    </div>
  );
};

export default StudentForm;
