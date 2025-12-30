import { User } from '../models/User.js';
import { Product } from '../models/Product.js';

export const getWishlist = async (req, res) => {
  const user = await User.findById(req.user.id).populate('wishlist');
  res.json({ items: user.wishlist });
};

export const toggleWishlist = async (req, res) => {
  const { productId } = req.body;
  const product = await Product.findById(productId);
  if (!product) return res.status(404).json({ message: 'Product not found' });
  const user = await User.findById(req.user.id);
  const exists = user.wishlist.some((p) => p.toString() === productId);
  user.wishlist = exists
    ? user.wishlist.filter((p) => p.toString() !== productId)
    : [...user.wishlist, productId];
  await user.save();
  res.json({ items: user.wishlist });
};