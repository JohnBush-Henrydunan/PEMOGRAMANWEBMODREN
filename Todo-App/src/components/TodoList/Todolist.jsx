import React, { useState } from 'react';
import TodoItem from './TodoItem';
import TodoFilter from './TodoFilter';
import TodoStats from './TodoStats';
import './TodoList.css';

const TodoList = () => {
    const [todos, setTodos] = useState([]);
    const [inputValue, setInputValue] = useState('');  
    const [filter, setFilter] = useState('semua');

    const addTodo = () => {
        if (inputValue.trim() !== '') {
            const newTodo = {
                id: Date.now(),
                text: inputValue,
                completed: false,
                createdAt: new Date().toLocaleDateString('id-ID')
            };
            setTodos([newTodo, ...todos]);
            setInputValue('');
        }
    };

    const deleteTodo = (id) => {
        setTodos(todos.filter(todo => todo.id !== id));
    };

    const toggleComplete = (id) => {
        setTodos(todos.map(todo => 
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        ));
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            addTodo();
        }
    };

    const clearCompleted = () => {
        setTodos(todos.filter(todo => !todo.completed));
    };

    const filteredTodos = todos.filter(todo => {
        if (filter === 'aktif') return !todo.completed;
        if (filter === 'selesai') return todo.completed;
        return true;
    });

    return (
        <div className="todo-list-container">
            <div className="todo-card">
                {/* Input Section */}
                <div className="input-section">
                    <div className="input-group">
                        <input
                            type="text"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyPress={handleKeyPress}
                            placeholder="Apa yang ingin Anda lakukan hari ini?"
                            className="todo-input"
                        />
                        <button onClick={addTodo} className="add-btn">
                            <span className="btn-icon">+</span>
                            Tambah
                        </button>
                    </div>
                </div>

                {/* Filter Section */}
                <TodoFilter currentFilter={filter} setFilter={setFilter} />
                
                {/* Todo Items */}
                <div className="todo-items-section">
                    {filteredTodos.length === 0 ? (
                        <div className="empty-state">
                            <div className="empty-icon">📝</div>
                            <h3>Tidak ada tugas</h3>
                            <p>{filter === 'semua' 
                                ? 'Mulai tambahkan tugas pertama Anda!' 
                                : `Tidak ada tugas ${filter} untuk ditampilkan`}
                            </p>
                        </div>
                    ) : (
                        <div className="todo-items">
                            {filteredTodos.map(todo => (
                                <TodoItem
                                    key={todo.id}
                                    todo={todo}
                                    onDelete={deleteTodo}
                                    onToggleComplete={toggleComplete}
                                />
                            ))}
                        </div>
                    )}
                </div>

                {/* Stats and Actions */}
                <div className="footer-section">
                    <TodoStats todos={todos} />
                    {todos.some(todo => todo.completed) && (
                        <button onClick={clearCompleted} className="clear-btn">
                            🗑️ Hapus yang Selesai
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default TodoList;