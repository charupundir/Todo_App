import React, { useState } from 'react';
import TodoForm from './components/TodoForm.jsx';
import TodoList from './components/TodoList.jsx';
import FilterBar from './components/FilterBar.jsx';
import TodoCount from './components/TodoCount.jsx';
import ErrorBoundary from './components/ErrorBoundary.jsx';
import useTodos from './hooks/useTodos';

export default function App() {
  const { todos, addTodo, toggleTodo, editTodo, deleteTodo, clearCompleted } = useTodos([]);
  const [filter, setFilter] = useState('all');
  const [editingId, setEditingId] = useState(null);

  const filteredTodos = todos.filter(todo =>
    filter === 'all'
      ? true
      : filter === 'active'
      ? !todo.completed
      : todo.completed
  );

  return (
    <ErrorBoundary>
      <main>
        {/* This is our main card container */}
        <div className="main-app-container">
          <h1 className="text-3xl font-bold mb-6 text-gray-900 text-center">
            Todo App
          </h1>

          <TodoForm
            onAdd={addTodo}
            isEditing={!!editingId}
            todoEditing={todos.find(t => t.id === editingId)}
            onEdit={editTodo}
            cancelEdit={() => setEditingId(null)}
          />

          <FilterBar filter={filter} setFilter={setFilter} />

          <TodoList
            todos={filteredTodos}
            toggleTodo={toggleTodo}
            deleteTodo={deleteTodo}
            setEditingId={setEditingId}
            editingId={editingId}
          />

          <div className="flex items-center justify-between mt-4">
            <TodoCount count={todos.filter(t => !t.completed).length} />
            <button
              type="button"
              className="text-sm text-red-500 hover:text-red-700 px-2 py-1 rounded focus:outline-none focus:ring-2 focus:ring-red-300"
              onClick={clearCompleted}
              aria-label="Clear completed todos"
              disabled={todos.filter(t => t.completed).length === 0}
            >
              Clear Completed
            </button>
          </div>
        </div>
      </main>
    </ErrorBoundary>
  );
}
