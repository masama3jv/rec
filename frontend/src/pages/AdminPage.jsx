import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { ProductForm } from '../components/ProductForm.jsx';
import { api } from '../services/api.js';

export function AdminPage() {
  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  async function refresh() {
    const data = await api.products(1, 50);
    setProducts(data.items);
  }

  useEffect(() => {
    refresh();
  }, []);

  async function createProduct(payload) {
    try {
      setError('');
      await api.createProduct(payload);
      setMessage('Producte creat.');
      await refresh();
    } catch (err) {
      setMessage('');
      setError(err.message);
      throw err;
    }
  }

  async function removeProduct(id) {
    try {
      setError('');
      await api.deleteProduct(id);
      setMessage('Producte eliminat.');
      await refresh();
    } catch (err) {
      setMessage('');
      setError(err.message);
    }
  }

  return (
    <section>
      <Helmet>
        <title>Admin | mini-market</title>
      </Helmet>
      <div className="section-heading">
        <div>
          <p className="eyebrow">Admin</p>
          <h1>Gestio de productes</h1>
        </div>
      </div>
      {message && <p className="success">{message}</p>}
      {error && <p className="error">{error}</p>}
      <div className="admin-layout">
        <ProductForm onSubmit={createProduct} submitLabel="Crear producte" />
        <div className="panel">
          <h2>Inventari</h2>
          <ul className="admin-list">
            {products.map((product) => (
              <li key={product._id}>
                <span>
                  <strong>{product.name}</strong>
                  <small>
                    {product.price.toFixed(2)} EUR · {product.stock} unitats
                  </small>
                </span>
                <button type="button" onClick={() => removeProduct(product._id)}>
                  Eliminar
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
