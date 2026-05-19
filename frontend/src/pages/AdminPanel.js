import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllUsers, deleteUser, getAllTasks } from '../utils/api';
import { useAuth } from '../utils/AuthContext';

const AdminPanel = () => {
  const [users, setUsers] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [activeTab, setActiveTab] = useState('users');
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchUsers();
    fetchTasks();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await getAllUsers();
      setUsers(res.data.users);
    } catch (err) {
      setError('Failed to fetch users');
    }
  };

  const fetchTasks = async () => {
    try {
      const res = await getAllTasks();
      setTasks(res.data.tasks);
    } catch (err) {
      setError('Failed to fetch tasks');
    }
  };

  const handleDeleteUser = async (id) => {
    if (!window.confirm('Delete this user and all their tasks?')) return;
    try {
      await deleteUser(id);
      setSuccess('User deleted!');
      fetchUsers();
      fetchTasks();
    } catch (err) {
      setError('Failed to delete user');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="dashboard">
      <nav className="navbar">
        <h1>Primetrade Admin</h1>
        <div className="nav-right">
          <span>👤 {user?.name} ({user?.role})</span>
          <button className="btn-secondary" onClick={() => navigate('/dashboard')}>Dashboard</button>
          <button className="btn-danger" onClick={handleLogout}>Logout</button>
        </div>
      </nav>

      <div className="container">
        {error && <div className="alert error">{error}</div>}
        {success && <div className="alert success">{success}</div>}

        <div className="tabs">
          <button className={`tab ${activeTab === 'users' ? 'active' : ''}`} onClick={() => setActiveTab('users')}>
            Users ({users.length})
          </button>
          <button className={`tab ${activeTab === 'tasks' ? 'active' : ''}`} onClick={() => setActiveTab('tasks')}>
            All Tasks ({tasks.length})
          </button>
        </div>

        {activeTab === 'users' && (
          <div className="card">
            <h2>All Users</h2>
            {users.length === 0 ? (
              <p className="empty">No users found</p>
            ) : (
              <div className="task-list">
                {users.map((u) => (
                  <div key={u._id} className="task-item">
                    <div className="task-info">
                      <h3>{u.name}</h3>
                      <p>{u.email}</p>
                      <span className={`badge status-${u.role === 'admin' ? 'completed' : 'pending'}`}>{u.role}</span>
                    </div>
                    <div className="task-actions">
                      {u._id !== user?.id && (
                        <button className="btn-danger" onClick={() => handleDeleteUser(u._id)}>Delete</button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'tasks' && (
          <div className="card">
            <h2>All Tasks</h2>
            {tasks.length === 0 ? (
              <p className="empty">No tasks found</p>
            ) : (
              <div className="task-list">
                {tasks.map((task) => (
                  <div key={task._id} className="task-item">
                    <div className="task-info">
                      <h3>{task.title}</h3>
                      <p>{task.description}</p>
                      <p className="task-owner">👤 {task.user?.name} ({task.user?.email})</p>
                      <div className="task-badges">
                        <span className={`badge status-${task.status}`}>{task.status}</span>
                        <span className={`badge priority-${task.priority}`}>{task.priority}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;