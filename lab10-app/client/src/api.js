// Every request from the React app to the server is in this file.
// VITE_API_URL is set at build time (on Railway: the backend's public URL).
// Locally it is empty, so the Vite dev server proxies /api to localhost:5000.
const API = import.meta.env.VITE_API_URL || '';

async function request(path, options = {}) {
  const res = await fetch(`${API}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  const data = await res.json().catch(() => null);
  if (!res.ok) throw new Error(data?.message || 'Something went wrong.');
  return data;
}

export const getTodos = () => request('/api/todos');
export const addTodo = (title) => request('/api/todos', { method: 'POST', body: JSON.stringify({ title }) });
export const toggleTodo = (id, done) => request(`/api/todos/${id}`, { method: 'PATCH', body: JSON.stringify({ done }) });
export const deleteTodo = (id) => request(`/api/todos/${id}`, { method: 'DELETE' });
