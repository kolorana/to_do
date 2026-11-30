import { useState, useEffect, useCallback, useMemo } from 'react';
import type { Task } from '@/feature/type.ts';
import {
  getTasksInRange, createTask, toggleTask, deleteTask, toISODate,
} from '@/lib/TaskServise';

export function useTasks(userId: string, year: number, month: number) {

  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    setIsLoading(true);
    try {
      const from = toISODate(new Date(year, month, 1));
      const to = toISODate(new Date(year, month + 1, 1));
      setTasks(await getTasksInRange(userId, from, to));
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Ошибка загрузки задач');
    } finally {
      setIsLoading(false);
    }
  }, [userId, year, month]);

  useEffect(() => { reload(); }, [reload]);

  const tasksByDate = useMemo(() => {
    const map = new Map<string, Task[]>();
    for (const t of tasks) {
      const list = map.get(t.dueDate) ?? [];
      list.push(t);
      map.set(t.dueDate, list);
    }
    return map;
  }, [tasks]);

  const addTask = useCallback(async (title: string, dueDate: string, description?: string) => {
    await createTask(userId, title, dueDate, description ?? null);
    await reload();
  }, [userId, reload]);

  const toggle = useCallback(async (task: Task) => {
    await toggleTask(task.id, !task.isDone);
    await reload();
  }, [reload]);

  const remove = useCallback(async (taskId: number) => {
    await deleteTask(taskId);
    await reload();
  }, [reload]);

  return { tasks, tasksByDate, isLoading, error, addTask, toggle, remove };
}


export function ProjectPapka(){
  
}