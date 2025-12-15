import React from 'react';

const TodoItem = ({ todo, onDelete, onToggleComplete }) => {
    return (
        <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
            <div className="todo-content">
                <label className="checkbox-container">
                    <input
                        type="checkbox"
                        checked={todo.completed}
                        onChange={() => onToggleComplete(todo.id)}
                        className="todo-checkbox"
                    />
                    <span className="checkmark"></span>
                </label>
                <div className="todo-text-content">
                    <span className="todo-text">{todo.text}</span>
                    <span className="todo-date">Dibuat: {todo.createdAt}</span>
                </div>
            </div>
            <button 
                onClick={() => onDelete(todo.id)}
                className="delete-btn"
                title="Hapus tugas"
            >
                🗑️
            </button>
        </div>
    );
};

export default TodoItem;