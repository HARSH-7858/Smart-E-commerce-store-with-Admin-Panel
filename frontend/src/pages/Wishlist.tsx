import { motion } from 'framer-motion';
import { useAppDispatch, useAppSelector } from '../store';
import { toggleWishlist, clearWishlist } from '../slices/wishlistSlice';
import { addToCart } from '../slices/cartSlice';
import { Link } from 'react-router-dom';

export default function Wishlist() {
  const dispatch = useAppDispatch();
  const { items } = useAppSelector((state) => state.wishlist);

  if (items.length === 0) {
    return (
      <div className="text-center py-16">
        <h2 className="text-2xl font-semibold mb-4">Your wishlist is empty</h2>
        <p className="text-white/70 mb-6">Save items you love for later!</p>
        <Link to="/catalog" className="inline-block px-6 py-2 rounded bg-primary text-white shadow-glow">
          Browse Products
        </Link>
      </div>
    );
  }

  const handleAddToCart = (product: any) => {
    dispatch(addToCart(product));
  };

  const handleRemove = (product: any) => {
    dispatch(toggleWishlist(product));
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold">My Wishlist ({items.length})</h2>
        <button onClick={() => dispatch(clearWishlist())} className="text-sm text-red-400 hover:text-red-300">
          Clear All
        </button>
      </div>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {items.map((product, idx) => (
          <motion.div
            key={product._id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.05 }}
            className="rounded-xl bg-muted/60 border border-muted overflow-hidden"
          >
            <Link to={`/product/${product._id}`}>
              <div className="aspect-square bg-black/30">
                <img
                  src={product.images?.[0]?.url}
                  alt={product.images?.[0]?.alt || product.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </Link>
            <div className="p-4">
              <Link to={`/product/${product._id}`}>
                <h3 className="font-semibold hover:text-primary">{product.title}</h3>
              </Link>
              <p className="text-sm text-white/70 line-clamp-2 mt-1">{product.description}</p>
              <div className="text-primary font-semibold mt-2">${product.price.toFixed(2)}</div>
              <div className="flex gap-2 mt-3">
                <button
                  onClick={() => handleAddToCart(product)}
                  className="flex-1 px-3 py-2 text-sm rounded bg-primary text-white shadow-glow"
                >
                  Add to Cart
                </button>
                <button
                  onClick={() => handleRemove(product)}
                  className="px-3 py-2 text-sm rounded bg-red-500/20 text-red-400 hover:bg-red-500/30"
                >
                  Remove
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}