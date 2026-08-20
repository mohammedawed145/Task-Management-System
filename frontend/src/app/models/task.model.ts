export interface TaskAttachment {
  filename?: string;
  originalName?: string;
  path?: string;
}

export interface Task {
  _id?: string;
  id?: string;
  title: string;
  description?: string;
  status: 'pending' | 'in-progress' | 'completed';
  user?: string;
  attachment?: TaskAttachment;
  createdAt?: string;
  updatedAt?: string;
}

export interface TasksResponse {
  success: boolean;
  tasks: Task[];
}

export interface TaskResponse {
  success: boolean;
  msg?: string;
  task: Task;
}
