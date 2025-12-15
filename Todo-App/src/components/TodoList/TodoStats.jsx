import React from 'react';

const TodoStats = ({ todos }) => {
    const totalTodos = todos.length;
    const activeTodos = todos.filter(todo => !todo.completed).length;
    const completedTodos = todos.filter(todo => todo.completed).length;
    const completionPercentage = totalTodos > 0 ? Math.round((completedTodos / totalTodos) * 100) : 0;

    return (
        <div className="stats-section">
            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-icon">📊</div>
                    <div className="stat-info">
                        <span className="stat-value">{totalTodos}</span>
                        <span className="stat-label">Total Tugas</span>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon">⏳</div>
                    <div className="stat-info">
                        <span className="stat-value">{activeTodos}</span>
                        <span className="stat-label">Aktif</span>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon">✅</div>
                    <div className="stat-info">
                        <span className="stat-value">{completedTodos}</span>
                        <span className="stat-label">Selesai</span>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon">🎯</div>
                    <div className="stat-info">
                        <span className="stat-value">{completionPercentage}%</span>
                        <span className="stat-label">Progress</span>
                    </div>
                </div>
            </div>
            
            {/* Progress Bar */}
            <div className="progress-container">
                <div className="progress-bar">
                    <div 
                        className="progress-fill" 
                        style={{ width: `${completionPercentage}%` }}
                    ></div>
                </div>
                <span className="progress-text">
                    {completionPercentage}% tugas telah selesai
                </span>
            </div>
        </div>
    );
};

export default TodoStats;