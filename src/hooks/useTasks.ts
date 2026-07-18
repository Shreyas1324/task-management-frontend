import { useState, useCallback, useRef } from 'react';
import { taskService } from '../services/task.service';
import type { Task, Pagination, TaskQueryParams } from '../types';
import { extractErrorMessage } from '../utils';
import { toast } from 'react-toastify';

interface UseTasksReturn {
  tasks: Task[];
  pagination: Pagination | null;
  isLoading: boolean;
  isSubmitting: boolean;
  fetchTasks: (params?: TaskQueryParams) => Promise<void>;
  createTask: (title: string, description?: string) => Promise<boolean>;
  updateTask: (id: string, data: Partial<Pick<Task, 'title' | 'description' | 'completed'>>) => Promise<boolean>;
  deleteTask: (id: string) => Promise<boolean>;
  toggleComplete: (task: Task) => Promise<void>;
}

export const useTasks = (): UseTasksReturn => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [pagination, setPagination] = useState<Pagination | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchingRef = useRef(false);

  const fetchTasks = useCallback(async (params: TaskQueryParams = {}) => {
    if (fetchingRef.current) return;
    fetchingRef.current = true;
    setIsLoading(true);
    try {
      const res = await taskService.getTasks(params);
      setTasks(res.data.tasks);
      setPagination(res.data.pagination);
    } catch (err) {
      toast.error(extractErrorMessage(err));
    } finally {
      setIsLoading(false);
      fetchingRef.current = false;
    }
  }, []);

  const createTask = useCallback(async (title: string, description?: string): Promise<boolean> => {
    setIsSubmitting(true);
    try {
      const res = await taskService.createTask({ title, description, completed: false });
      setTasks((prev) => [res.data, ...prev]);
      setPagination((prev) => prev ? { ...prev, total: prev.total + 1 } : prev);
      toast.success('Task created successfully!');
      return true;
    } catch (err) {
      toast.error(extractErrorMessage(err));
      return false;
    } finally {
      setIsSubmitting(false);
    }
  }, []);

  const updateTask = useCallback(
    async (id: string, data: Partial<Pick<Task, 'title' | 'description' | 'completed'>>): Promise<boolean> => {
      setIsSubmitting(true);
      try {
        const res = await taskService.updateTask(id, data);
        setTasks((prev) => prev.map((t) => (t.id === id ? res.data : t)));
        toast.success('Task updated successfully!');
        return true;
      } catch (err) {
        toast.error(extractErrorMessage(err));
        return false;
      } finally {
        setIsSubmitting(false);
      }
    },
    [],
  );

  const deleteTask = useCallback(async (id: string): Promise<boolean> => {
    setIsSubmitting(true);
    try {
      await taskService.deleteTask(id);
      setTasks((prev) => prev.filter((t) => t.id !== id));
      setPagination((prev) => prev ? { ...prev, total: Math.max(0, prev.total - 1) } : prev);
      toast.success('Task deleted.');
      return true;
    } catch (err) {
      toast.error(extractErrorMessage(err));
      return false;
    } finally {
      setIsSubmitting(false);
    }
  }, []);

  const toggleComplete = useCallback(async (task: Task): Promise<void> => {
    setTasks((prev) => prev.map((t) => (t.id === task.id ? { ...t, completed: !t.completed } : t)));
    try {
      const res = await taskService.updateTask(task.id, { completed: !task.completed });
      setTasks((prev) => prev.map((t) => (t.id === task.id ? res.data : t)));
    } catch (err) {
      setTasks((prev) => prev.map((t) => (t.id === task.id ? task : t)));
      toast.error(extractErrorMessage(err));
    }
  }, []);

  return { tasks, pagination, isLoading, isSubmitting, fetchTasks, createTask, updateTask, deleteTask, toggleComplete };
};
