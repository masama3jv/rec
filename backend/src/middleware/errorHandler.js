import mongoose from 'mongoose';
import { ApiError } from '../utils/apiError.js';

export function notFound(req, _res, next) {
  next(new ApiError(404, `Ruta no trobada: ${req.originalUrl}`));
}

export function errorHandler(err, req, res, _next) {
  let error = err;

  if (err instanceof mongoose.Error.CastError) {
    error = new ApiError(400, 'Identificador invalid');
  }

  if (err?.code === 11000) {
    error = new ApiError(409, 'Recurs duplicat');
  }

  const statusCode = error.statusCode || 500;
  req.log?.error({ err: error }, error.message);

  res.status(statusCode).json({
    error: {
      message: statusCode === 500 ? 'Error intern del servidor' : error.message,
      requestId: req.id,
      details: error.details
    }
  });
}
