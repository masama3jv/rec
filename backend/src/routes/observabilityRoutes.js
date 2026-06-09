import { Router } from 'express';
import { health, metrics } from '../controllers/healthController.js';
import { authenticate } from '../middleware/auth.js';

export const observabilityRouter = Router();

/**
 * @openapi
 * /api/health:
 *   get:
 *     tags: [Observability]
 *     summary: Estat del servei
 *     responses:
 *       200: { description: Servei actiu }
 */
observabilityRouter.get('/health', health);

/**
 * @openapi
 * /api/metrics:
 *   get:
 *     tags: [Observability]
 *     security:
 *       - bearerAuth: []
 *     summary: Metriques basiques
 *     responses:
 *       200: { description: Metriques }
 *       401: { description: Token requerit }
 */
observabilityRouter.get('/metrics', authenticate, metrics);
