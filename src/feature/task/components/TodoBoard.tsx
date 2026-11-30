import { useMemo, useState } from 'react';
import { Calendar } from './calendar.tsx';
import { DayTasks } from './DayTasks.tsx';
import { useTasks } from '../hooks/useTask.tsx'
import { toISODate } from '@/lib/TaskServise.ts';

export function TodoBoard({ userId }: { userId: string }) {
  const [cursor, setCursor] = useState(() => new Date());
  const [selected, setSelected] = useState(() => toISODate(new Date()));

  const { tasksByDate, isLoading, error, addTask, toggle, remove } = useTasks(
    userId,
    cursor.getFullYear(),
    cursor.getMonth()
  );

  const markers = useMemo(
    () =>
      new Map<string, number>(
        [...tasksByDate].map(([date, list]) => [date, list.length])
      ),
    [tasksByDate]
  );

  function handleCursorChange(d: Date) {
    setCursor(d);
    setSelected(toISODate(d));
  }

  return (
    <div className="todo-board">
      <Calendar
        cursor={cursor}
        onCursorChange={handleCursorChange}
        selected={selected}
        onSelect={setSelected}   
        markers={markers}
      />

      <DayTasks
        date={selected}
        tasks={tasksByDate.get(selected) ?? []} 
        isLoading={isLoading}
        error={error}
        onAdd={(title) => addTask(title, selected)} 
        onToggle={toggle}
        onRemove={remove}
      />
    </div>
  );
}