import React, { useState } from 'react';

const EventDemo = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [message, setMessage] = useState('');
  const [keyInfo, setKeyInfo] = useState({});

  // Mouse Events
  const handleMouseMove = (e) => {
    setPosition({ x: e.clientX, y: e.clientY });
    setMessage('Mouse masuk area!');
  };

  const handleDoubleClick = () => {
    setMessage('Double click terdeteksi!');
  };

  // Button Events
  const handleButtonClick = (event) => {
    const { id } = event.target;
    if (id === 'btn-primary') {
      setMessage('Tombol Primer diklik!');
    } else if (id === 'btn-secondary') {
      setMessage('Tombol Sekunder diklik!');
    }
  };

  // Hover Events
  const handleMouseEnter = () => {
    setMessage('Mouse masuk area!');
  };

  const handleMouseLeave = () => {
    setMessage('Mouse keluar area!');
  };

  // Keyboard Events
  const handleKeyDown = (event) => {
    setKeyInfo({ key: event.key, code: event.code });
  };

  const handleKeyUp = (e) => {
    setMessage('Key up terdeteksi!');
    setTimeout(() => setMessage(''), 2000);
  };

  // Context Menu
  const handleContextMenu = (event) => {
    event.preventDefault();
    setMessage('Klik kanan dicegah!');
  };

  return (
    <div>
      <h2>Demo Penanganan Event</h2>

      {/* Button Group */}
      <div className="button-group">
        <button
          id="btn-primary"
          onClick={handleButtonClick}
          className="btn btn-primary"
        >
          Klik Saya
        </button>

        <button
          id="btn-secondary"
          onDoubleClick={handleDoubleClick}
          className="btn btn-secondary"
        >
          Double Klik Saya
        </button>

        <button
          onContextMenu={handleContextMenu}
          className="btn btn-warning"
        >
          Right Click Saya

        </button>
      </div>

      {/* Mouse Area */}
      <div
        className="mouse-area"
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <p>Bergerak ke sini untuk mendapatkan informasi di area ini!</p>
        <p>Posisi Mouse: ({position.x}, {position.y})</p>
      </div>

      {/* Keyboard Input */}
      <div className="keyboard-input">
        <label htmlFor="textInput"><h2>Demo Keyboard Events</h2></label>
        <input
          id="textInput"
          type="text"
          onKeyDown={handleKeyDown}
          onKeyUp={handleKeyUp}
          placeholder="Keyboard input"
        />
      </div>

      {/* Message */}
      <div className="message-box">
        <p>Message: {message}</p>
      </div>
    </div>
  );
};

export default EventDemo;