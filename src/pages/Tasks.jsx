import { useEffect, useState } from 'react';
import api from '../api/axios';
import '../styles.css';

function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const loadTasks = async () => {
    const res = await api.get('/v1/tasks');
    setTasks(res.data);
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const addTask = async () => {
    await api.post('/v1/tasks', { title, description });
    setTitle('');
    setDescription('');
    loadTasks();
  };

  const toggle = async (task) => {
    await api.put(`/v1/tasks/${task.id}`, {
      title: task.title,
      description: task.description,
      is_completed: !task.is_completed,
    });
    loadTasks();
  };

  const remove = async (id) => {
    await api.delete(`/v1/tasks/${id}`);
    loadTasks();
  };

  return (
    <div className="container">
      <div className="header">
        <h1>My Tasks</h1>
      </div>

      <div className="task-form">
        <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={e => setTitle(e.target.value)}
        />

        <textarea
            placeholder="Description"
            value={description}
            onChange={e => setDescription(e.target.value)}
        />

        <button onClick={addTask}>Add Task</button>
      </div>
      <div className="task-list">
        {tasks.map(task => (
            <div key={task.id} className="task-item">
            <input
                type="checkbox"
                checked={task.is_completed}
                onChange={() => toggle(task)}
            />

            <div className="task-text">
                <strong>{task.title}</strong>
                <p>{task.description}</p>
            </div>

            <button onClick={() => deleteTask(task.id)}>
                Delete
            </button>
            </div>
        ))}
      </div>
    </div>
  );
}

export default Tasks;
