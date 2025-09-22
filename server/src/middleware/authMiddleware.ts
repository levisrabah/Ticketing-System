import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { config } from '../config';

export const protect = (req: Request, res: Response, next: NextFunction) => {
  const token = req.headers.authorization?.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Not authorized' });
  }

  try {
    jwt.verify(token, config.jwtSecret);
    next();
  } catch (error) {
    res.status(401).json({ message: 'Not authorized' });
  }
};
