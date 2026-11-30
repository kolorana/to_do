import { useState } from 'react';
import type { SyntheticEvent } from 'react';
import type { Task } from '@/feature/type';

interface DayTasksProps {
  date: string;                          
  tasks: Task[];                         
  isLoading: boolean;
  error: string | null;
  onAdd: (title: string) => Promise<void>;
  onToggle: (task: Task) => Promise<void>;
  onRemove: (id: number) => Promise<void>;
}

export function DayTasks({ date, tasks, isLoading, error, onAdd, onToggle, onRemove }: DayTasksProps) {
  const [title, setTitle] = useState(''); 

  const [y, m, d] = date.split('-').map(Number);
  const heading = new Intl.DateTimeFormat('ru-RU', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(new Date(y, m - 1, d)); 

  async function handleSubmit(e: SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = title.trim()
    if (!trimmed) return;
    await onAdd(trimmed);
    setTitle('');
  }

  return (
    <section className="day-tasks">
      <h3>{heading}</h3>

      {error && <p className="error">{error}</p>}
      {isLoading && <p>Загрузка…</p>}
      {!isLoading && tasks.length === 0 && <p className="muted">На этот день задач нет</p>}

      <ul>
        {tasks.map((t) => (
          <li key={t.id} className={t.isDone ? 'done' : ''}>
            <label>
              <input
                type="checkbox"
                checked={t.isDone}
                onChange={() => onToggle(t)}
              />
              {t.title}
            </label>
            <button onClick={() => onRemove(t.id)} aria-label="Удалить">✕</button>
          </li>
        ))}
      </ul>

      <form onSubmit={handleSubmit}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Новая задача"
        />
        <button type="submit">Добавить</button>
      </form>
    </section>
  );
}