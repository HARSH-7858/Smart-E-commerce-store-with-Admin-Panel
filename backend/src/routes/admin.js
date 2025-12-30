import { Router } from 'express';
import { requireAuth, requireAdmin } from '../middleware/auth.js';
import { createProduct, updateProduct, deleteProduct, createCategory, updateCategory, deleteCategory } from '../controllers/adminController.js';

const router = Router();
router.use(requireAuth, requireAdmin);

router.post('/products', createProduct);
router.patch('/products/:id', updateProduct);
router.delete('/products/:id', deleteProduct);

router.post('/categories', createCategory);
router.patch('/categories/:id', updateCategory);
router.delete('/categories/:id', deleteCategory);

export default router;
