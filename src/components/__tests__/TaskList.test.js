/* src/components/__tests__/TaskList.test.js */
import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import TaskList from '../TaskList';
import * as api from '../../utils/api';

jest.mock('../../utils/api');

const mockTasks = [
  {
    id: 1,
    title: 'Test Task 1',
    description: 'This is a test task',
    status: 'pending',
  },
  {
    id: 2,
    title: 'Test Task 2',
    description: 'This is another test task',
    status: 'completed',
  },
];

const renderTaskList = (tasks = mockTasks) => {
  return render(
    <BrowserRouter>
      <TaskList
        tasks={tasks}
        onTaskDeleted={jest.fn()}
        onTaskUpdated={jest.fn()}
      />
    </BrowserRouter>
  );
};

describe('TaskList Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders task list', () => {
    renderTaskList();
    expect(screen.getByText('Test Task 1')).toBeInTheDocument();
    expect(screen.getByText('Test Task 2')).toBeInTheDocument();
  });

  test('displays task status correctly', () => {
    renderTaskList();
    const pendingStatus = screen.getByTestId('task-status-1');
    const completedStatus = screen.getByTestId('task-status-2');

    expect(pendingStatus).toHaveTextContent('pending');
    expect(completedStatus).toHaveTextContent('completed');
  });

  test('displays empty message when no tasks', () => {
    render(
      <BrowserRouter>
        <TaskList
          tasks={[]}
          onTaskDeleted={jest.fn()}
          onTaskUpdated={jest.fn()}
        />
      </BrowserRouter>
    );
    expect(screen.getByText('No tasks found')).toBeInTheDocument();
  });

  test('renders action buttons for each task', () => {
    renderTaskList();
    expect(screen.getByTestId('task-toggle-status-1')).toBeInTheDocument();
    expect(screen.getByTestId('task-edit-1')).toBeInTheDocument();
    expect(screen.getByTestId('task-delete-1')).toBeInTheDocument();
  });

  test('handles task deletion with confirmation', async () => {
    window.confirm = jest.fn(() => true);
    api.taskAPI.deleteTask.mockResolvedValue({});

    const onTaskDeleted = jest.fn();
    render(
      <BrowserRouter>
        <TaskList
          tasks={mockTasks}
          onTaskDeleted={onTaskDeleted}
          onTaskUpdated={jest.fn()}
        />
      </BrowserRouter>
    );

    const deleteButton = screen.getByTestId('task-delete-1');
    fireEvent.click(deleteButton);

    await waitFor(() => {
      expect(api.taskAPI.deleteTask).toHaveBeenCalledWith(1);
      expect(onTaskDeleted).toHaveBeenCalledWith(1);
    });
  });

  test('shows loading state while deleting', async () => {
    window.confirm = jest.fn(() => true);
    api.taskAPI.deleteTask.mockImplementation(
      () => new Promise((resolve) => setTimeout(resolve, 1000))
    );

    render(
      <BrowserRouter>
        <TaskList
          tasks={mockTasks}
          onTaskDeleted={jest.fn()}
          onTaskUpdated={jest.fn()}
        />
      </BrowserRouter>
    );

    const deleteButton = screen.getByTestId('task-delete-1');
    fireEvent.click(deleteButton);

    expect(deleteButton).toHaveTextContent('Deleting...');
  });
});
