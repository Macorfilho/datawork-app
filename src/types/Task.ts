export enum TaskStatus {
    TODO = 'TODO',
    IN_PROGRESS = 'IN_PROGRESS',
    COMPLETED = 'COMPLETED'
  }
  
  export interface Task {
    id: string;
    title: string;
    description: string;
    status: TaskStatus;
    createdAt: string;
    completedAt?: string;
    priority: 'low' | 'medium' | 'high';
  }
  
  export interface TaskStats {
    total: number;
    completed: number;
    inProgress: number;
    todo: number;
    completionRate: number;
}