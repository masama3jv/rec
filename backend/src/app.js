import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import pinoHttp from 'pino-http';
import swaggerUi from 'swagger-ui-express';
import { env } from './config/env.js';
import { logger } from './config/logger.js';
import { swaggerSpec } from './config/swagger.js';
import { errorHandler, notFound } from './middleware/errorHandler.js';
import { metricsMiddleware } from './middleware/metrics.js';
import { requestId } from './middleware/requestId.js';
import { authRouter } from './routes/authRoutes.js';
import { observabilityRouter } from './routes/observabilityRoutes.js';
import { productRouter } from './routes/productRoutes.js';

export function createApp() {
  const app = express();

  app.use(requestId);
  app.use(pinoHttp({ logger, genReqId: (req) => req.id }));
  app.use(helmet());
  app.use(cors({ origin: env.corsOrigin, credentials: true }));
  app.use(express.json({ limit: '1mb' }));
  app.use(metricsMiddleware);

  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
  app.use('/api/auth', authRouter);
  app.use('/api/products', productRouter);
  app.use('/api', observabilityRouter);

  app.use(notFound);
  app.use(errorHandler);

  return app;
}
