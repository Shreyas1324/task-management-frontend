import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import type { Task } from '../../types';

interface TaskFormValues {
  title: string;
  description?: string;
}

interface TaskFormModalProps {
  isOpen: boolean;
  editingTask?: Task | null;
  isSubmitting: boolean;
  onSubmit: (title: string, description?: string) => Promise<boolean>;
  onClose: () => void;
}

export const TaskFormModal: React.FC<TaskFormModalProps> = ({
  isOpen,
  editingTask,
  isSubmitting,
  onSubmit,
  onClose,
}) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TaskFormValues>();

  useEffect(() => {
    if (isOpen) {
      if (editingTask) {
        reset({ title: editingTask.title, description: editingTask.description ?? '' });
      } else {
        reset({ title: '', description: '' });
      }
    }
  }, [isOpen, editingTask, reset]);

  const onFormSubmit = async (values: TaskFormValues) => {
    const ok = await onSubmit(values.title, values.description || undefined);
    if (ok) onClose();
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="task-form-title"
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />

      <div className="relative glass rounded-2xl p-6 w-full max-w-md shadow-2xl animate-fade-in">
        <div className="flex items-center justify-between mb-5">
          <h2 id="task-form-title" className="text-lg font-semibold text-slate-100">
            {editingTask ? 'Edit Task' : 'Create New Task'}
          </h2>
          <button
            id="task-form-close-btn"
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:text-slate-300 hover:bg-slate-700/60 transition-all"
            aria-label="Close modal"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit(onFormSubmit)} noValidate>
          <div className="mb-4">
            <label htmlFor="task-title-input" className="block text-xs font-medium text-slate-400 mb-1.5">
              Title <span className="text-red-400">*</span>
            </label>
            <input
              id="task-title-input"
              type="text"
              className={`input-field ${errors.title ? 'error' : ''}`}
              placeholder="e.g. Buy groceries"
              {...register('title', {
                required: 'Title is required',
                minLength: { value: 2, message: 'Title must be at least 2 characters' },
              })}
            />
            {errors.title && (
              <p className="text-xs text-red-400 mt-1.5">{errors.title.message}</p>
            )}
          </div>

          <div className="mb-6">
            <label htmlFor="task-description-input" className="block text-xs font-medium text-slate-400 mb-1.5">
              Description <span className="text-slate-600">(optional)</span>
            </label>
            <textarea
              id="task-description-input"
              className="input-field resize-none"
              placeholder="Add more details..."
              rows={3}
              {...register('description')}
            />
          </div>

          <div className="flex gap-3 justify-end">
            <button
              id="task-form-cancel-btn"
              type="button"
              className="btn-secondary"
              onClick={onClose}
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              id="task-form-submit-btn"
              type="submit"
              className="btn-primary"
              disabled={isSubmitting}
            >
              {isSubmitting ? <span className="spinner" /> : null}
              {editingTask ? 'Save Changes' : 'Create Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
