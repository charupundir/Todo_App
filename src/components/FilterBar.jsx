import React from 'react';
import PropTypes from 'prop-types';

function FilterBar({ filter, setFilter }) {
  const filters = [
    { key: 'all', label: 'All' },
    { key: 'active', label: 'Active' },
    { key: 'completed', label: 'Completed' }
  ];

  return (
    <div className="flex gap-2 mb-4">
      {filters.map(f => (
        <button
          key={f.key}
          type="button"
          className={`px-2 py-1 rounded focus:ring-2 ${
            filter === f.key
              ? 'bg-blue-500 text-white'
              : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
          }`}
          aria-pressed={filter === f.key}
          onClick={() => setFilter(f.key)}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}

FilterBar.propTypes = {
  filter: PropTypes.string.isRequired,
  setFilter: PropTypes.func.isRequired,
};

export default FilterBar;
