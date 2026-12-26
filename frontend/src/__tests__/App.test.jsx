
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import App from '../App.jsx';
import * as api from '../services/api.js';

// Mock API
vi.mock('../services/api.js');

describe('App', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders loading initially', () => {
    api.getTasks.mockResolvedValueOnce([]);
    render(<App />);
    expect(screen.getByText('Loading tasks...')).toBeInTheDocument();
  });

  it('renders task list after load', async () => {
    const mockTasks = [
      { id: '1', title: 'Test Task', completed: false, createdAt: '2024-01-01' }
    ];

    api.getTasks.mockResolvedValueOnce(mockTasks);
    render(<App />);

    await waitFor(() => {
      expect(screen.getByText('Test Task')).toBeInTheDocument();
    });
  });

  it('adds new task', async () => {
    api.getTasks.mockResolvedValueOnce([]);
    api.createTask.mockResolvedValueOnce({
      id: '1',
      title: 'New Task',
      completed: false
    });

    render(<App />);

    await waitFor(() =>
      expect(screen.queryByText('Loading tasks...')).not.toBeInTheDocument()
    );

    const input = screen.getByPlaceholderText('Enter task title...');
    fireEvent.change(input, { target: { value: 'New Task' } });
    fireEvent.click(screen.getByRole('button', { name: /add/i }));

    await waitFor(() => {
      expect(api.createTask).toHaveBeenCalledWith('New Task');
      expect(screen.getByText('New Task')).toBeInTheDocument();
    });
  });

  it('toggles task completion', async () => {
    const mockTasks = [
      { id: '1', title: 'Toggle Task', completed: false }
    ];

    api.getTasks.mockResolvedValueOnce(mockTasks);
    api.toggleTask.mockResolvedValueOnce({
      ...mockTasks[0],
      completed: true
    });

    render(<App />);

    await waitFor(() =>
      expect(screen.getByText('Toggle Task')).toBeInTheDocument()
    );

    const taskContainer = screen.getByText('Toggle Task').parentElement;
    const checkboxBtn = taskContainer.previousElementSibling;

    fireEvent.click(checkboxBtn);

    await waitFor(() => {
      expect(api.toggleTask).toHaveBeenCalledWith('1');
    });
  });

  it('deletes task', async () => {
    const mockTasks = [
      { id: '1', title: 'Delete Task', completed: false }
    ];

    api.getTasks.mockResolvedValueOnce(mockTasks);
    api.deleteTask.mockResolvedValueOnce();

    render(<App />);

    await waitFor(() =>
      expect(screen.getByText('Delete Task')).toBeInTheDocument()
    );

    fireEvent.click(screen.getByText('Delete'));

    await waitFor(() => {
      expect(api.deleteTask).toHaveBeenCalledWith('1');
      expect(screen.queryByText('Delete Task')).not.toBeInTheDocument();
    });
  });

  it('filters tasks', async () => {
    const mockTasks = [
      { id: '1', title: 'Active Task', completed: false },
      { id: '2', title: 'Completed Task', completed: true }
    ];

    api.getTasks.mockResolvedValueOnce(mockTasks);
    render(<App />);

    await waitFor(() => {
      expect(screen.getByText('Active Task')).toBeInTheDocument();
      expect(screen.getByText('Completed Task')).toBeInTheDocument();
    });

    fireEvent.click(screen.getByText('Active'));

    await waitFor(() => {
      expect(screen.getByText('Active Task')).toBeInTheDocument();
      expect(screen.queryByText('Completed Task')).not.toBeInTheDocument();
    });
  });
});
