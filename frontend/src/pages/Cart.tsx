import { motion } from 'framer-motion';
import { useAppDispatch, useAppSelector } from '../store';
import { removeFromCart, setQty, clearCart } from '../slices/cartSlice';
import { Link } from 'react-router-dom';

export default function Cart() {
  const dispatch = useAppDispatch();
  const { items } = useAppSelector((state) => state.cart);

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.qty, 0);
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  if (items.length === 0) {
    return (
      <div className="text-center py-16">
        <h2 className="text-2xl font-semibold mb-4">Your cart is empty</h2>
        <Link to="/catalog" className="inline-block px-6 py-2 rounded bg-primary text-white shadow-glow">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold">Shopping Cart</h2>
        <button onClick={() => dispatch(clearCart())} className="text-sm text-red-400 hover:text-red-300">
          Clear Cart
        </button>
      </div>

      <div className="space-y-4">
        {items.map((item, idx) => (
          <motion.div
            key={item.product._id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.05 }}
            className="flex gap-4 p-4 rounded-xl bg-muted/60 border border-muted"
          >
            <img
              src={item.product.images?.[0]?.url}
              alt={item.product.images?.[0]?.alt || item.product.title}
              className="w-24 h-24 rounded-lg object-cover"
            />
            <div className="flex-1">
              <Link to={`/product/${item.product._id}`} className="font-semibold hover:text-primary">
                {item.product.title}
              </Link>
              <div className="text-white/70 text-sm mt-1">${item.product.price.toFixed(2)}</div>
              <div className="flex items-center gap-3 mt-2">
                <button
                  onClick={() => dispatch(setQty({ id: item.product._id, qty: item.qty - 1 }))}
                  className="px-2 py-1 rounded bg-foreground/10 text-sm"
                  disabled={item.qty <= 1}
                >
                  −
                </button>
                <span className="text-sm">{item.qty}</span>
                <button
                  onClick={() => dispatch(setQty({ id: item.product._id, qty: item.qty + 1 }))}
                  className="px-2 py-1 rounded bg-foreground/10 text-sm"
                >
                  +
                </button>
                <button
                  onClick={() => dispatch(removeFromCart(item.product._id))}
                  className="ml-auto text-sm text-red-400 hover:text-red-300"
                >
                  Remove
                </button>
              </div>
            </div>
            <div className="text-right">
              <div className="font-semibold">${(item.product.price * item.qty).toFixed(2)}</div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-8 p-6 rounded-xl bg-muted/60 border border-muted">
        <div className="space-y-2">
          <div className="flex justify-between">
            <span>Subtotal:</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm text-white/70">
            <span>Tax (10%):</span>
            <span>${tax.toFixed(2)}</span>
          </div>
          <div className="border-t border-muted pt-2 mt-2">
            <div className="flex justify-between text-xl font-semibold">
              <span>Total:</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        </div>
        <Link
          to="/checkout"
          className="mt-6 w-full block text-center px-6 py-3 rounded bg-primary text-white shadow-glow font-medium"
        >
          Proceed to Checkout
        </Link>
      </div>
    </div>
  );
}