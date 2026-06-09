import { Router } from 'express';
import { body } from 'express-validator';
import { login, logout, register } from '../controllers/authController.js';
import { authenticate } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';

export const authRouter = Router();

/**
 * @openapi
 * /api/auth/register:
 *   post:
 *     tags: [Auth]
 *     summary: Registra un client
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, email, password]
 *             properties:
 *               name: { type: string, example: Ash Ketchum }
 *               email: { type: string, example: ash@example.com }
 *               password: { type: string, example: Pikachu123 }
 *     responses:
 *       201: { description: Usuari creat }
 *       409: { description: Email duplicat }
 *       422: { description: Dades invalides }
 */
authRouter.post(
  '/register',
  [
    body('name').trim().isLength({ min: 2, max: 80 }),
    body('email').isEmail().normalizeEmail(),
    body('password').isLength({ min: 8 })
  ],
  validate,
  register
);

/**
 * @openapi
 * /api/auth/login:
 *   post:
 *     tags: [Auth]
 *     summary: Inicia sessio
 *     responses:
 *       200: { description: Login correcte }
 *       401: { description: Credencials incorrectes }
 */
authRouter.post(
  '/login',
  [body('email').isEmail().normalizeEmail(), body('password').notEmpty()],
  validate,
  login
);

/**
 * @openapi
 * /api/auth/logout:
 *   post:
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     summary: Tanca sessio
 *     responses:
 *       204: { description: Sessio tancada }
 *       401: { description: Token requerit }
 */
authRouter.post('/logout', authenticate, logout);
