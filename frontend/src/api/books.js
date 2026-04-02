const BASE_URL = 'http://localhost:5000/api';

async function request(path, options) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `HTTP ${res.status}`);
  }
  if (res.status === 204) return undefined;
  return res.json();
}

export const booksApi = {
  getAll: (search, available) => {
    const params = new URLSearchParams();
    if (search) params.set('search', search);
    if (available !== null && available !== undefined)
      params.set('available', String(available));
    const qs = params.toString();
    return request(`/books${qs ? `?${qs}` : ''}`);
  },

  create: (data) =>
    request('/books', { method: 'POST', body: JSON.stringify(data) }),

  updateAvailability: (id, isAvailable) =>
    request(`/books/${id}/availability`, {
      method: 'PATCH',
      body: JSON.stringify({ isAvailable }),
    }),

  delete: (id) =>
    request(`/books/${id}`, { method: 'DELETE' }),
};
