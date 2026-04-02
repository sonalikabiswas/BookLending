import { useState } from 'react';
import { useBooks } from './hooks/useBooks';
import { FilterBar } from './components/FilterBar';
import { BookTable } from './components/BookTable';
import { AddBookModal } from './components/AddBookModal';
import { BookDetailModal } from './components/BookDetailModal';
import './App.css';

export default function App() {
  const [filter, setFilter] = useState({ search: '', available: null });
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);

  const { books, loading, error, addBook, toggleAvailability, deleteBook } = useBooks(filter);

  return (
    <div className="app">
      <header className="app__header">
        <h1 className="app__title">📚 Library</h1>
        <p className="app__subtitle">Crumb-to-Crumb Book Lending</p>
      </header>

      <main className="app__main">
        <FilterBar filter={filter} onChange={setFilter} />

        {error && (
          <div className="alert alert--error" role="alert">
            {error}
          </div>
        )}

        {loading ? (
          <p className="loading">Loading books…</p>
        ) : (
          <BookTable
            books={books}
            onToggleAvailability={toggleAvailability}
            onDelete={deleteBook}
            onSelect={setSelectedBook}
          />
        )}
      </main>

      <button
        className="btn btn--fab"
        onClick={() => setShowAddModal(true)}
        aria-label="Add a book"
        title="Add Book"
      >
        + Add Book
      </button>

      {showAddModal && (
        <AddBookModal onAdd={addBook} onClose={() => setShowAddModal(false)} />
      )}

      {selectedBook && (
        <BookDetailModal
          book={selectedBook}
          onClose={() => setSelectedBook(null)}
          onToggleAvailability={toggleAvailability}
          onDelete={deleteBook}
        />
      )}
    </div>
  );
}
