import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation, useQuery } from '@tanstack/react-query';
import { updateBook, getSingleBook } from '@/api/booksApi';
import { toast } from 'sonner';
import { useParams } from 'react-router-dom';
import BookForm from '../books-form/BookForm';

const EditBook = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data: book, isPending: bookIsPending, error } = useQuery({
    queryKey: ["singleBook", id],
    queryFn: () => getSingleBook(id),
  });

  const { isPending, mutateAsync } = useMutation({
    mutationKey: ['editBook'],
    mutationFn: updateBook,
    onSuccess: () => {
      toast('Book updated successfully!');
      setTimeout(() => {
        navigate('/dashboard');
      }, 1000);
    },
    onError: (error) => toast(`Error: ${error.message}`),
  });

  const handleFormSubmit = async (payload) => {
    try {
      const { id, ...bookFields } = payload;
      await mutateAsync({ id, book: bookFields });
      return true;
    } catch (error) {
      console.log(error);
      return false;
    }
  };

  return (
    <div>
      <h2 className='text-center text-3xl my-3'>Edit Book: {id}</h2>
      {error && <p className='text-2xl text-center text-red-500'>Error fetching book information: {error.message}</p>}
      {bookIsPending && <p className="text-2xl text-center">Loading...</p>}
      <BookForm key={book?.id} book={book} handleFormSubmit={handleFormSubmit} isPending={isPending || bookIsPending} />
    </div>
  );
};

export default EditBook;