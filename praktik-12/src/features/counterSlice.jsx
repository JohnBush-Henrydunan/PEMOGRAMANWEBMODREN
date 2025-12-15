// features/counterSlice.jsx

import { createSlice } from '@reduxjs/toolkit';

// 1. Tentukan state awal (initialState)
const initialState = {
  value: 0,
};

// 2. Buat Slice menggunakan createSlice
const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    // Reducer untuk menaikkan nilai (increment)
    increment: (state) => {
      // RTK (Redux Toolkit) menggunakan Immer, jadi mutasi di sini aman
      state.value += 1;
    },
    // Reducer untuk menurunkan nilai (decrement)
    decrement: (state) => {
      state.value -= 1;
    },
    // Reducer untuk mengatur ulang nilai (reset)
    reset: (state) => {
      state.value = 0;
    },
    // Reducer untuk menaikkan nilai sejumlah payload (incrementByAmount)
    incrementByAmount: (state, action) => {
      // 'action.payload' akan berisi nilai yang diteruskan
      state.value += action.payload;
    },
  },
});

// 3. Ekspor action creators yang dihasilkan
export const { increment, decrement, reset, incrementByAmount } = counterSlice.actions;

// 4. Ekspor reducer untuk ditambahkan ke store
export default counterSlice.reducer;