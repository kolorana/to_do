export interface User {
  id: string;
  login: string;
  role: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface Task {
  id: number;
  userId: number;
  title: string;
  description: string | null;
  dueDate: string;   
  isDone: boolean;
}

export interface TaskRow {
  id: number;
  user_id: number;
  title: string;
  description: string | null;
  due_date: string;
  is_done: number;
}

export interface ProjectPapca {
  
}