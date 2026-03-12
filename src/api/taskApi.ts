import type { Task } from "../types/task";

let tasks: Task[] = [
  {
    id: "1",
    title: "Learn React 19",
    description: "Understand the new features in React 19",
    status: "completed",
    createdAt: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: "2",
    title: "Set up TanStack Query",
    description: "Configure QueryClient and cache",
    status: "incomplete",
    createdAt: new Date().toISOString(),
  },
];

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const fetchTasks = async (): Promise<Task[]> => {
  await delay(800);
  return [...tasks].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
};

export const fetchTask = async (id: string): Promise<Task> => {
  await delay(500);
  const task = tasks.find((t) => t.id === id);
  if (!task) throw new Error("Task not found");
  return { ...task };
};

export const createTask = async (
  taskData: Omit<Task, "id" | "createdAt" | "status">
): Promise<Task> => {
  await delay(800);
  const newTask: Task = {
    ...taskData,
    id: Math.random().toString(36).substr(2, 9),
    status: "incomplete",
    createdAt: new Date().toISOString(),
  };
  tasks.push(newTask);
  return { ...newTask };
};

export const updateTask = async (
  id: string,
  updates: Partial<Omit<Task, "id" | "createdAt">>
): Promise<Task> => {
  await delay(500);
  const index = tasks.findIndex((t) => t.id === id);
  if (index === -1) throw new Error("Task not found");
  tasks[index] = { ...tasks[index], ...updates };
  return { ...tasks[index] };
};

export const deleteTask = async (id: string): Promise<void> => {
  await delay(800);
  const index = tasks.findIndex((t) => t.id === id);
  if (index === -1) throw new Error("Task not found");
  tasks = tasks.filter((t) => t.id !== id);
};
