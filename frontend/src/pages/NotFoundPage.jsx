import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <section className="not-found">
      <Helmet>
        <title>404 | mini-market</title>
      </Helmet>
      <h1>404</h1>
      <p>Aquesta pagina no existeix.</p>
      <Link className="button" to="/">
        Tornar a inici
      </Link>
    </section>
  );
}
