export function BookDetailModal({ book, onClose, onToggleAvailability, onDelete }) {
  const handleBackdrop = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  const handleDelete = () => {
    onDelete(book.id);
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={handleBackdrop} role="dialog" aria-modal="true" aria-labelledby="detail-modal-title">
      <div className="modal">
        <div className="modal__header">
          <h2 id="detail-modal-title" className="modal__title">{book.title}</h2>
          <button className="btn btn--ghost" onClick={onClose} aria-label="Close">✕</button>
        </div>
        <div className="modal__body">
          <dl className="detail-list">
            <dt>Owner</dt>
            <dd>{book.owner}</dd>
            <dt>Status</dt>
            <dd>
              <span className={`badge ${book.isAvailable ? 'badge--available' : 'badge--unavailable'}`}>
                {book.isAvailable ? 'Available' : 'Borrowed'}
              </span>
            </dd>
            <dt>Added</dt>
            <dd>{new Date(book.createdAt).toLocaleDateString()}</dd>
          </dl>
        </div>
        <div className="modal__footer">
          <button className="btn btn--danger" onClick={handleDelete}>Delete Book</button>
          <button
            className="btn btn--primary"
            onClick={() => { onToggleAvailability(book.id, book.isAvailable); onClose(); }}
          >
            {book.isAvailable ? 'Mark as Borrowed' : 'Mark as Available'}
          </button>
        </div>
      </div>
    </div>
  );
}
