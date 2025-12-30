import { useQuery } from '@tanstack/react-query';
import { api } from '../services/api';
import ProductCard from '../components/ProductCard';
import type { Product } from '../types';

export default function Catalog() {
  const { data, isLoading } = useQuery({
    queryKey: ['products'],
    queryFn: () => api.get('/products').then(r => r.data),
  });

  if (isLoading) return <div>Loading…</div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold">Catalog</h2>
        <input className="px-3 py-2 rounded bg-muted border border-muted" placeholder="Search…" />
      </div>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {data.items.map((product: Product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </div>
  );
}
