import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { Product } from '../types';

export type CartItem = {
  product: Product;
  qty: number;
};

type CartState = {
  items: CartItem[];
};

const initialState: CartState = {
  items: [],
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart(state, action: PayloadAction<Product>) {
      const idx = state.items.findIndex((i) => i.product._id === action.payload._id);
      if (idx >= 0) state.items[idx].qty += 1;
      else state.items.push({ product: action.payload, qty: 1 });
    },
    removeFromCart(state, action: PayloadAction<string>) {
      state.items = state.items.filter((i) => i.product._id !== action.payload);
    },
    setQty(state, action: PayloadAction<{ id: string; qty: number }>) {
      const item = state.items.find((i) => i.product._id === action.payload.id);
      if (item) item.qty = Math.max(1, action.payload.qty);
    },
    clearCart(state) {
      state.items = [];
    },
  },
});

export const { addToCart, removeFromCart, setQty, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
