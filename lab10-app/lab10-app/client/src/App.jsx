import { useEffect, useState } from 'react';
import { getTodos, addTodo, toggleTodo, deleteTodo } from './api.js';

export default function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');

  const load = () => getTodos().then(setTodos).catch((e) => setError(e.message));

  useEffect(() => { load(); }, []);

  const add = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    try {
      const todo = await addTodo(title.trim());
      setTodos([todo, ...todos]);
      setTitle('');
    } catch (err) { setError(err.message); }
  };

  const toggle = async (todo) => {
    const updated = await toggleTodo(todo._id, !todo.done);
    setTodos(todos.map((t) => (t._id === todo._id ? updated : t)));
  };

  const remove = async (todo) => {
    await deleteTodo(todo._id);
    setTodos(todos.filter((t) => t._id !== todo._id));
  };

  return (
    <main style={{ maxWidth: 480, margin: '2rem auto', fontFamily: 'sans-serif' }}>
      <h1>Todos</h1>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <form onSubmit={add} style={{ display: 'flex', gap: '0.5rem' }}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="New todo…"
          style={{ flex: 1, padding: '0.5rem' }}
        />
        <button type="submit">Add</button>
      </form>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {todos.map((todo) => (
          <li key={todo._id} style={{ display: 'flex', gap: '0.5rem', padding: '0.5rem 0' }}>
            <input type="checkbox" checked={todo.done} onChange={() => toggle(todo)} />
            <span style={{ flex: 1, textDecoration: todo.done ? 'line-through' : 'none' }}>
              {todo.title}
            </span>
            <button onClick={() => remove(todo)}>Delete</button>
          </li>
        ))}
      </ul>
      {todos.length === 0 && <p>No todos yet.</p>}
    </main>
  );
}
