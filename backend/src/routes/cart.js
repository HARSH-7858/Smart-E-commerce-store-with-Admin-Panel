import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { getCart, addToCart, setCartQty, removeFromCart, clearCart } from '../controllers/cartController.js';

const router = Router();
router.use(requireAuth);

router.get('/', getCart);
router.post('/', addToCart);
router.patch('/', setCartQty);
router.delete('/clear', clearCart);
router.delete('/:productId', removeFromCart);

export default router;
