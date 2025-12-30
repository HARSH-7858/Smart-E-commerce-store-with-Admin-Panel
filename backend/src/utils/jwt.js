import jwt from 'jsonwebtoken';
import { config } from '../config/env.js';

export const signAccessToken = (payload, expiresIn = '15m') =>
  jwt.sign(payload, config.jwtSecret, { expiresIn });

export const signRefreshToken = (payload, expiresIn = '7d') =>
  jwt.sign(payload, config.jwtRefreshSecret, { expiresIn });

export const verifyRefreshToken = (token) =>
  jwt.verify(token, config.jwtRefreshSecret);
