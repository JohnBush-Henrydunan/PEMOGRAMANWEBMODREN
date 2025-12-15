import React from 'react';
import useToggle from '../hooks/useToggle';

function ToggleDemo() {
  // Menggunakan custom hook useToggle untuk mengelola state boolean
  const modal = useToggle(false);
  const darkMode = useToggle(false);
  const featureFlag = useToggle(true); // Dimulai dengan nilai true

  return (
    // Menggunakan nilai darkMode untuk kelas CSS
    <div className={`toggle-demo ${darkMode.value ? 'dark-mode' : ''}`}>
      
      {/* Bagian 1: Kontrol Modal */}
      <div className="toggle-group">
        <h3>Modal Control</h3>
        <button onClick={modal.toggle}>
          {/* Teks tombol berdasarkan state modal.value */}
          {modal.value ? 'Close' : 'Open'} Modal
        </button>
        {/* Menampilkan status modal */}
        <p>Modal is: {modal.value ? 'OPEN' : 'CLOSED'}</p>
      </div>

      {/* Bagian 2: Kontrol Mode Gelap (Dark Mode) */}
      <div className="toggle-group">
        <h3>Dark Mode</h3>
        <button onClick={darkMode.toggle}>
          Toggle Dark Mode
        </button>
        {/* Menampilkan status mode gelap */}
        <p>Dark mode is: {darkMode.value ? 'ON' : 'OFF'}</p>
      </div>

      {/* Bagian 3: Kontrol Bendera Fitur (Feature Flag) */}
      <div className="toggle-group">
        <h3>Feature Flag</h3>
        <button onClick={featureFlag.toggle}>
          Toggle Feature
        </button>
        {/* Menampilkan status bendera fitur */}
        <p>Feature is: {featureFlag.value ? 'ENABLED' : 'DISABLED'}</p>
      </div>

      {/* Catatan Demo */}
      <p className="demo-note">
        &#9989; Simple boolean state management reusable across components
      </p>

    </div>
  );
}

export default ToggleDemo;