import React from 'react';

interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const Spinner: React.FC<SpinnerProps> = ({ size = 'md', className = '' }) => {
  const cls = size === 'sm' ? 'spinner' : 'spinner-lg';
  return <div className={`${cls} ${className}`} role="status" aria-label="Loading" />;
};
