import { Product } from '../models/Product.js';
import { Category } from '../models/Category.js';

export const listProducts = async (req, res) => {
  const {
    q,
    category,
    minPrice,
    maxPrice,
    minRating,
    sort = 'createdAt:desc',
    page = 1,
    pageSize = 12,
  } = req.query;

  const filter = {};
  if (q) filter.$text = { $search: q };
  if (category) filter.category = category;
  if (minPrice || maxPrice) filter.price = { ...filter.price, ...(minPrice ? { $gte: Number(minPrice) } : {}), ...(maxPrice ? { $lte: Number(maxPrice) } : {}) };
  if (minRating) filter.rating = { $gte: Number(minRating) };

  const [sortField, sortDir] = sort.split(':');
  const sortObj = { [sortField]: sortDir === 'asc' ? 1 : -1 };

  const skip = (Number(page) - 1) * Number(pageSize);
  const limit = Number(pageSize);

  const [items, total] = await Promise.all([
    Product.find(filter).populate('category').sort(sortObj).skip(skip).limit(limit),
    Product.countDocuments(filter),
  ]);

  res.json({ items, total, page: Number(page), pageSize: limit });
};

export const getProduct = async (req, res) => {
  const product = await Product.findById(req.params.id).populate('category');
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json(product);
};
