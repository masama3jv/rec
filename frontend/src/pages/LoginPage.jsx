import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      const user = await login(form);
      navigate(user.role === 'admin' ? '/admin' : '/products');
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section className="auth-page">
      <Helmet>
        <title>Login | mini-market</title>
      </Helmet>
      <form className="form panel" onSubmit={handleSubmit}>
        <h1>Login</h1>
        {error && <p className="error">{error}</p>}
        <label>
          Email
          <input name="email" type="email" value={form.email} onChange={updateField} required />
        </label>
        <label>
          Contrasenya
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={updateField}
            minLength={8}
            required
          />
        </label>
        <button className="button" type="submit">
          Entrar
        </button>
        <p>
          Encara no tens compte? <Link to="/register">Registre</Link>
        </p>
      </form>
    </section>
  );
}
