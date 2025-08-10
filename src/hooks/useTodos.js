import { useState } from 'react';

function generateId() {
  return '_' + Math.random().toString(36).substr(2, 9);
}

export default function useTodos(initial = []) {
  const [todos, setTodos] = useState(initial);

  function addTodo(text) {
    if (!text.trim()) return;
    setTodos([...todos, { id: generateId(), text: text.trim(), completed: false }]);
  }

  function toggleTodo(id) {
    setTodos(
      todos.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  }

  function editTodo(id, text) {
    if (!text.trim()) return;
    setTodos(
      todos.map((t) => (t.id === id ? { ...t, text: text.trim() } : t))
    );
  }

  function deleteTodo(id) {
    setTodos(todos.filter((t) => t.id !== id));
  }

  function clearCompleted() {
    setTodos(todos.filter((t) => !t.completed));
  }

  return { todos, addTodo, toggleTodo, editTodo, deleteTodo, clearCompleted };
}
