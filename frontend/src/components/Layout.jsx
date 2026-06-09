import { LogOut, ShieldCheck, ShoppingBag } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export function Layout({ children }) {
  const { user, isAdmin, logout } = useAuth();

  return (
    <div className="app-shell">
      <header className="topbar">
        <Link className="brand" to="/" aria-label="mini-market home">
          <ShoppingBag aria-hidden="true" />
          <span>mini-market</span>
        </Link>
        <nav aria-label="Principal">
          <NavLink to="/products">Cataleg</NavLink>
          {isAdmin && (
            <NavLink to="/admin">
              <ShieldCheck aria-hidden="true" />
              Admin
            </NavLink>
          )}
          {user ? (
            <button className="ghost-button" onClick={logout} type="button">
              <LogOut aria-hidden="true" />
              Sortir
            </button>
          ) : (
            <>
              <NavLink to="/login">Login</NavLink>
              <NavLink to="/register">Registre</NavLink>
            </>
          )}
        </nav>
      </header>
      <main>{children}</main>
    </div>
  );
}
