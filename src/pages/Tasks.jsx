import { useEffect, useState } from 'react';
import api from '../api/axios';

function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');

  const loadTasks = async () => {
    const res = await api.get('/v1/tasks');
    setTasks(res.data.data);
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const addTask = async () => {
    await api.post('/v1/tasks', { title });
    setTitle('');
    loadTasks();
  };

  const toggle = async (task) => {
    await api.put(`/v1/tasks/${task.id}`, {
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
        placeholder="New task"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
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
          <button onClick={() => remove(task.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default Tasks;
