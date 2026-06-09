import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (form.password.length < 8) {
      setError('La contrasenya ha de tenir minim 8 caracters.');
      return;
    }

    try {
      await register(form);
      navigate('/products');
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section className="auth-page">
      <Helmet>
        <title>Registre | mini-market</title>
      </Helmet>
      <form className="form panel" onSubmit={handleSubmit}>
        <h1>Registre</h1>
        {error && <p className="error">{error}</p>}
        <label>
          Nom
          <input name="name" value={form.name} onChange={updateField} minLength={2} required />
        </label>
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
          Crear compte
        </button>
      </form>
    </section>
  );
}
