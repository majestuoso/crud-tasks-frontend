import { useEffect, useState } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:8000/api/tasks';

function App() {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({ title: '', description: '' });
  const [editingTask, setEditingTask] = useState(null);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = () => {
    axios.get(API_URL)
      .then(res => setTasks(res.data))
      .catch(err => console.error(err));
  };

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (editingTask) {
      axios.put(`${API_URL}/${editingTask.id}`, form)
        .then(() => {
          setForm({ title: '', description: '' });
          setEditingTask(null);
          fetchTasks();
        });
    } else {
      axios.post(API_URL, { ...form, completed: false })
        .then(() => {
          setForm({ title: '', description: '' });
          fetchTasks();
        });
    }
  };

  const handleEdit = task => {
    setForm({ title: task.title, description: task.description });
    setEditingTask(task);
  };

  const handleDelete = id => {
    axios.delete(`${API_URL}/${id}`)
      .then(() => fetchTasks());
  };

  const toggleComplete = task => {
    axios.put(`${API_URL}/${task.id}`, {
      ...task,
      completed: !task.completed
    }).then(() => fetchTasks());
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '600px', margin: 'auto' }}>
      <h1>Gestor de Tareas</h1>

      <form onSubmit={handleSubmit} style={{ marginBottom: '2rem' }}>
        <input
          name="title"
          placeholder="Título"
          value={form.title}
          onChange={handleChange}
          required
          style={{ display: 'block', marginBottom: '0.5rem', width: '100%' }}
        />
        <textarea
          name="description"
          placeholder="Descripción"
          value={form.description}
          onChange={handleChange}
          style={{ display: 'block', marginBottom: '0.5rem', width: '100%' }}
        />
        <button type="submit">
          {editingTask ? 'Actualizar tarea' : 'Crear tarea'}
        </button>
        {editingTask && (
          <button type="button" onClick={() => {
            setEditingTask(null);
            setForm({ title: '', description: '' });
          }}>
            Cancelar edición
          </button>
        )}
      </form>

      <ul>
        {tasks.map(task => (
          <li key={task.id} style={{ marginBottom: '1rem' }}>
            <strong>{task.title}</strong> - {task.completed ? '✅' : '❌'}
            <br />
            <small>{task.description}</small>
            <br />
            <button onClick={() => toggleComplete(task)}>Toggle</button>
            <button onClick={() => handleEdit(task)}>Editar</button>
            <button onClick={() => handleDelete(task.id)}>Eliminar</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;


