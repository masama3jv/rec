import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

export function HomePage() {
  return (
    <>
      <Helmet>
        <title>mini-market | Pokemon TCG</title>
        <meta name="description" content="Cataleg mini-market de cartes Pokemon TCG" />
      </Helmet>
      <section className="hero">
        <div>
          <p className="eyebrow">Pokemon TCG</p>
          <h1>mini-market</h1>
          <p>
            Cataleg compacte de cartes col.leccionables amb login, compra responsable i gestio
            d inventari per administradors.
          </p>
          <Link className="button" to="/products">
            Obrir cataleg
          </Link>
        </div>
      </section>
      <section className="feature-grid" aria-label="Avantatges">
        <article>
          <h2>Cartes actives</h2>
          <p>El cataleg nomes mostra productes disponibles i actius.</p>
        </article>
        <article>
          <h2>Acces segur</h2>
          <p>JWT, rols i formularis validats tant a frontend com backend.</p>
        </article>
        <article>
          <h2>Admin simple</h2>
          <p>Alta de cartes amb preu, stock i estat des del panell protegit.</p>
        </article>
      </section>
    </>
  );
}
