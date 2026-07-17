import React from 'react';

interface EmptyStateProps {
  hasFilters: boolean;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ hasFilters }) => (
  <div className="flex flex-col items-center justify-center py-16 text-center animate-fade-in">
    <div className="relative mb-6">
      <div className="w-20 h-20 rounded-2xl bg-indigo-500/10 flex items-center justify-center">
        <svg className="w-10 h-10 text-indigo-400/60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
          />
        </svg>
      </div>
    </div>

    <h3 className="text-base font-semibold text-slate-300 mb-1">
      {hasFilters ? 'No tasks found' : 'No tasks yet'}
    </h3>
    <p className="text-sm text-slate-500 max-w-xs leading-relaxed">
      {hasFilters
        ? 'Try adjusting your search or filter to find what you are looking for.'
        : 'Create your first task to get started. Stay organized and productive!'}
    </p>
  </div>
);
