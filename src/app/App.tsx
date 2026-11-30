import { LoginForm } from '../feature/auth/components/LoginForm'
import { useAuth } from '@/feature/auth/hooks/useAuth';
import { HomePage } from '@/feature/auth/components/HomePage';
import '../style/calendar.css';


export default function App() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="container">
        <p>Загрузка…</p>
      </div>
    );
  }

  return (
  <div>
    {isAuthenticated ? (
      <HomePage />
    ) : (
      <div className="container">
        <LoginForm />
      </div>
    )}
  </div>
);
}