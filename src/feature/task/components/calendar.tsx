import { toISODate } from '@/lib/TaskServise.ts'; 

const WEEKDAYS = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

interface CalendarProps {
  cursor: Date;
  onCursorChange: (d: Date) => void;
  selected: string;
  onSelect: (iso: string) => void;
  markers?: Map<string, number>;
}

export function Calendar({ cursor, onCursorChange, selected, onSelect, markers }: CalendarProps) {
  const year = cursor.getFullYear();
  const month = cursor.getMonth();

  const title = new Intl.DateTimeFormat('ru-RU', { month: 'long', year: 'numeric' }).format(cursor);

  const offset = (new Date(year, month, 1).getDay() + 6) % 7;

  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells: (number | null)[] = [
    ...Array(offset).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  while (cells.length % 7 !== 0) cells.push(null);

  const todayIso = toISODate(new Date());

  const shiftMonth = (delta: number) => onCursorChange(new Date(year, month + delta, 1));

  return (
    <div className="calendar">
      <div className="calendar-header">
        <button onClick={() => shiftMonth(-1)} aria-label="Предыдущий месяц">‹</button>
        <strong className="calendar-title">{title}</strong>
        <button onClick={() => shiftMonth(1)} aria-label="Следующий месяц">›</button>
        <button onClick={() => onCursorChange(new Date())}>Сегодня</button>
      </div>

      <div className="calendar-grid">
        {/* Шапка с днями недели */}
        {WEEKDAYS.map((d) => (
          <div key={d} className="calendar-weekday">{d}</div>
        ))}

        {/* Сами дни */}
        {cells.map((day, i) => {
          if (day === null) return <div key={`empty-${i}`} />;

          const iso = toISODate(new Date(year, month, day));
          const count = markers?.get(iso) ?? 0;

          const classes = [
            'calendar-day',
            iso === selected ? 'selected' : '',
            iso === todayIso ? 'today' : '',
          ].join(' ');

          return (
            <button key={iso} className={classes} onClick={() => onSelect(iso)}>
              {day}
              {count > 0 && <span className="calendar-badge">{count}</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}