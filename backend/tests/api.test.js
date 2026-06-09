import request from 'supertest';
import { describe, expect, it, vi } from 'vitest';
import { createApp } from '../src/app.js';
import { authorize } from '../src/middleware/auth.js';

const app = createApp();

describe('observability', () => {
  it('returns health status', async () => {
    const res = await request(app).get('/api/health');

    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
    expect(res.headers['x-request-id']).toBeTruthy();
  });

  it('protects metrics with authentication', async () => {
    const res = await request(app).get('/api/metrics');

    expect(res.status).toBe(401);
    expect(res.body.error.message).toBe('Token requerit');
  });
});

describe('validation and RBAC', () => {
  it('rejects invalid register payloads before persistence', async () => {
    const res = await request(app).post('/api/auth/register').send({
      name: 'A',
      email: 'bad-email',
      password: 'short'
    });

    expect(res.status).toBe(422);
    expect(res.body.error.message).toBe('Dades invalides');
  });

  it('rejects invalid product pagination', async () => {
    const res = await request(app).get('/api/products?page=0&limit=99');

    expect(res.status).toBe(422);
  });

  it('denies access when role is not allowed', () => {
    const req = { user: { role: 'client' } };
    const next = vi.fn();

    authorize('admin')(req, {}, next);

    expect(next).toHaveBeenCalledWith(expect.objectContaining({ statusCode: 403 }));
  });
});
