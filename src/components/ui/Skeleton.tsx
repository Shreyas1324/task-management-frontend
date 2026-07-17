import React from 'react';

// Simple skeleton block for loading states
interface SkeletonProps {
  className?: string;
}

export const Skeleton: React.FC<SkeletonProps> = ({ className = '' }) => (
  <div
    className={`animate-pulse-soft rounded-lg bg-slate-700/50 ${className}`}
    aria-hidden="true"
  />
);

export const TaskCardSkeleton: React.FC = () => (
  <div className="card p-5">
    <div className="flex items-start gap-3">
      <Skeleton className="w-5 h-5 mt-0.5 rounded-full flex-shrink-0" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-3 w-1/2" />
      </div>
      <div className="flex gap-2">
        <Skeleton className="w-8 h-8 rounded-md" />
        <Skeleton className="w-8 h-8 rounded-md" />
      </div>
    </div>
  </div>
);
