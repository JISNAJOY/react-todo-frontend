import { useEffect, useState } from 'react';
import api from '../api/axios';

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
    <div>
      <h2>My Tasks</h2>

      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        placeholder="Description"
        value={description}
        onChange={e => setDescription(e.target.value)}
      />
      <button onClick={addTask}>Add</button>

      {tasks.map((task) => (
        <div key={task.id}>
          <input
            type="checkbox"
            checked={task.is_completed}
            onChange={() => toggle(task)}
          />
          {task.title}
          {task.description}
          <button onClick={() => remove(task.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default Tasks;
