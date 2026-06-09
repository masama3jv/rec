import { createApp } from './app.js';
import { connectDb } from './config/db.js';
import { env } from './config/env.js';
import { logger } from './config/logger.js';

async function bootstrap() {
  await connectDb();
  const app = createApp();

  app.listen(env.port, () => {
    logger.info(`API listening on port ${env.port}`);
  });
}

bootstrap().catch((error) => {
  logger.error(error, 'Failed to start API');
  process.exit(1);
});
