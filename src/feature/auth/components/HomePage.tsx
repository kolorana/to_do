import { useAuth } from "../hooks/useAuth";
import { TodoBoard } from "@/feature/task/components/TodoBoard"; // наш новый экран


export function HomePage() {
  const { user, logout } = useAuth();

  return (
    <>
      <p> {user?.role}</p>
      
      {user && <TodoBoard userId={user.id} />}

      <button onClick={logout}>Выйти</button>
    </>
  );
}