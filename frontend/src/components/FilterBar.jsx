export function FilterBar({ filter, onChange }) {
  return (
    <div className="filter-bar">
      <label className="filter-bar__label" htmlFor="book-search">
        Book Search:
      </label>
      <input
        id="book-search"
        type="text"
        className="input"
        placeholder="Search by title…"
        value={filter.search}
        onChange={(e) => onChange({ ...filter, search: e.target.value })}
      />
      <div className="filter-bar__availability" role="group" aria-label="Availability filter">
        {[
          { label: 'All', value: null },
          { label: 'Available', value: true },
          { label: 'Borrowed', value: false },
        ].map(({ label, value }) => (
          <button
            key={label}
            className={`btn btn--sm ${filter.available === value ? 'btn--primary' : 'btn--secondary'}`}
            onClick={() => onChange({ ...filter, available: value })}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
