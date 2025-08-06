import React, { useState } from 'react';
import { getBookPopularity } from '../../../api/bookPopularityApi';

const genres = [
  'Fiction',
  'Non-Fiction',
  'Science',
  'Biography',
  'Fantasy',
  'Mystery',
  'Romance',
  'History',
  'Children',
];

export default function BookPopularityPredictor() {
  const [pages, setPages] = useState('');
  const [year, setYear] = useState('');
  const [genre, setGenre] = useState('Fiction');
  const [popularity, setPopularity] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setPopularity(null);
    try {
      const result = await getBookPopularity(Number(pages), Number(year), genre);
      setPopularity(result);
    } catch (err) {
      setError('Failed to predict popularity.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white rounded shadow p-6 mt-8">
      <h2 className="text-2xl font-bold mb-4 text-center">Book Popularity Predictor</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block mb-1 font-medium">Number of Pages</label>
          <input
            type="number"
            min="1"
            required
            value={pages}
            onChange={e => setPages(e.target.value)}
            className="w-full border rounded px-3 py-2"
            placeholder="e.g. 300"
          />
        </div>
        <div>
          <label className="block mb-1 font-medium">Publication Year</label>
          <input
            type="number"
            min="1000"
            max={new Date().getFullYear()}
            required
            value={year}
            onChange={e => setYear(e.target.value)}
            className="w-full border rounded px-3 py-2"
            placeholder="e.g. 2020"
          />
        </div>
        <div>
          <label className="block mb-1 font-medium">Genre</label>
          <select
            value={genre}
            onChange={e => setGenre(e.target.value)}
            className="w-full border rounded px-3 py-2"
          >
            {genres.map(g => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
        </div>
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:opacity-50"
          disabled={loading}
        >
          {loading ? 'Predicting...' : 'Predict Popularity'}
        </button>
      </form>
      {error && <div className="text-red-600 mt-4 text-center">{error}</div>}
      {popularity !== null && !error && (
        <div className="mt-6 text-center">
          <div className="text-lg font-semibold">Predicted Popularity Score:</div>
          <div className="text-3xl text-green-700 font-bold">{popularity}</div>
        </div>
      )}
    </div>
  );
}
