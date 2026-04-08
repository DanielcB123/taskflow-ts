export type TaskStatus = 'todo' | 'in_progress' | 'done';

export type TaskPriority = 'low' | 'medium' | 'high';

export interface Tag {
  id?: number;
  name: string;
  color: string;
}

export interface TeamMember {
  id: number;
  name: string;
  avatar_color?: string | null;
}

export interface AuthUser extends TeamMember {
  email?: string | null;
  api_key?: string | null;
}

export interface Task {
  id: number;
  title: string;
  description?: string | null;
  status: TaskStatus;
  priority: TaskPriority;
  assigned_to?: number | string | null;
  assigned_user?: TeamMember | null;
  tags?: Tag[];
  position?: number | null;
  _isMoving?: boolean;
}

export interface TaskCreatePayload {
  title: string;
  description: string | null;
  priority: TaskPriority;
  assigned_to: number | null;
  tags: Tag[];
  status: TaskStatus;
}

export type TaskEditPayload = Partial<{
  title: string;
  description: string | null;
  priority: TaskPriority;
  assigned_to: number | string | null;
  tags: Tag[];
  status: TaskStatus;
  position: number;
}>;
