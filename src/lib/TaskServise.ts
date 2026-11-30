import Database from '@tauri-apps/plugin-sql';
import type { Task, TaskRow } from '../feature/type.ts';

let sqlite: Database | null = null; 

export async function getSqliteDB(): Promise<Database> {
  if (!sqlite) {
    sqlite = await Database.load('sqlite:todo.db');

    await sqlite.execute(`
      CREATE TABLE IF NOT EXISTS tasks (
        id          INTEGER PRIMARY KEY AUTOINCREMENT, -- уникальный номер, растёт сам
        user_id     INTEGER NOT NULL,                  -- чьи задачи (id из таблицы user)
        title       TEXT    NOT NULL,                  -- заголовок, пустым быть не может
        description TEXT,                              -- описание, может быть NULL
        due_date    TEXT    NOT NULL,                  -- день задачи 'YYYY-MM-DD'
        is_done     INTEGER NOT NULL DEFAULT 0,        -- 0 = не сделана, 1 = сделана
        created_at  TEXT    NOT NULL DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await sqlite.execute(
      'CREATE INDEX IF NOT EXISTS idx_tasks_user_date ON tasks (user_id, due_date)'
    );
  }
  return sqlite;
}

function toTask(row: TaskRow): Task {
  return {
    id: row.id,
    userId: row.user_id,
    title: row.title,
    description: row.description,
    dueDate: row.due_date,
    isDone: row.is_done === 1, 
  };
}

export async function createTask(
  userId: string,
  title: string,
  dueDate: string,
  description: string | null = null
): Promise<number> {
  const db = await getSqliteDB();                 
  const result = await db.execute(                
    'INSERT INTO tasks (user_id, title, description, due_date) VALUES ($1, $2, $3, $4)',
    [userId, title, description, dueDate]         
  );
  return result.lastInsertId as number;           
}

export async function getTasksInRange(
  userId: string,
  from: string, 
  to: string   
): Promise<Task[]> {
  const db = await getSqliteDB();
  const rows = await db.select<TaskRow[]>(
    `SELECT * FROM tasks
     WHERE user_id = $1 AND due_date >= $2 AND due_date < $3
     ORDER BY due_date, id`,
    [userId, from, to]
  );
  return rows.map(toTask);
}

export async function toggleTask(taskId: number, isDone: boolean): Promise<void> {
  const db = await getSqliteDB();
  await db.execute('UPDATE tasks SET is_done = $1 WHERE id = $2', [isDone ? 1 : 0, taskId]);
}

export async function deleteTask(taskId: number): Promise<void> {
  const db = await getSqliteDB();
  await db.execute('DELETE FROM tasks WHERE id = $1', [taskId]);
}

export function toISODate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0'); 
  const day = String(d.getDate()).padStart(2, '0');   
  return `${y}-${m}-${day}`;
}