import { NextFunction, Request, Response } from 'express';
import { ZodError } from 'zod';

export function errorHandler(err: any, _req: Request, res: Response, _next: NextFunction) {
  if (err instanceof ZodError) {
    return res.status(400).json({
      message: 'Validation error',
      errors: err.errors.map((e) => ({
        path: e.path.join('.'),
        message: e.message,
      })),
    });
  }

  if (err?.code === 'P2025') {
    // Prisma record not found
    return res.status(404).json({ message: 'Record not found' });
  }

  console.error('[ERROR]', err);
  res.status(500).json({ message: 'Internal server error' });
}
