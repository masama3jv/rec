import { validationResult } from 'express-validator';
import { ApiError } from '../utils/apiError.js';

export function validate(req, _res, next) {
  const result = validationResult(req);
  if (result.isEmpty()) return next();

  return next(
    new ApiError(
      422,
      'Dades invalides',
      result.array().map((error) => ({ field: error.path, message: error.msg }))
    )
  );
}
