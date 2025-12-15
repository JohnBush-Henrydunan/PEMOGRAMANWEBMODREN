import React from 'react';
import TodoList from './components/TodoList';
import './App.css';

function App() {
  return (
    <div className="App">
      <div className="app-header">
        <h1>📝 Daftar Tugas Saya</h1>
        <p>Kelola tugas harian Anda dengan mudah</p>
      </div>
      <TodoList />
    </div>
  );
}

export default App;