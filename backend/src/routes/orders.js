import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { createOrder, listOrders } from '../controllers/orderController.js';

const router = Router();

// Create order (with optional auth in demo mode)
router.post('/', (req, res, next) => {
  if (process.env.NODE_ENV === 'development') {
    return next();
  }
  requireAuth(req, res, next);
}, createOrder);

// List orders (with optional auth in demo mode)
router.get('/', (req, res, next) => {
  if (process.env.NODE_ENV === 'development') {
    return next();
  }
  requireAuth(req, res, next);
}, listOrders);

export default router;
