import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: "cart",
  initialState: [],
  reducers: {
    addItem: (state, action) => {
      const item = action.payload;
      const existing = state.find((i) => i.id === item.id);
      if (existing) {
        existing.qty += item.qty; // add qty (default 1)
      } else {
        // If qty is not passed, make it 1
        state.push({ ...item, qty: item.qty || 1 });
      }
    },

    removeItem: (state, action) => {
      // Remove item by id
      return state.filter((item) => item.id !== action.payload);
    },

    decreaseQty: (state, action) => {
      const item = state.find((i) => i.id === action.payload);
      if (item && item.qty > 1) {
        item.qty -= 1;
      }
      // If quantity becomes 0, you can optionally remove the item here if you want
    },

    increaseQty: (state, action) => {
      const item = state.find((i) => i.id === action.payload);
      if (item) {
        item.qty += 1;
      }
    },
    clearCart: (state) => {
      return [];
    }
  }
});

export const { addItem, removeItem, decreaseQty, increaseQty, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
