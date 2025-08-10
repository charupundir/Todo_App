import React from 'react';
import PropTypes from 'prop-types';

function TodoItem({ todo, onToggle, onDelete, onEdit, isEditing }) {
  return (
    <li className="flex items-center justify-between p-3 mb-2 bg-gray-50 rounded shadow-sm">
      <div className="flex items-center">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={onToggle}
          className="mr-2 focus:ring-2"
          aria-label={`Mark ${todo.text} as ${todo.completed ? 'incomplete' : 'complete'}`}
        />
        <span
          className={`flex-1 truncate ${
            todo.completed ? 'line-through text-gray-400' : 'text-gray-900'
          }`}
          tabIndex={0}
          aria-label={todo.text}
        >
          {todo.text}
        </span>
      </div>
      <div className="flex gap-2">
        {!isEditing && (
          <button
            type="button"
            className="text-blue-500 hover:text-blue-700 px-2 py-1 rounded focus:outline-none focus:ring-2"
            onClick={onEdit}
            aria-label="Edit todo"
          >
            Edit
          </button>
        )}
        <button
          type="button"
          className="text-red-500 hover:text-red-700 px-2 py-1 rounded focus:outline-none focus:ring-2"
          onClick={onDelete}
          aria-label="Delete todo"
        >
          Delete
        </button>
      </div>
    </li>
  );
}

TodoItem.propTypes = {
  todo: PropTypes.shape({
    id: PropTypes.string.isRequired,
    text: PropTypes.string.isRequired,
    completed: PropTypes.bool.isRequired,
  }),
  onToggle: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  onEdit: PropTypes.func.isRequired,
  isEditing: PropTypes.bool,
};

export default TodoItem;
