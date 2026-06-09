import { v4 as uuid } from 'uuid';
import { logger } from '../config/logger.js';

export function requestId(req, res, next) {
  const id = req.headers['x-request-id'] || uuid();
  req.id = id;
  res.setHeader('x-request-id', id);
  // Attach logger with requestId context
  req.log = logger.child({ requestId: id });
  next();
}
