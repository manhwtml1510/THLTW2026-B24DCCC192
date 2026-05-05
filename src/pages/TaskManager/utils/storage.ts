import { Task } from '../types';

const KEY = 'TASK_MANAGER_DATA';

export const getTasks = (): Task[] => {
  const data = localStorage.getItem(KEY);
  return data ? JSON.parse(data) : [];
};

export const saveTasks = (tasks: Task[]) => {
  localStorage.setItem(KEY, JSON.stringify(tasks));
};

export const addTask = (task: Task) => {
  const tasks = getTasks();
  const newTasks = [...tasks, task];
  saveTasks(newTasks);
};

export const updateTask = (updatedTask: Task) => {
  const tasks = getTasks();
  const newTasks = tasks.map((t) =>
    t.id === updatedTask.id ? updatedTask : t,
  );
  saveTasks(newTasks);
};

export const deleteTask = (id: string) => {
  const tasks = getTasks();
  const newTasks = tasks.filter((t) => t.id !== id);
  saveTasks(newTasks);
};