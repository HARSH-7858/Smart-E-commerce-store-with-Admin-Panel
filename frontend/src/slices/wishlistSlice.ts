import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { Product } from '../types';

type WishlistState = {
  items: Product[];
};

const initialState: WishlistState = {
  items: [],
};

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {
    toggleWishlist(state, action: PayloadAction<Product>) {
      const exists = state.items.some((p) => p._id === action.payload._id);
      state.items = exists
        ? state.items.filter((p) => p._id !== action.payload._id)
        : [...state.items, action.payload];
    },
    clearWishlist(state) {
      state.items = [];
    },
  },
});

export const { toggleWishlist, clearWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;
