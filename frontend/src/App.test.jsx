import { render, screen } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { App } from './App.jsx';
import { AuthProvider } from './context/AuthContext.jsx';

vi.mock('./services/api.js', () => ({
  api: {
    products: vi.fn().mockResolvedValue({ items: [], pagination: { page: 1, pages: 1 } }),
    logout: vi.fn()
  }
}));

function renderApp(path = '/') {
  localStorage.clear();
  return render(
    <HelmetProvider>
      <MemoryRouter initialEntries={[path]}>
        <AuthProvider>
          <App />
        </AuthProvider>
      </MemoryRouter>
    </HelmetProvider>
  );
}

describe('App', () => {
  it('renders the home page', () => {
    renderApp('/');
    expect(screen.getByRole('heading', { name: 'mini-market' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /obrir cataleg/i })).toBeInTheDocument();
  });

  it('shows the 404 page for unknown routes', () => {
    renderApp('/nope');
    expect(screen.getByRole('heading', { name: '404' })).toBeInTheDocument();
    expect(screen.getByText(/aquesta pagina no existeix/i)).toBeInTheDocument();
  });
});
