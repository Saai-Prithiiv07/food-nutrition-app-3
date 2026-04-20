import axios from 'axios';

const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

export async function searchMeals(query) {
  const trimmed = query?.trim();
  if (!trimmed) return [];
  const response = await axios.get(`${BASE_URL}/search.php`, {
    params: { s: trimmed },
  });
  return response.data.meals || [];
}

export async function getMealDetail(id) {
  const response = await axios.get(`${BASE_URL}/lookup.php`, {
    params: { i: id },
  });
  return response.data.meals?.[0] || null;
}
