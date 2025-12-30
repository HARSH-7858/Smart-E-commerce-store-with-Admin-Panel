import { User } from '../models/User.js';
import { Product } from '../models/Product.js';

export const getCart = async (req, res) => {
  const user = await User.findById(req.user.id).populate('cart.product');
  res.json({ items: user.cart });
};

export const addToCart = async (req, res) => {
  const { productId, qty = 1 } = req.body;
  const product = await Product.findById(productId);
  if (!product) return res.status(404).json({ message: 'Product not found' });
  const user = await User.findById(req.user.id);
  const idx = user.cart.findIndex((i) => i.product.toString() === productId);
  if (idx >= 0) user.cart[idx].qty += qty;
  else user.cart.push({ product: productId, qty });
  await user.save();
  res.json({ items: user.cart });
};

export const setCartQty = async (req, res) => {
  const { productId, qty } = req.body;
  const user = await User.findById(req.user.id);
  const item = user.cart.find((i) => i.product.toString() === productId);
  if (!item) return res.status(404).json({ message: 'Item not found' });
  item.qty = Math.max(1, qty);
  await user.save();
  res.json({ items: user.cart });
};

export const removeFromCart = async (req, res) => {
  const { productId } = req.params;
  const user = await User.findById(req.user.id);
  user.cart = user.cart.filter((i) => i.product.toString() !== productId);
  await user.save();
  res.json({ items: user.cart });
};

export const clearCart = async (req, res) => {
  const user = await User.findById(req.user.id);
  user.cart = [];
  await user.save();
  res.json({ items: [] });
};