import { motion } from 'framer-motion';
import type { Product } from '../types';
import { useAppDispatch } from '../store';
import { addToCart } from '../slices/cartSlice';
import { toggleWishlist } from '../slices/wishlistSlice';
import { Link } from 'react-router-dom';

export default function ProductCard({ product }: { product: Product }) {
  const dispatch = useAppDispatch();
  return (
    <motion.div
      whileHover={{ y: -6, boxShadow: '0 10px 30px rgba(124,58,237,.35)' }}
      className="rounded-xl bg-muted/60 border border-muted overflow-hidden"
    >
      <Link to={`/product/${product._id}`}>
        <div className="aspect-square bg-black/30">
          <img src={product.images?.[0]?.url} alt={product.images?.[0]?.alt || product.title} className="w-full h-full object-cover" />
        </div>
      </Link>
      <div className="p-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-medium">{product.title}</h3>
          <span className="text-primary font-semibold">${product.price.toFixed(2)}</span>
        </div>
        <p className="text-xs text-foreground/70 line-clamp-2 mt-1">{product.description}</p>
        <div className="flex gap-2 mt-3">
          <button onClick={() => dispatch(addToCart(product))} className="px-3 py-1 text-xs rounded bg-primary text-white shadow-glow">Add to Cart</button>
          <button onClick={() => dispatch(toggleWishlist(product))} className="px-3 py-1 text-xs rounded bg-foreground/10">Wishlist</button>
        </div>
      </div>
    </motion.div>
  );
}
