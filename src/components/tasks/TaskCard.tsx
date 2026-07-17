import React, { useState } from 'react';
import type { Task } from '../../types';
import { ConfirmDialog } from '../ui/ConfirmDialog';

interface TaskCardProps {
  task: Task;
  onToggleComplete: (task: Task) => Promise<void>;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => Promise<boolean>;
}

export const TaskCard: React.FC<TaskCardProps> = ({ task, onToggleComplete, onEdit, onDelete }) => {
  const [showConfirm, setShowConfirm] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isToggling, setIsToggling] = useState(false);

  const handleToggle = async () => {
    if (isToggling) return;
    setIsToggling(true);
    await onToggleComplete(task);
    setIsToggling(false);
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    const ok = await onDelete(task.id);
    if (!ok) setIsDeleting(false);
    setShowConfirm(false);
  };

  const formattedDate = new Date(task.createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <>
      <div className={`card p-5 animate-fade-in group ${task.completed ? 'opacity-70' : ''}`}>
        <div className="flex items-start gap-3">
          <button
            id={`toggle-task-${task.id}`}
            onClick={handleToggle}
            disabled={isToggling}
            className="flex-shrink-0 mt-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-200 cursor-pointer"
            style={{
              borderColor: task.completed ? '#6366f1' : 'rgba(148,163,184,0.3)',
              backgroundColor: task.completed ? '#6366f1' : 'transparent',
            }}
            aria-label={task.completed ? 'Mark as pending' : 'Mark as completed'}
          >
            {task.completed && (
              <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            )}
            {isToggling && !task.completed && (
              <div className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse-soft" />
            )}
          </button>

          <div className="flex-1 min-w-0">
            <h3
              className={`text-sm font-medium leading-snug truncate transition-colors ${
                task.completed ? 'text-slate-500 line-through' : 'text-slate-100'
              }`}
            >
              {task.title}
            </h3>
            {task.description && (
              <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">{task.description}</p>
            )}
            <div className="flex items-center gap-2 mt-2">
              <span className="text-xs text-slate-600">{formattedDate}</span>
              {task.completed && (
                <span className="inline-flex items-center gap-1 text-xs text-emerald-400 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Completed
                </span>
              )}
            </div>
          </div>

          <div className="flex gap-1.5 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              id={`edit-task-${task.id}`}
              onClick={() => onEdit(task)}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:text-slate-300 hover:bg-slate-700/60 transition-all"
              aria-label="Edit task"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </button>
            <button
              id={`delete-task-${task.id}`}
              onClick={() => setShowConfirm(true)}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:text-red-400 hover:bg-red-400/10 transition-all"
              aria-label="Delete task"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <ConfirmDialog
        isOpen={showConfirm}
        title="Delete Task"
        message={`Are you sure you want to delete "${task.title}"? This action cannot be undone.`}
        confirmLabel="Delete"
        onConfirm={handleDelete}
        onCancel={() => setShowConfirm(false)}
        isLoading={isDeleting}
      />
    </>
  );
};
