import { useState, useMemo } from 'react';

const PAGE_SIZE = 8;

export function usePagination(items) {
  const [page, setPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);

  const paged = useMemo(
    () => items.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE),
    [items, safePage]
  );

  return {
    paged,
    page: safePage,
    totalPages,
    setPage,
    hasPrev: safePage > 1,
    hasNext: safePage < totalPages,
  };
}
