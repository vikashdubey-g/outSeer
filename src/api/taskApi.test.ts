import { fetchTasks, fetchTask, createTask, updateTask, deleteTask } from './taskApi';

describe('taskApi', () => {
  it('fetchTasks returns items', async () => {
    const tasks = await fetchTasks();
    expect(tasks.length).toBeGreaterThan(0);
  });

  it('fetchTask returns a single item', async () => {
    const task = await fetchTask('1');
    expect(task.title).toBe('Learn React 19');
  });

  it('createTask adds a new task', async () => {
    const task = await createTask({ title: 'Test API', description: 'Desc' });
    expect(task.title).toBe('Test API');
    expect(task.id).toBeDefined();
    expect(task.status).toBe('incomplete');
    
    const tasks = await fetchTasks();
    expect(tasks.find(t => t.id === task.id)).toBeDefined();
  });

  it('updateTask modifies task', async () => {
    const updated = await updateTask('1', { status: 'incomplete' });
    expect(updated.status).toBe('incomplete');
    
    const task = await fetchTask('1');
    expect(task.status).toBe('incomplete');
  });

  it('deleteTask removes task', async () => {
    const task = await createTask({ title: 'Task to delete', description: '' });
    await deleteTask(task.id);
    await expect(fetchTask(task.id)).rejects.toThrow('Task not found');
  });
});
