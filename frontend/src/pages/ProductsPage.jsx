import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { ProductCard } from '../components/ProductCard.jsx';
import { api } from '../services/api.js';

export function ProductsPage() {
  const [data, setData] = useState({ items: [], pagination: { page: 1, pages: 1 } });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  async function loadProducts(page = 1) {
    try {
      setLoading(true);
      setData(await api.products(page, 10));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProducts();
  }, []);

  return (
    <section>
      <Helmet>
        <title>Cataleg | mini-market</title>
      </Helmet>
      <div className="section-heading">
        <div>
          <p className="eyebrow">Cataleg</p>
          <h1>Cartes disponibles</h1>
        </div>
      </div>
      {loading && <p>Carregant productes...</p>}
      {error && <p className="error">{error}</p>}
      <div className="product-grid">
        {data.items.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
      <div className="pagination" aria-label="Paginacio">
        <button
          type="button"
          disabled={data.pagination.page <= 1}
          onClick={() => loadProducts(data.pagination.page - 1)}
        >
          Anterior
        </button>
        <span>
          Pagina {data.pagination.page} de {data.pagination.pages || 1}
        </span>
        <button
          type="button"
          disabled={data.pagination.page >= data.pagination.pages}
          onClick={() => loadProducts(data.pagination.page + 1)}
        >
          Seguent
        </button>
      </div>
    </section>
  );
}
