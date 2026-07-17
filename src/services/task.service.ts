import apiClient from './apiClient';
import type {
  TasksResponse,
  TaskResponse,
  CreateTaskPayload,
  UpdateTaskPayload,
  TaskQueryParams,
} from '../types';

export const taskService = {
  getTasks: async (params: TaskQueryParams = {}): Promise<TasksResponse> => {
    const query: Record<string, string | number | boolean> = {
      page: params.page ?? 1,
      limit: params.limit ?? 10,
    };
    if (params.search) query.search = params.search;
    if (params.completed !== undefined) query.completed = params.completed;

    const { data } = await apiClient.get<TasksResponse>('/tasks', { params: query });
    return data;
  },

  createTask: async (payload: CreateTaskPayload): Promise<TaskResponse> => {
    const { data } = await apiClient.post<TaskResponse>('/tasks', payload);
    return data;
  },

  updateTask: async (id: string, payload: UpdateTaskPayload): Promise<TaskResponse> => {
    const { data } = await apiClient.put<TaskResponse>(`/tasks/${id}`, payload);
    return data;
  },

  deleteTask: async (id: string): Promise<void> => {
    await apiClient.delete(`/tasks/${id}`);
  },
};
