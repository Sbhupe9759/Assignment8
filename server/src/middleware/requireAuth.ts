import { Request, Response, NextFunction } from 'express';
import { verifyJwt } from '../lib/jwt';

interface JwtPayload {
  userId: string;
}

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const header = req.header('Authorization') || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : undefined;
  if (!token) {
    return res.status(401).json({ error: 'Missing token' });
  }
  const decoded = verifyJwt<JwtPayload>(token);
  if (!decoded) {
    return res.status(401).json({ error: 'Invalid token' });
  }
  (req as any).userId = decoded.userId;
  next();
}
