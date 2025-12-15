import { useState } from 'react';

function useCounter(initialValue = 0) {
  // Menggunakan useState untuk mengelola nilai hitungan (count)
  const [count, setCount] = useState(initialValue);

  // Fungsi untuk menambah hitungan
  const increment = () => {
    setCount(prevCount => prevCount + 1);
  };

  // Fungsi untuk mengurangi hitungan
  const decrement = () => {
    setCount(prevCount => prevCount - 1);
  };

  // Fungsi untuk mengatur ulang hitungan ke nilai awal
  const reset = () => {
    // Lebih aman menggunakan `initialValue` dari closure,
    // atau jika Anda ingin bergantung pada nilai yang di-pass saat pemanggilan
    setCount(initialValue); 
  };
  
  // Fungsi untuk mengatur nilai hitungan secara spesifik
  const setValue = (value) => {
    // Pastikan nilai yang di-pass adalah angka, jika perlu
    setCount(value);
  };

  // Mengembalikan nilai hitungan dan fungsi-fungsi manipulasi
  return {
    count,
    increment,
    decrement,
    reset,
    setValue
  };
}

export default useCounter;