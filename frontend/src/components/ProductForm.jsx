import { useState } from 'react';

const emptyProduct = {
  name: '',
  description: '',
  price: '',
  stock: '',
  active: true
};

export function ProductForm({ initialProduct, onSubmit, submitLabel = 'Desar' }) {
  const [form, setForm] = useState(initialProduct || emptyProduct);
  const [error, setError] = useState('');

  function updateField(event) {
    const { name, value, type, checked } = event.target;
    setForm((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (form.name.trim().length < 2 || form.description.trim().length < 5) {
      setError('Revisa nom i descripcio.');
      return;
    }

    if (Number(form.price) < 0 || Number(form.stock) < 0) {
      setError('Preu i stock han de ser positius.');
      return;
    }

    try {
      setError('');
      await onSubmit({
        ...form,
        price: Number(form.price),
        stock: Number(form.stock)
      });
      setForm(emptyProduct);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form className="form panel" onSubmit={handleSubmit}>
      {error && <p className="error">{error}</p>}
      <label>
        Nom
        <input name="name" value={form.name} onChange={updateField} minLength={2} required />
      </label>
      <label>
        Descripcio
        <textarea
          name="description"
          value={form.description}
          onChange={updateField}
          minLength={5}
          required
        />
      </label>
      <div className="form-row">
        <label>
          Preu
          <input
            name="price"
            value={form.price}
            onChange={updateField}
            type="number"
            min="0"
            step="0.01"
            required
          />
        </label>
        <label>
          Stock
          <input
            name="stock"
            value={form.stock}
            onChange={updateField}
            type="number"
            min="0"
            required
          />
        </label>
      </div>
      <label className="checkbox">
        <input name="active" checked={form.active} onChange={updateField} type="checkbox" />
        Actiu
      </label>
      <button className="button" type="submit">
        {submitLabel}
      </button>
    </form>
  );
}
