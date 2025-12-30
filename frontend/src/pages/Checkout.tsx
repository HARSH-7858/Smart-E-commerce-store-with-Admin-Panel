import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAppSelector, useAppDispatch } from '../store';
import { clearCart } from '../slices/cartSlice';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';

export default function Checkout() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { items } = useAppSelector((state) => state.cart);
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'stripe' | 'razorpay'>('stripe');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    zipCode: '',
  });

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.qty, 0);
  const tax = subtotal * 0.1;
  const shipping = subtotal > 100 ? 0 : 9.99;
  const total = subtotal + tax + shipping;

  if (items.length === 0) {
    return (
      <div className="text-center py-16">
        <h2 className="text-2xl font-semibold mb-4">Your cart is empty</h2>
        <button onClick={() => navigate('/catalog')} className="px-6 py-2 rounded bg-primary text-white shadow-glow">
          Continue Shopping
        </button>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form
    if (!formData.name || !formData.email || !formData.address || !formData.city || !formData.zipCode) {
      alert('Please fill in all required fields');
      return;
    }
    
    setLoading(true);

    try {
      const orderItems = items.map((item) => ({
        productId: item.product._id,
        qty: item.qty,
      }));

      console.log('Placing order with items:', orderItems);
      
      const response = await api.post('/orders', {
        items: orderItems,
        currency: 'USD',
        provider: paymentMethod,
      });

      console.log('Order response:', response.data);
      
      // Handle both response formats
      const orderId = response.data?._id || response.data?.order?._id;
      if (!orderId) {
        throw new Error('Order created but no ID returned');
      }
      
      alert(`Order created successfully! Order ID: ${orderId}\n\nYou can view your order in the Orders section.`);
      dispatch(clearCart());
      navigate('/orders');
    } catch (error: any) {
      console.error('Order error details:', error);
      const errorMessage = error.response?.data?.message || 
                          error.message || 
                          'Failed to create order. Please try again.';
      alert(`Order Failed: ${errorMessage}`);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-2xl font-semibold mb-6">Checkout</h2>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Shipping Information */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="p-6 rounded-xl bg-muted/60 border border-muted">
              <h3 className="text-lg font-semibold mb-4">Shipping Information</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm mb-2">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 rounded bg-black/30 border border-muted focus:border-primary outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 rounded bg-black/30 border border-muted focus:border-primary outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm mb-2">Address</label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 rounded bg-black/30 border border-muted focus:border-primary outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm mb-2">City</label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 rounded bg-black/30 border border-muted focus:border-primary outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-2">ZIP Code</label>
                    <input
                      type="text"
                      name="zipCode"
                      value={formData.zipCode}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 rounded bg-black/30 border border-muted focus:border-primary outline-none"
                    />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Payment Method */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="p-6 rounded-xl bg-muted/60 border border-muted">
              <h3 className="text-lg font-semibold mb-4">Payment Method</h3>
              <div className="space-y-3">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="radio"
                    name="payment"
                    value="stripe"
                    checked={paymentMethod === 'stripe'}
                    onChange={() => setPaymentMethod('stripe')}
                    className="w-4 h-4"
                  />
                  <span>Credit/Debit Card (Stripe)</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="radio"
                    name="payment"
                    value="razorpay"
                    checked={paymentMethod === 'razorpay'}
                    onChange={() => setPaymentMethod('razorpay')}
                    className="w-4 h-4"
                  />
                  <span>UPI / Net Banking (Razorpay)</span>
                </label>
              </div>
            </motion.div>

            <button
              type="submit"
              disabled={loading}
              className="w-full px-6 py-3 rounded bg-primary text-white shadow-glow font-medium disabled:opacity-50"
            >
              {loading ? 'Processing...' : `Place Order - $${total.toFixed(2)}`}
            </button>
          </form>
        </div>

        {/* Order Summary */}
        <div>
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="p-6 rounded-xl bg-muted/60 border border-muted sticky top-4">
            <h3 className="text-lg font-semibold mb-4">Order Summary</h3>
            <div className="space-y-3 mb-4">
              {items.map((item) => (
                <div key={item.product._id} className="flex gap-3">
                  <img src={item.product.images?.[0]?.url} alt={item.product.title} className="w-16 h-16 rounded object-cover" />
                  <div className="flex-1">
                    <div className="text-sm font-medium">{item.product.title}</div>
                    <div className="text-xs text-white/70">Qty: {item.qty}</div>
                  </div>
                  <div className="text-sm font-semibold">${(item.product.price * item.qty).toFixed(2)}</div>
                </div>
              ))}
            </div>
            <div className="border-t border-muted pt-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span>Subtotal:</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Tax (10%):</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Shipping:</span>
                <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="border-t border-muted pt-2 mt-2">
                <div className="flex justify-between text-lg font-semibold">
                  <span>Total:</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}