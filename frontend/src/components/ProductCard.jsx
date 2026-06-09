import { Link } from 'react-router-dom';

export function ProductCard({ product }) {
  return (
    <article className="product-card">
      <div className="card-media" aria-hidden="true">
        <span>{product.name.slice(0, 2).toUpperCase()}</span>
      </div>
      <div>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
      </div>
      <div className="card-footer">
        <strong>{product.price.toFixed(2)} EUR</strong>
        <span>{product.stock} en stock</span>
      </div>
      <Link className="button" to={`/products/${product._id}`}>
        Veure detall
      </Link>
    </article>
  );
}
