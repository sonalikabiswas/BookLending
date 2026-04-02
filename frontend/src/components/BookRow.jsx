export function BookRow({ book, onToggleAvailability, onDelete, onClick }) {
  return (
    <tr className="book-row" onClick={() => onClick(book)} title="Click to view details">
      <td>{book.title}</td>
      <td>{book.owner}</td>
      <td>
        <span className={`badge ${book.isAvailable ? 'badge--available' : 'badge--unavailable'}`}>
          {book.isAvailable ? 'Available' : 'Borrowed'}
        </span>
      </td>
      <td className="actions" onClick={(e) => e.stopPropagation()}>
        <button
          className="btn btn--sm btn--secondary"
          onClick={() => onToggleAvailability(book.id, book.isAvailable)}
          title={book.isAvailable ? 'Mark as borrowed' : 'Mark as available'}
        >
          {book.isAvailable ? 'Borrow' : 'Return'}
        </button>
        <button
          className="btn btn--sm btn--danger"
          onClick={() => onDelete(book.id)}
          title="Delete book"
        >
          ✕
        </button>
      </td>
    </tr>
  );
}
