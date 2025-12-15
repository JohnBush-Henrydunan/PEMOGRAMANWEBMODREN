import React from 'react';

const TodoFilter = ({ currentFilter, setFilter }) => {
    const filters = [
        { key: 'semua', label: 'Semua', icon: '📋' },
        { key: 'aktif', label: 'Aktif', icon: '⏳' },
        { key: 'selesai', label: 'Selesai', icon: '✅' }
    ];

    return (
        <div className="filter-section">
            <div className="filter-buttons">
                {filters.map(filterItem => (
                    <button
                        key={filterItem.key}
                        onClick={() => setFilter(filterItem.key)}
                        className={`filter-btn ${currentFilter === filterItem.key ? 'active' : ''}`}
                    >
                        <span className="filter-icon">{filterItem.icon}</span>
                        {filterItem.label}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default TodoFilter;