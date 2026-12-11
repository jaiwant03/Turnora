import mongoose from 'mongoose';
import { env } from '../config/env.js';
import { AppError } from '../utils/AppError.js';

export function notFoundHandler(req, _res, next) {
  next(new AppError(`Route not found: ${req.method} ${req.originalUrl}`, 404, 'NOT_FOUND'));
}

export function errorHandler(err, _req, res, _next) {
  let statusCode = err.statusCode || 500;
  let message = err.message || 'An unexpected error occurred.';
  let code = err.code || 'INTERNAL_ERROR';
  let details = err.details || undefined;

  if (err instanceof mongoose.Error.CastError) {
    statusCode = 400;
    message = `Invalid identifier format for ${err.path}.`;
    code = 'INVALID_ID';
  } else if (err instanceof mongoose.Error.ValidationError) {
    statusCode = 400;
    message = 'Database validation failed.';
    code = 'VALIDATION_ERROR';
    details = Object.values(err.errors).map((e) => ({
      path: e.path,
      message: e.message
    }));
  } else if (err?.code === 11000) {
    statusCode = 409;
    code = 'DUPLICATE_RESOURCE';
    const fields = Object.keys(err.keyPattern || {});
    message = fields.length
      ? `A record with the same ${fields.join(', ')} already exists.`
      : 'Duplicate resource conflict.';
  } else if (!(err instanceof AppError)) {
    if (env.isProd) {
      message = 'Internal server error.';
    }
  }

  if (!env.isTest && statusCode >= 500) {
    console.error('[ErrorHandler]', err);
  }

  const body = {
    success: false,
    message,
    code
  };

  if (details) {
    body.details = details;
  }

  if (!env.isProd && !env.isTest && err.stack && statusCode >= 500) {
    body.stack = err.stack;
  }

  return res.status(statusCode).json(body);
}
