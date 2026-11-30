import { load } from "@tauri-apps/plugin-store";
import type { User } from "@/feature/type.ts";
import Database from "@tauri-apps/plugin-sql";

let db: Database | null = null;

async function getPostgreDB() {
  if (!db) {
    db = await Database.load('postgres://postgres:111@localhost/todo_app');
  }
  return db;
}

const SESSION_FILE = 'session.json';
const SESSION_KEY = 'auth_user';

export async function loginRequest(login: string, password: string): Promise<User> {
  const database = await getPostgreDB();

  const rows = await database.select<User[]>(
    'SELECT id, login, role FROM "user" WHERE login = $1 AND password = $2',
    [login, password]
  );

  if (rows.length === 0) {
    throw new Error('Неверный логин или пароль');
  }

  return rows[0];
}
export async function logoutRequest(): Promise<void> {
  await new Promise((r) => setTimeout(r, 100));
}

export async function saveSession(user: User): Promise<void> {
  const store = await load(SESSION_FILE, { autoSave: true });
  await store.set(SESSION_KEY, user);
}

export async function loadSession(): Promise<User | null> {
  try {
    const store = await load(SESSION_FILE, { autoSave: true });
    const saved = await store.get<User>(SESSION_KEY);
    return saved ?? null;
  } catch {
    return null;
  }
}

export async function clearSession(): Promise<void> {
  try{
    const store = await load(SESSION_FILE, { autoSave: true});
    await store.delete(SESSION_KEY);
  }catch {
    
  }
}