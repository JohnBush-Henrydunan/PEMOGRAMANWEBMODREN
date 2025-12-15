import React, { useState } from 'react';

const FormDemo = () => {
  // === State Management ===
  const [formData, setFormData] = useState({
    // Semua field diatur ke string kosong agar tidak terisi saat load
    nama: '',
    email: '',
    password: '',
    usia: '',
    jurusan: '', // String kosong agar '-- Pilih Jurusan --' terpilih
    gender: 'laki-laki', // Radio/checkbox harus memiliki nilai default agar terkontrol
    newsletter: false,
    semester: '1', // Nilai default untuk select
  });

  const [formErrors, setFormErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // === Handlers Input ===

  const handleInputChange = (event) => {
    const { name, value, type, checked } = event.target;

    // Logika untuk checkbox tunggal (newsletter) 
    if (type === 'checkbox' && name === 'newsletter') {
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else if (type === 'checkbox' && name === 'hobi') {
      const newHobi = checked
        ? [...formData.hobi, value]
        : formData.hobi.filter((h) => h !== value);
      setFormData((prev) => ({ ...prev, hobi: newHobi }));
    } else {
      // Untuk input teks, password, email, select, dan radio
      setFormData((prev) => ({ ...prev, [name]: value }));
    }

    // Hapus error spesifik saat mulai mengetik
    if (formErrors[name]) {
      setFormErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  // Handler Blur
  const handleBlur = (event) => {
    const { name, value } = event.target;
    validateField(name, value);
  };

  const handleReset = () => {
    setFormData({
      nama: '', email: '', password: '', usia: '',
      jurusan: '', gender: 'laki-laki', newsletter: false,
      semester: '1', hobi: [],
    });
    setFormErrors({});
    setSubmittedData(null);
    setIsSubmitted(false);
  };

  // === Fungsi Validasi ===

  const validateField = (fieldName, value) => {
    let error = '';

    switch (fieldName) {
      case 'nama':
        if (!value) error = 'Nama harus diisi!';
        else if (value.length < 3) error = 'Nama minimal 3 karakter!';
        break;
      case 'email':
        if (!value) error = 'Email harus diisi!';
        else if (!/^\S+@\S+\.\S+$/.test(value)) error = 'Format email tidak valid (contoh: user@domain.com)';
        break;
      case 'password':
        if (!value) error = 'Password harus diisi!';
        else if (value.length < 6) error = 'Password minimal 6 karakter!';
        break;
      case 'usia':
        if (!value) error = 'Usia harus diisi!';
        else if (isNaN(value) || value < 17 || value > 60) error = 'Usia harus antara 17 dan 60 tahun!';
        break;
      case 'jurusan':
        if (!value) error = 'Jurusan harus dipilih!';
        break;
      case 'gender':
        if (!value) error = 'Jenis kelamin harus dipilih!';
        break;
      default:
        break;
    }

    setFormErrors((prev) => {
      if (error) { return { ...prev, [fieldName]: error }; } 
      else { const newErrors = { ...prev }; delete newErrors[fieldName]; return newErrors; }
    });

    return !error;
  };

  const validateForm = () => {
    let isValid = true;
    let newErrors = {};

    const fieldsToValidate = ['nama', 'email', 'password', 'usia', 'jurusan', 'gender'];

    fieldsToValidate.forEach((fieldName) => {
      const value = formData[fieldName];
      let error = '';

      switch (fieldName) {
          case 'nama':
            if (!value) error = 'Nama harus diisi!';
            else if (value.length < 3) error = 'Nama minimal 3 karakter!';
            break;
          case 'email':
            if (!value) error = 'Email harus diisi!';
            else if (!/^\S+@\S+\.\S+$/.test(value)) error = 'Format email tidak valid (contoh: user@domain.com)';
            break;
          case 'password':
            if (!value) error = 'Password harus diisi!';
            else if (value.length < 6) error = 'Password minimal 6 karakter!';
            break;
          case 'usia':
            if (!value) error = 'Usia harus diisi!';
            else if (isNaN(value) || value < 17 || value > 60) error = 'Usia harus antara 17 dan 60 tahun!';
            break;
          case 'jurusan':
            if (!value) error = 'Jurusan harus dipilih!';
            break;
          case 'gender':
            if (!value) error = 'Jenis kelamin harus dipilih!';
            break;
          default:
            break;
        }

      if (error) {
        newErrors[fieldName] = error;
        isValid = false;
      }
    });

    setFormErrors(newErrors);
    return isValid;
  };


  // === Handler Submit ===

  const handleSubmit = (event) => {
    event.preventDefault();
    if (validateForm()) {
      setSubmittedData(formData);
      setIsSubmitted(true);
    } else {
      setIsSubmitted(false);
    }
  };

  const hasError = (field) => formErrors[field];
  const semesterOptions = [1, 2, 3, 4, 5, 6, 7, 8];


  // === Render JSX ===
  return (
    <div className="form-demo">
      <h2>Demo Form Handling</h2>
      <p>Silakan isi formulir di bawah ini.</p>

      {/* Pesan Sukses */}
      {isSubmitted && (
        <div className="success-message">
          <p>Formulir berhasil dikirim! Silakan cek data di bawah.</p>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        {/* Nama Lengkap */}
        <div className="form-group">
          <label className="form-label" htmlFor="nama">Nama Lengkap *</label>
          <input
            type="text" id="nama" name="nama"
            value={formData.nama} // Nilai kosong
            onBlur={handleBlur}
            onChange={handleInputChange}
            className={`form-input ${hasError('nama') ? 'error' : ''}`}
            placeholder="Masukkan nama lengkap"
          />
          {hasError('nama') && <span className="error-text">{formErrors.nama}</span>}
        </div>

        {/* Email */}
        <div className="form-group">
          <label className="form-label" htmlFor="email">Email *</label>
          <input
            type="email" id="email" name="email"
            value={formData.email} // Nilai kosong
            onBlur={handleBlur}
            onChange={handleInputChange}
            className={`form-input ${hasError('email') ? 'error' : ''}`}
            placeholder="contoh@email.com"
          />
          {hasError('email') && <span className="error-text">{formErrors.email}</span>}
        </div>

        {/* Password */}
        <div className="form-group">
          <label className="form-label" htmlFor="password">Password *</label>
          <input
            type="password" id="password" name="password"
            value={formData.password}
            onBlur={handleBlur}
            onChange={handleInputChange}
            className={`form-input ${hasError('password') ? 'error' : ''}`}
            placeholder="Minimal 6 karakter"
          />
          {hasError('password') && <span className="error-text">{formErrors.password}</span>}
        </div>

        {/* Usia */}
        <div className="form-group">
          <label className="form-label" htmlFor="usia">Usia *</label>
          <input
            type="number" id="usia" name="usia"
            value={formData.usia} // Nilai kosong
            onBlur={handleBlur}
            onChange={handleInputChange}
            className={`form-input ${hasError('usia') ? 'error' : ''}`}
            min="17" max="60"
            placeholder="Usia"
          />
          {hasError('usia') && <span className="error-text">{formErrors.usia}</span>}
        </div>

        {/* Gender */}
        <div className="form-group">
          <label className="form-label">Jenis Kelamin *</label>
          <div className="radio-group">
            <label className="radio-label">
              <input
                type="radio" name="gender" value="laki-laki"
                checked={formData.gender === 'laki-laki'}
                onChange={handleInputChange}
              /> Laki-laki
            </label>
            <label className="radio-label">
              <input
                type="radio" name="gender" value="perempuan"
                checked={formData.gender === 'perempuan'}
                onChange={handleInputChange}
              /> Perempuan
            </label>
          </div>
          {hasError('gender') && <span className="error-text">{formErrors.gender}</span>}
        </div>

        {/* Jurusan */}
        <div className="form-group">
          <label className="form-label" htmlFor="jurusan">Jurusan *</label>
          <select
            id="jurusan" name="jurusan"
            value={formData.jurusan} // Nilai kosong ('') sehingga placeholder terpilih
            onBlur={handleBlur}
            onChange={handleInputChange}
            className={`form-select ${hasError('jurusan') ? 'error' : ''}`}
          >
            <option value="">-- Pilih Jurusan --</option>
            <option value="TI">Teknik Informatika</option>
            <option value="SI">Sistem Informasi</option>
            <option value="AK">Akuntansi</option>
            <option value="BD">Bisnis Digital</option>
          </select>
          {hasError('jurusan') && <span className="error-text">{formErrors.jurusan}</span>}
        </div>

        {/* Semester */}
        <div className="form-group">
          <label className="form-label" htmlFor="semester">Semester</label>
          <select
            id="semester" name="semester"
            value={formData.semester}
            onChange={handleInputChange}
            className="form-select"
          >
            {semesterOptions.map((s) => (
              <option key={s} value={s.toString()}>
                Semester {s}
              </option>
            ))}
          </select>
        </div>

        {/* Checkbox Newsletter */}
        <div className="form-group checkbox-group">
          <label className="checkbox-label">
            <input
              type="checkbox" name="newsletter"
              checked={formData.newsletter}
              onChange={handleInputChange}
            /> Saya ingin berlangganan newsletter
          </label>
        </div>

        {/* Form Buttons */}
        <div className="form-buttons">
          <button type="submit" className="btn btn-primary">Daftar</button>
          <button type="reset" onClick={handleReset} className="btn btn-secondary">Reset</button>
        </div>
      </form>

      {/* * Data yang Berhasil Disubmit * */}
      {submittedData && (
        <div className="data-preview">
          <h3>Preview Data Form</h3>
          <pre>{JSON.stringify(submittedData, null, 2)}</pre>
        </div>
      )}
    </div>
  );
};

export default FormDemo;