import { BookRow } from './BookRow';
import { usePagination } from '../hooks/usePagination';

export function BookTable({ books, onToggleAvailability, onDelete, onSelect }) {
  const { paged, page, totalPages, setPage, hasPrev, hasNext } = usePagination(books);

  if (books.length === 0) {
    return <p className="empty-state">No books found.</p>;
  }

  return (
    <div className="table-wrapper">
      <table className="book-table">
        <thead>
          <tr>
            <th>Book</th>
            <th>Owner</th>
            <th>Availability</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {paged.map((book) => (
            <BookRow
              key={book.id}
              book={book}
              onToggleAvailability={onToggleAvailability}
              onDelete={onDelete}
              onClick={onSelect}
            />
          ))}
        </tbody>
      </table>

      {totalPages > 1 && (
        <div className="pagination">
          <button className="btn btn--sm btn--secondary" disabled={!hasPrev} onClick={() => setPage((p) => p - 1)}>
            ← Prev
          </button>
          <span className="pagination__info">{page} of {totalPages}</span>
          <button className="btn btn--sm btn--secondary" disabled={!hasNext} onClick={() => setPage((p) => p + 1)}>
            Next →
          </button>
        </div>
      )}
    </div>
  );
}
