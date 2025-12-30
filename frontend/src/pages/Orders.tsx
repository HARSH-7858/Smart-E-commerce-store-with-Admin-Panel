import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { api } from '../services/api';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function Orders() {
  const [orders, setOrders] = useState<any[]>([]);
  const [localError, setLocalError] = useState<string | null>(null);

  const { data, isLoading, error } = useQuery({
    queryKey: ['orders'],
    queryFn: () => api.get('/orders').then((r) => r.data),
    retry: 1,
  });

  useEffect(() => {
    if (data) {
      // Handle both array and object responses
      const ordersList = Array.isArray(data) ? data : data.orders || [];
      setOrders(ordersList);
    }
  }, [data]);

  if (isLoading) {
    return (
      <div className="text-center py-16">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        <p className="mt-4 text-white/70">Loading your orders...</p>
      </div>
    );
  }

  if (error && orders.length === 0) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="text-center py-16">
          <h2 className="text-2xl font-semibold mb-4">Orders</h2>
          <p className="text-white/70 mb-6">No orders found. Start shopping to create your first order!</p>
          <Link to="/catalog" className="inline-block px-6 py-2 rounded bg-primary text-white shadow-glow">
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="text-center py-16">
        <h2 className="text-2xl font-semibold mb-4">My Orders</h2>
        <p className="text-white/70 mb-6">No orders yet. Start shopping to see your orders here!</p>
        <Link to="/catalog" className="inline-block px-6 py-2 rounded bg-primary text-white shadow-glow">
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-2xl font-semibold mb-6">My Orders ({orders.length})</h2>

      <div className="space-y-6">
        {orders.map((order: any, idx: number) => (
          <motion.div
            key={order._id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            className="p-6 rounded-xl bg-muted/60 border border-muted"
          >
            <div className="flex items-start justify-between mb-4 flex-wrap gap-4">
              <div>
                <div className="text-sm text-white/70">Order ID: {order._id}</div>
                <div className="text-sm text-white/70 mt-1">
                  {new Date(order.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </div>
              </div>
              <div className="text-right">
                <div className="inline-block px-4 py-2 rounded text-sm font-medium bg-primary/20 text-primary capitalize">
                  {order.status || 'Processing'}
                </div>
                <div className="text-lg font-semibold mt-2">${(order.total || 0).toFixed(2)}</div>
              </div>
            </div>

            {order.items && order.items.length > 0 && (
              <div className="space-y-3">
                <div className="text-sm text-white/70 mb-3 font-medium">Items:</div>
                {order.items.map((item: any, i: number) => (
                  <div key={i} className="flex gap-4 items-start pl-4 border-l border-muted/50">
                    <div className="flex-1">
                      <div className="font-medium">{item.title}</div>
                      <div className="text-sm text-white/70">Quantity: {item.qty}</div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <div className="font-semibold">${(item.price * item.qty).toFixed(2)}</div>
                      <div className="text-sm text-white/70">${item.price.toFixed(2)} each</div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="border-t border-muted mt-4 pt-4 space-y-2">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <div className="text-white/70">Subtotal</div>
                  <div className="font-semibold">${(order.subtotal || 0).toFixed(2)}</div>
                </div>
                <div>
                  <div className="text-white/70">Tax</div>
                  <div className="font-semibold">${(order.tax || 0).toFixed(2)}</div>
                </div>
                <div>
                  <div className="text-white/70">Payment</div>
                  <div className="font-semibold capitalize">{order.paymentProvider || 'stripe'}</div>
                </div>
                <div>
                  <div className="text-white/70">Payment Status</div>
                  <div className="font-semibold text-green-400">{order.paymentStatus || 'Pending'}</div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}