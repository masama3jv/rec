import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, useParams } from 'react-router-dom';
import { api } from '../services/api.js';

export function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.product(id).then(setProduct).catch((err) => setError(err.message));
  }, [id]);

  if (error) return <p className="error">{error}</p>;
  if (!product) return <p>Carregant detall...</p>;

  return (
    <article className="detail-layout">
      <Helmet>
        <title>{product.name} | mini-market</title>
        <meta name="description" content={product.description} />
      </Helmet>
      <div className="detail-media" aria-hidden="true">
        {product.name.slice(0, 2).toUpperCase()}
      </div>
      <div>
        <p className="eyebrow">Detall</p>
        <h1>{product.name}</h1>
        <p>{product.description}</p>
        <dl className="facts">
          <div>
            <dt>Preu</dt>
            <dd>{product.price.toFixed(2)} EUR</dd>
          </div>
          <div>
            <dt>Stock</dt>
            <dd>{product.stock}</dd>
          </div>
        </dl>
        <Link className="button" to="/products">
          Tornar al cataleg
        </Link>
      </div>
    </article>
  );
}
