import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';

export function LoginForm() {
  const { login, isLoading, error } = useAuth();

  const [loginValue, setLoginValue] = useState('');
  const [password, setPassword] = useState('');

  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    await login(loginValue, password);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Логин"
        value={loginValue}
        onChange={(e) => setLoginValue(e.target.value)}
      />
      <input
        type="password"
        placeholder="Пароль"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button type="submit" disabled={isLoading}>
        {isLoading ? 'Входим…' : 'Войти'}
      </button>
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </form>
  );
}