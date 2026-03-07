/* src/components/TaskList.js */
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { taskAPI } from '../utils/api';

const TaskList = ({ tasks, onTaskDeleted, onTaskUpdated }) => {
  const navigate = useNavigate();
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState('');

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this task?')) {
      return;
    }

    setDeletingId(id);
    setError('');
    try {
      await taskAPI.deleteTask(id);
      onTaskDeleted(id);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete task');
    } finally {
      setDeletingId(null);
    }
  };

  const handleStatusChange = async (task) => {
    const newStatus = task.status === 'pending' ? 'completed' : 'pending';
    try {
      const response = await taskAPI.updateTask(task.id, {
        ...task,
        status: newStatus,
      });
      onTaskUpdated(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update task');
    }
  };

  return (
    <div>
      {error && (
        <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
          {error}
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition"
            data-testid={`task-card-${task.id}`}
          >
            <div className="flex justify-between items-start mb-3">
              <h3 className="text-lg font-semibold text-gray-800 flex-1">{task.title}</h3>
              <span
                className={`px-3 py-1 rounded text-xs font-semibold ${
                  task.status === 'completed'
                    ? 'bg-green-100 text-green-800'
                    : 'bg-yellow-100 text-yellow-800'
                }`}
                data-testid={`task-status-${task.id}`}
              >
                {task.status}
              </span>
            </div>

            <p className="text-gray-600 text-sm mb-4">{task.description}</p>

            <div className="flex gap-2">
              <button
                onClick={() => handleStatusChange(task)}
                className="flex-1 bg-blue-600 text-white px-3 py-2 rounded text-sm hover:bg-blue-700 transition"
                data-testid={`task-toggle-status-${task.id}`}
              >
                {task.status === 'pending' ? 'Mark Done' : 'Mark Pending'}
              </button>
              <button
                onClick={() => navigate(`/tasks/${task.id}/edit`)}
                className="flex-1 bg-gray-600 text-white px-3 py-2 rounded text-sm hover:bg-gray-700 transition"
                data-testid={`task-edit-${task.id}`}
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(task.id)}
                disabled={deletingId === task.id}
                className="flex-1 bg-red-600 text-white px-3 py-2 rounded text-sm hover:bg-red-700 disabled:bg-gray-400 transition"
                data-testid={`task-delete-${task.id}`}
              >
                {deletingId === task.id ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TaskList;
