import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation } from '@tanstack/react-query';
import { getStudents, updateStudent } from '@/api/studentsApi';
import StudentForm from '../students-form/StudentForm';
import { toast } from 'sonner';

const EditStudent = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const { data: students, isPending: studentIsPending, error } = useQuery({
    queryKey: ['students'],
    queryFn: getStudents,
  });
  const student = students?.find(s => String(s.id) === String(id));

  const { isPending, mutateAsync } = useMutation({
    mutationKey: ['editStudent'],
    mutationFn: updateStudent,
    onSuccess: () => {
      toast('Student updated successfully!');
      setTimeout(() => {
        navigate('/studentsList');
      }, 1000); 
    },
    onError: (error) => toast(`Error: ${error.message}`),
  });

  const handleFormSubmit = async (values) => {
    try {
      await mutateAsync({ id, ...values });
      return true;
    } catch (error) {
      console.log(error);
      return false;
    }
  };

  return (
    <div>
      <h2 className='text-center text-3xl my-3'>Edit Student: {id}</h2>
      {error && <p className='text-2xl text-center text-red-500'>Error fetching student information: {error.message}</p>}
      {studentIsPending && <p className="text-2xl text-center">Loading...</p>}
      <StudentForm key={student?.id} student={student} handleFormSubmit={handleFormSubmit} isPending={isPending || studentIsPending} />
    </div>
  );
};

export default EditStudent;
