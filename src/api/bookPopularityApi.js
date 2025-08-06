// bookPopularityApi.js
// API utility for calling the FastAPI book popularity endpoint

/**
 * Call the /predict-popularity endpoint of the AI backend
 * @param {number} pages
 * @param {number} year
 * @param {string} genre
 * @returns {Promise<number>} popularity
 */
export async function getBookPopularity(pages, year, genre) {
  const response = await fetch('http://localhost:8000/predict-popularity', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ pages, year, genre })
  });
  if (!response.ok) {
    throw new Error('Failed to get popularity prediction');
  }
  const data = await response.json();
  return data.popularity;
}
