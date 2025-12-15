import { useState } from 'react';

function useForm(initialValues = {}) {
  // 1. State untuk menyimpan nilai-nilai formulir
  const [values, setValues] = useState(initialValues);

  // 2. Handler perubahan input (untuk <input onChange={handleChange} />)
  const handleChange = (event) => {
    const { name, value } = event.target;

    setValues(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // 3. Reset formulir ke nilai awal
  const resetForm = () => setValues(initialValues);

  // 4. Set nilai secara manual (berguna di luar event <input>)
  const setValue = (name, value) => {
    setValues(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Mengembalikan nilai saat ini dan fungsi-fungsi manipulasi
  return {
    values,
    handleChange,
    resetForm,
    setValue
  };
}

export default useForm;