/* src/pages/Dashboard.js */
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { userAPI, taskAPI } from '../utils/api';
import TaskList from '../components/TaskList';
import UserList from '../components/UserList';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('tasks');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    setError('');
    try {
      if (user?.is_admin) {
        const [tasksResponse, usersResponse] = await Promise.all([
          taskAPI.getAllTasks(),
          userAPI.getAllUsers(),
        ]);
        setTasks(tasksResponse.data);
        setUsers(usersResponse.data);
      } else {
        const tasksResponse = await taskAPI.getTasks();
        setTasks(tasksResponse.data);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleTaskDeleted = (taskId) => {
    setTasks(tasks.filter((t) => t.id !== taskId));
  };

  const handleTaskUpdated = (updatedTask) => {
    setTasks(tasks.map((t) => (t.id === updatedTask.id ? updatedTask : t)));
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
            <p className="text-gray-600 text-sm">
              Welcome, <span className="font-semibold">{user?.username}</span>
              {user?.is_admin && <span className="ml-2 bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">Admin</span>}
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
            {error}
          </div>
        )}

        {/* Tabs */}
        <div className="mb-6 flex border-b border-gray-200">
          <button
            onClick={() => setActiveTab('tasks')}
            className={`px-4 py-2 font-semibold border-b-2 transition ${
              activeTab === 'tasks'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-800'
            }`}
          >
            Tasks
          </button>
          {user?.is_admin && (
            <button
              onClick={() => setActiveTab('users')}
              className={`px-4 py-2 font-semibold border-b-2 transition ${
                activeTab === 'users'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-800'
              }`}
            >
              Users
            </button>
          )}
        </div>

        {/* Tab Content */}
        {activeTab === 'tasks' && (
          <div>
            <button
              onClick={() => navigate('/tasks/create')}
              className="mb-6 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
            >
              Create New Task
            </button>
            {tasks.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-lg">
                <p className="text-gray-500">No tasks found</p>
              </div>
            ) : (
              <TaskList tasks={tasks} onTaskDeleted={handleTaskDeleted} onTaskUpdated={handleTaskUpdated} />
            )}
          </div>
        )}

        {activeTab === 'users' && user?.is_admin && (
          <div>
            {users.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-lg">
                <p className="text-gray-500">No users found</p>
              </div>
            ) : (
              <UserList users={users} />
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
