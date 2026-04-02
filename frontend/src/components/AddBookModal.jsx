import { useState } from 'react';

export function AddBookModal({ onAdd, onClose }) {
  const [title, setTitle] = useState('');
  const [owner, setOwner] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async () => {
    if (!title.trim() || !owner.trim()) {
      setError('Both title and owner are required.');
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      await onAdd({ title: title.trim(), owner: owner.trim() });
      onClose();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to add book');
    } finally {
      setSubmitting(false);
    }
  };

  const handleBackdrop = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div className="modal-backdrop" onClick={handleBackdrop} role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="modal">
        <div className="modal__header">
          <h2 id="modal-title" className="modal__title">Add a Book</h2>
          <button className="btn btn--ghost" onClick={onClose} aria-label="Close">✕</button>
        </div>
        <div className="modal__body">
          {error && <p className="error-message">{error}</p>}
          <label className="form-label" htmlFor="add-title">Title</label>
          <input
            id="add-title"
            className="input"
            type="text"
            placeholder="e.g. The Pragmatic Programmer"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            autoFocus
          />
          <label className="form-label" htmlFor="add-owner">Owner (your name)</label>
          <input
            id="add-owner"
            className="input"
            type="text"
            placeholder="e.g. Alice"
            value={owner}
            onChange={(e) => setOwner(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
          />
        </div>
        <div className="modal__footer">
          <button className="btn btn--secondary" onClick={onClose}>Cancel</button>
          <button className="btn btn--primary" onClick={handleSubmit} disabled={submitting}>
            {submitting ? 'Adding…' : 'Add Book'}
          </button>
        </div>
      </div>
    </div>
  );
}
