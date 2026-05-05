export type TaskStatus = 'todo' | 'inprogress' | 'done';
export type TaskPriority = 'high' | 'medium' | 'low';
export type ColumnType = TaskStatus;

export interface Task {
  id: string;
  title: string;
  description?: string;
  deadline?: string;
  priority: TaskPriority;
  tags?: string[];
  status: TaskStatus;
  createdAt: string;
}