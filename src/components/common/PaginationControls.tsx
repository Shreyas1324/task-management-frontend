import React from 'react';
import type { Pagination } from '../../types';

interface PaginationControlsProps {
  pagination: Pagination;
  onPageChange: (page: number) => void;
  isLoading?: boolean;
}

export const PaginationControls: React.FC<PaginationControlsProps> = ({
  pagination,
  onPageChange,
  isLoading = false,
}) => {
  const { page, totalPages, total, limit } = pagination;

  if (totalPages <= 1) return null;

  const start = (page - 1) * limit + 1;
  const end = Math.min(page * limit, total);

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mt-6 pt-4 border-t border-slate-700/50">
      <p className="text-xs text-slate-500">
        Showing <span className="text-slate-400 font-medium">{start}–{end}</span> of{' '}
        <span className="text-slate-400 font-medium">{total}</span> tasks
      </p>

      <div className="flex items-center gap-1">
        <button
          id="pagination-prev-btn"
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1 || isLoading}
          className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-200 hover:bg-slate-700/60 disabled:opacity-40 disabled:cursor-not-allowed transition-all text-sm"
          aria-label="Previous page"
        >
          ‹
        </button>

        {pages.map((p) => (
          <button
            key={p}
            id={`pagination-page-${p}-btn`}
            onClick={() => onPageChange(p)}
            disabled={isLoading}
            className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-medium transition-all ${
              p === page
                ? 'gradient-primary text-white'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700/60'
            }`}
            aria-current={p === page ? 'page' : undefined}
          >
            {p}
          </button>
        ))}

        <button
          id="pagination-next-btn"
          onClick={() => onPageChange(page + 1)}
          disabled={page >= totalPages || isLoading}
          className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-200 hover:bg-slate-700/60 disabled:opacity-40 disabled:cursor-not-allowed transition-all text-sm"
          aria-label="Next page"
        >
          ›
        </button>
      </div>
    </div>
  );
};
