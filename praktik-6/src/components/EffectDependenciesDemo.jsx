import React, { useState, useEffect } from 'react';

const EffectDependenciesDemo = () => {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const [timer, setTimer] = useState(0);
  const [logs, setLogs] = useState([]);

  // Fungsi untuk menambahkan log
  const addLog = (message) => {
    const timeString = new Date().toLocaleTimeString();
    setLogs(prevLogs => [...prevLogs, `[${timeString}] ${message}`]);
  };

  // 1. Effect Tanpa Dependencies - run setelah setiap render
  useEffect(() => {
    addLog('Effect Tanpa Dependencies - run setelah setiap render');
  });

  // 2. Effect Empty Dependencies - run sekali setelah mount
  useEffect(() => {
    addLog('Effect dengan [] dijalankan (mount)');

    return () => {
      addLog('Cleanup effect dengan [] (unmount).');
    };
  }, []);

  // 3. Effect Dependency count - run ketika count berubah
  useEffect(() => {
    addLog(`Effect [count] dijalankan, count: ${count}`);

    return () => {
      addLog(`Cleanup effect [count] sebelum render berikutnya. Count: ${count}`);
    };
  }, [count]);

  // 4. Effect Dependency name - run ketika name berubah
  useEffect(() => {
    if (name) {
      addLog(`Effect [name] dijalankan, name: "${name}"`);
    }
  }, [name]);

  // 5. Effect Multiple Dependencies - run ketika count ATAU name berubah
  useEffect(() => {
    addLog(`Effect [count, name] dijalankan, count: ${count}, name: "${name}"`);
  }, [count, name]);

  // 6. Effect Window resize listener dengan cleanup
  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    addLog('Event listener resize dipasang.');
    window.addEventListener('resize', handleResize);

    return () => {
      addLog('Event listener resize dilepaskan.');
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // 7. Effect Timer dengan cleanup
  useEffect(() => {
    addLog('Timer dimulai!');
    const interval = setInterval(() => {
      setTimer(prev => prev + 1);
    }, 1000);

    return () => {
      addLog('Timer dihentikan.');
      clearInterval(interval);
    };
  }, []);

  const resetLogs = () => {
    setLogs([]);
    setTimer(0);
    setCount(0);
    setName('');
  };

  return (
    <div className="dependencies-demo">
      <h2 style={{color: '#4e9a06'}}>Demo Effect Dependencies</h2>

      {/* Control Section */}
      <div className="control-group">
        <label>Count: **{count}**</label>
        <button 
          onClick={() => setCount(prev => prev + 1)} 
          className="btn btn-primary"
          style={{padding: '10px 15px', border: 'none', borderRadius: '5px', backgroundColor: '#007bff', color: 'white', cursor: 'pointer', marginLeft: '10px'}}
        >
          +1
        </button>
      </div>

      <div className="control-group" style={{marginTop: '10px'}}>
        <label>Nama: </label>
        <input 
          type="text" 
          value={name} 
          onChange={(e) => setName(e.target.value)} 
          className="text-input"
          style={{padding: '8px', border: '1px solid #ccc', borderRadius: '4px', marginLeft: '10px'}}
        />
      </div>

      <div className="control-group" style={{marginTop: '10px'}}>
        <label>Window Width: **{windowWidth}px**</label>
      </div>

      <div className="control-group" style={{marginTop: '10px'}}>
        <label>Timer: **{timer} detik**</label>
      </div>
      
      <div className="control-group" style={{marginTop: '15px'}}>
        <button 
          onClick={resetLogs} 
          className="btn btn-secondary"
          style={{padding: '10px 15px', border: 'none', borderRadius: '5px', backgroundColor: '#6c757d', color: 'white', cursor: 'pointer'}}
        >
          Reset Logs
        </button>
      </div>

      {/* Explanation Section */}
      <div className="explanation" style={{marginTop: '25px', padding: '15px', border: '1px dashed #4e9a06', borderRadius: '5px', backgroundColor: '#e9ffe9'}}>
        <h3>Penjelasan Dependencies:</h3>
        <ul>
          <li><strong>Tanpa dependencies</strong> - Run setelah setiap render</li>
          <li><strong>[ ]</strong> - Run sekali setelah mount</li>
          <li><strong>[count]</strong> - Run ketika **count** berubah</li>
          <li><strong>[name]</strong> - Run ketika **name** berubah</li>
          <li><strong>[count, name]</strong> - Run ketika **count ATAU name** berubah</li>
        </ul>
      </div>

      {/* Logs Section */}
      <div className="logs-container" style={{marginTop: '25px', padding: '15px', border: '1px solid #ddd', borderRadius: '5px', backgroundColor: '#f9f9f9'}}>
        <h3>Effect Execution Logs:</h3>
        <div className="log-list" style={{maxHeight: '300px', overflowY: 'auto', backgroundColor: '#eee', padding: '10px', borderRadius: '3px'}}>
          {logs.length > 0 ? (
            logs.slice(0).reverse().map((log, index) => (
              <p key={index} className="log-entry" style={{margin: '3px 0', padding: '2px', borderBottom: '1px dotted #ccc'}}>
                {log}
              </p>
            ))
          ) : (
            <p>Belum ada logs...</p>
          )}
        </div>
        <p className="log-count" style={{marginTop: '10px', fontWeight: 'bold'}}>Total logs: {logs.length}</p>
      </div>
    </div>
  );
};

export default EffectDependenciesDemo;