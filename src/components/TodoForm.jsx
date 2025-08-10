import React, { useState, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';

function TodoForm({ onAdd, isEditing, todoEditing, onEdit, cancelEdit }) {
  const [input, setInput] = useState('');
  const inputRef = useRef();
  useEffect(() => {
    inputRef.current.focus();
    if (isEditing && todoEditing) {
      setInput(todoEditing.text);
    } else {
      setInput('');
    }
  }, [isEditing, todoEditing]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    if (isEditing && todoEditing) {
      onEdit(todoEditing.id, trimmed);
    } else {
      onAdd(trimmed);
    }
    setInput('');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex gap-2 mb-4"
      aria-label="Add todo form"
    >
      <input
        ref={inputRef}
        type="text"
        className="flex-1 p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
        value={input}
        onChange={e => setInput(e.target.value)}
        placeholder={isEditing ? "Edit todo..." : "Add new todo..."}
        aria-label={isEditing ? "Edit todo" : "New todo"}
        maxLength={100}
      />
      <button
        type="submit"
        className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 active:scale-95"
        disabled={!input.trim()}
      >
        {isEditing ? "Update" : "Add"}
      </button>
      {isEditing && (
        <button
          type="button"
          className="text-gray-500 px-2 rounded hover:text-gray-800 focus:ring-2 focus:ring-gray-300"
          onClick={cancelEdit}
        >
          Cancel
        </button>
      )}
    </form>
  );
}

TodoForm.propTypes = {
  onAdd: PropTypes.func.isRequired,
  isEditing: PropTypes.bool.isRequired,
  todoEditing: PropTypes.object,
  onEdit: PropTypes.func.isRequired,
  cancelEdit: PropTypes.func.isRequired,
};

export default TodoForm;
