import React from 'react';
import PropTypes from 'prop-types';
import TodoItem from './TodoItem';

function TodoList({ todos, toggleTodo, deleteTodo, setEditingId, editingId }) {
  if (todos.length === 0) {
    return <p className="text-gray-500 mb-4">No todos here!</p>;
  }
  return (
    <ul className="mb-4">
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={() => toggleTodo(todo.id)}
          onDelete={() => deleteTodo(todo.id)}
          onEdit={() => setEditingId(todo.id)}
          isEditing={editingId === todo.id}
        />
      ))}
    </ul>
  );
}

TodoList.propTypes = {
  todos: PropTypes.array.isRequired,
  toggleTodo: PropTypes.func.isRequired,
  deleteTodo: PropTypes.func.isRequired,
  setEditingId: PropTypes.func.isRequired,
  editingId: PropTypes.string,
};

export default TodoList;
