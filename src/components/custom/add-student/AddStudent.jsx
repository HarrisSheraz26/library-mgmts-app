import React from 'react';
import { useMutation } from '@tanstack/react-query';
import { addStudent } from '@/api/studentsApi';
import StudentForm from '../students-form/StudentForm';
import { toast } from 'sonner';

const AddStudent = () => {
  const { isPending, error, mutateAsync } = useMutation({
    mutationKey: ['addStudent'],
    mutationFn: addStudent,
    onSuccess: () => toast('Student added successfully!'),
    onError: (error) => toast(`Error: ${error.message}`),
  });

  const handleFormSubmit = async (student) => {
    try {
      await mutateAsync(student);
      return true;
    } catch (error) {
      console.log(error);
      return false;
    }
  };

  return (
    <div>
      <h2 className='text-center text-3xl my-3'>Add Student</h2>
      <StudentForm handleFormSubmit={handleFormSubmit} isPending={isPending} />
    </div>
  );
};

export default AddStudent;