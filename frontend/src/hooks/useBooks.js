import { useState, useEffect, useCallback } from 'react';
import { booksApi } from '../api/books';

export function useBooks(filter) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchBooks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await booksApi.getAll(filter.search || undefined, filter.available);
      setBooks(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load books');
    } finally {
      setLoading(false);
    }
  }, [filter.search, filter.available]);

  

  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);

  const addBook = async (request) => {
    const book = await booksApi.create(request);
    setBooks((prev) => [...prev, book]);
    return book;
  };

  const toggleAvailability = async (id, current) => {
    const updated = await booksApi.updateAvailability(id, !current);
    setBooks((prev) => prev.map((b) => (b.id === id ? updated : b)));
  };

  const deleteBook = async (id) => {
    await booksApi.delete(id);
    setBooks((prev) => prev.filter((b) => b.id !== id));
  };

  return { books, loading, error, addBook, toggleAvailability, deleteBook, refetch: fetchBooks };
}
