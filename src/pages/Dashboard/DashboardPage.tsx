import React, { useEffect, useState, useCallback, useRef } from 'react';
import { Navbar } from '../../components/layout/Navbar';
import { TaskCard } from '../../components/tasks/TaskCard';
import { TaskFormModal } from '../../components/tasks/TaskFormModal';
import { EmptyState } from '../../components/tasks/EmptyState';
import { TaskCardSkeleton } from '../../components/ui/Skeleton';
import { PaginationControls } from '../../components/common/PaginationControls';
import { useTasks } from '../../hooks/useTasks';
import type { Task } from '../../types';
import { TASK_FILTERS, type TaskFilter } from '../../constants';
import { useAuth } from '../../context/AuthContext';

const FILTER_OPTIONS: { label: string; value: TaskFilter }[] = [
  { label: 'All', value: TASK_FILTERS.ALL },
  { label: 'Pending', value: TASK_FILTERS.PENDING },
  { label: 'Completed', value: TASK_FILTERS.COMPLETED },
];

const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const { tasks, pagination, isLoading, isSubmitting, fetchTasks, createTask, updateTask, deleteTask, toggleComplete } = useTasks();

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<TaskFilter>(TASK_FILTERS.ALL);
  const [page, setPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const searchTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const buildParams = useCallback(
    (overrides: { page?: number; search?: string; filter?: TaskFilter } = {}) => {
      const activeFilter = overrides.filter ?? filter;
      const params: Record<string, unknown> = {
        page: overrides.page ?? page,
        limit: 10,
      };
      const activeSearch = overrides.search !== undefined ? overrides.search : search;
      if (activeSearch.trim()) params.search = activeSearch.trim();
      if (activeFilter === TASK_FILTERS.COMPLETED) params.completed = true;
      if (activeFilter === TASK_FILTERS.PENDING) params.completed = false;
      return params;
    },
    [filter, page, search],
  );

  useEffect(() => {
    fetchTasks(buildParams());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearch(value);
    setPage(1);
    if (searchTimerRef.current) clearTimeout(searchTimerRef.current);
    searchTimerRef.current = setTimeout(() => {
      fetchTasks(buildParams({ page: 1, search: value }));
    }, 400);
  };

  const handleFilterChange = (newFilter: TaskFilter) => {
    setFilter(newFilter);
    setPage(1);
    fetchTasks(buildParams({ page: 1, filter: newFilter }));
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
    fetchTasks(buildParams({ page: newPage }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenCreate = () => {
    setEditingTask(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (task: Task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const handleModalSubmit = async (title: string, description?: string): Promise<boolean> => {
    if (editingTask) {
      return updateTask(editingTask.id, { title, description });
    }
    return createTask(title, description);
  };

  const completedCount = tasks.filter((t) => t.completed).length;
  const hasFilters = !!(search.trim() || filter !== TASK_FILTERS.ALL);

  return (
    <div className="min-h-screen">
      <Navbar taskStats={{ total: pagination?.total ?? tasks.length, completed: completedCount }} />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <div className="mb-8 animate-fade-in">
          <h1 className="text-2xl font-bold text-slate-100">
            {getGreeting()},{' '}
            <span className="gradient-text">{user?.name?.split(' ')[0] ?? 'there'}</span>
          </h1>
          <p className="text-sm text-slate-500 mt-1">Here's what's on your plate today.</p>
        </div>

        {pagination && (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6 animate-fade-in">
            <StatCard
              label="Total Tasks"
              value={pagination.total}
              icon={<TaskIcon />}
              accent="indigo"
            />
            <StatCard
              label="Completed"
              value={tasks.filter((t) => t.completed).length}
              icon={<CheckIcon />}
              accent="emerald"
            />
            <StatCard
              label="Pending"
              value={tasks.filter((t) => !t.completed).length}
              icon={<ClockIcon />}
              accent="amber"
              className="col-span-2 sm:col-span-1"
            />
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3 mb-6 animate-slide-in">
          <div className="relative flex-1">
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              id="task-search-input"
              type="search"
              value={search}
              onChange={handleSearchChange}
              placeholder="Search tasks..."
              className="input-field !pl-9"
            />
          </div>

          <div className="flex items-center glass-light rounded-lg p-1 gap-1">
            {FILTER_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                id={`filter-${opt.value}-btn`}
                onClick={() => handleFilterChange(opt.value)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                  filter === opt.value
                    ? 'gradient-primary text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <button
            id="create-task-btn"
            onClick={handleOpenCreate}
            className="btn-primary flex-shrink-0"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
            </svg>
            Add Task
          </button>
        </div>

        <div className="space-y-3">
          {isLoading ? (
            Array.from({ length: 4 }).map((_, i) => <TaskCardSkeleton key={i} />)
          ) : tasks.length === 0 ? (
            <EmptyState hasFilters={hasFilters} />
          ) : (
            tasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onToggleComplete={toggleComplete}
                onEdit={handleOpenEdit}
                onDelete={deleteTask}
              />
            ))
          )}
        </div>

        {!isLoading && pagination && (
          <PaginationControls
            pagination={pagination}
            onPageChange={handlePageChange}
            isLoading={isLoading}
          />
        )}
      </main>

      <TaskFormModal
        isOpen={isModalOpen}
        editingTask={editingTask}
        isSubmitting={isSubmitting}
        onSubmit={handleModalSubmit}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};

const getGreeting = (): string => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
};

interface StatCardProps {
  label: string;
  value: number;
  icon: React.ReactNode;
  accent: 'indigo' | 'emerald' | 'amber';
  className?: string;
}

const accentMap = {
  indigo: { bg: 'bg-indigo-500/10', text: 'text-indigo-400', ring: 'border-indigo-500/20' },
  emerald: { bg: 'bg-emerald-500/10', text: 'text-emerald-400', ring: 'border-emerald-500/20' },
  amber: { bg: 'bg-amber-500/10', text: 'text-amber-400', ring: 'border-amber-500/20' },
};

const StatCard: React.FC<StatCardProps> = ({ label, value, icon, accent, className = '' }) => {
  const cls = accentMap[accent];
  return (
    <div className={`card p-4 ${className}`}>
      <div className="flex items-center gap-3">
        <div className={`w-9 h-9 rounded-xl ${cls.bg} border ${cls.ring} flex items-center justify-center flex-shrink-0 ${cls.text}`}>
          {icon}
        </div>
        <div>
          <p className="text-xl font-bold text-slate-100">{value}</p>
          <p className="text-xs text-slate-500">{label}</p>
        </div>
      </div>
    </div>
  );
};

const TaskIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
  </svg>
);

const CheckIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const ClockIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

export default DashboardPage;
