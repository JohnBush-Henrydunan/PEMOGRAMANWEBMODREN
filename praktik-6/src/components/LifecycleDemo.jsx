import React, { useState, useEffect } from 'react';

// Effect yang menjalankan sekali setelah mount dan sebelum unmount
const LifecycleDemo = () => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  // Effect tanpa dependencies - run setelah setiap render
  // useEffect(() => {
  //   console.log('Effect tanpa dependencies - dijalankan setelah setiap render.');
  // });

  // Effect dengan empty dependencies - run sekali setelah mount
  useEffect(() => {
    console.log('Component mounted - effect dengan []');

    return () => {
      console.log('Cleanup dari effect dengan [] - component akan unmount.');
    };
  }, []);

  // Effect dengan dependency count - run ketika count berubah
  useEffect(() => {
    console.log('Count berubah:', count);
    
    // Update document title
    document.title = `Count: ${count}`;

    return () => {
      console.log('Cleanup sebelum next effect dijalankan lagi!');
    };
  }, [count]);

  // Effect dengan dependency isVisible
  useEffect(() => {
    console.log('Visibilitas berubah:', isVisible);
  }, [isVisible]);

  const incrementCount = () => {
    setCount(prev => prev + 1);
  };

  const toggleVisibility = () => {
    setIsVisible(prev => !prev);
  };

  return (
    <div className="lifecycle-demo">
      <h2 style={{color: '#4e9a06'}}>Demo Lifecycle dengan useEffect</h2>

      <div className="counter-section" style={{marginBottom: '20px'}}>
        <p style={{marginBottom: '10px'}}>Counter: **{count}**</p>
        <button onClick={incrementCount} className="btn btn-primary" style={{padding: '10px 15px', border: 'none', borderRadius: '5px', backgroundColor: '#007bff', color: 'white', cursor: 'pointer'}}>
          Tambah Count
        </button>
      </div>

      <div className="visibility-section" style={{marginBottom: '20px'}}>
        <button onClick={toggleVisibility} className="btn btn-secondary" style={{padding: '10px 15px', border: 'none', borderRadius: '5px', backgroundColor: '#6c757d', color: 'white', cursor: 'pointer'}}>
          {isVisible ? 'Sembunyikan' : 'Tampilkan'} Pesan
        </button>

        {isVisible && (
          <div style={{marginTop: '15px', padding: '15px', border: '1px solid #ccc', borderRadius: '5px', backgroundColor: '#f8f9fa'}}>
            <p>Pesan ini isVisible: **{isVisible ? 'Terlihat' : 'Tersembunyi'}**</p>
            <p>Count saat ini: **{count}**</p>
          </div>
        )}
      </div>

      <div className="explanation" style={{padding: '15px', border: '1px dashed #4e9a06', borderRadius: '5px', backgroundColor: '#e9ffe9'}}>
        <p style={{fontWeight: 'bold'}}>Perhatikan:</p>
        <p>Buka Developer Tools (F12) dan lihat console untuk melihat aktivitas effects.</p>
      </div>
    </div>
  );
};

export default LifecycleDemo;