import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getTasks, createTask, updateTask, deleteTask } from '../utils/api';
import { useAuth } from '../utils/AuthContext';

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({ title: '', description: '', status: 'pending', priority: 'medium' });
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await getTasks();
      setTasks(res.data.tasks);
    } catch (err) {
      setError('Failed to fetch tasks');
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      if (editId) {
        await updateTask(editId, form);
        setSuccess('Task updated!');
        setEditId(null);
      } else {
        await createTask(form);
        setSuccess('Task created!');
      }
      setForm({ title: '', description: '', status: 'pending', priority: 'medium' });
      fetchTasks();
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (task) => {
    setEditId(task._id);
    setForm({ title: task.title, description: task.description, status: task.status, priority: task.priority });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this task?')) return;
    try {
      await deleteTask(id);
      setSuccess('Task deleted!');
      fetchTasks();
    } catch (err) {
      setError('Failed to delete task');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="dashboard">
      <nav className="navbar">
        <h1>Primetrade</h1>
        <div className="nav-right">
          <span>👤 {user?.name} ({user?.role})</span>
          {user?.role === 'admin' && (
            <button className="btn-secondary" onClick={() => navigate('/admin')}>Admin Panel</button>
          )}
          <button className="btn-danger" onClick={handleLogout}>Logout</button>
        </div>
      </nav>

      <div className="container">
        {error && <div className="alert error">{error}</div>}
        {success && <div className="alert success">{success}</div>}

        <div className="card">
          <h2>{editId ? 'Edit Task' : 'Add New Task'}</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Title</label>
              <input type="text" name="title" value={form.title} onChange={handleChange} placeholder="Task title" required />
            </div>
            <div className="form-group">
              <label>Description</label>
              <textarea name="description" value={form.description} onChange={handleChange} placeholder="Task description" />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Status</label>
                <select name="status" value={form.status} onChange={handleChange}>
                  <option value="pending">Pending</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
              <div className="form-group">
                <label>Priority</label>
                <select name="priority" value={form.priority} onChange={handleChange}>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
            </div>
            <div className="form-row">
              <button type="submit" className="btn-primary" disabled={loading}>
                {loading ? 'Saving...' : editId ? 'Update Task' : 'Add Task'}
              </button>
              {editId && (
                <button type="button" className="btn-secondary" onClick={() => { setEditId(null); setForm({ title: '', description: '', status: 'pending', priority: 'medium' }); }}>
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        <div className="card">
          <h2>My Tasks ({tasks.length})</h2>
          {tasks.length === 0 ? (
            <p className="empty">No tasks yet. Add one above!</p>
          ) : (
            <div className="task-list">
              {tasks.map((task) => (
                <div key={task._id} className="task-item">
                  <div className="task-info">
                    <h3>{task.title}</h3>
                    <p>{task.description}</p>
                    <div className="task-badges">
                      <span className={`badge status-${task.status}`}>{task.status}</span>
                      <span className={`badge priority-${task.priority}`}>{task.priority}</span>
                    </div>
                  </div>
                  <div className="task-actions">
                    <button className="btn-secondary" onClick={() => handleEdit(task)}>Edit</button>
                    <button className="btn-danger" onClick={() => handleDelete(task._id)}>Delete</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;