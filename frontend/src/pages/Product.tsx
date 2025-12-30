import { useQuery } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import { api } from '../services/api';
import { motion } from 'framer-motion';
import { useAppDispatch } from '../store';
import { addToCart } from '../slices/cartSlice';
import { toggleWishlist } from '../slices/wishlistSlice';

export default function Product() {
  const { id } = useParams();
  const dispatch = useAppDispatch();
  const { data, isLoading } = useQuery({
    queryKey: ['product', id],
    queryFn: () => api.get(`/products/${id}`).then(r => r.data),
    enabled: !!id,
  });

  if (isLoading || !data) return <div>Loading…</div>;

  const handleAddToCart = () => {
    dispatch(addToCart(data));
  };

  const handleToggleWishlist = () => {
    dispatch(toggleWishlist(data));
  };

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <motion.img initial={{ opacity: 0 }} animate={{ opacity: 1 }} src={data.images?.[0]?.url} alt={data.images?.[0]?.alt} className="rounded-xl border border-muted" />
      <div>
        <h1 className="text-3xl font-bold">{data.title}</h1>
        <div className="text-2xl mt-2">${data.price.toFixed(2)}</div>
        <p className="mt-4 text-white/80">{data.description}</p>
        <div className="flex gap-3 mt-6">
          <button onClick={handleAddToCart} className="px-6 py-2 rounded bg-primary shadow-glow text-white font-medium">Add to Cart</button>
          <button onClick={handleToggleWishlist} className="px-6 py-2 rounded bg-foreground/10 font-medium">Add to Wishlist</button>
        </div>
        <div className="mt-6 space-y-2">
          <div className="text-sm text-white/70">Stock: {data.stock} units</div>
          <div className="text-sm text-white/70">Rating: {data.rating} ⭐ ({data.numReviews} reviews)</div>
        </div>
      </div>
    </div>
  );
}
