
export type TaskType = 'mandatory' | 'optional';

export interface Task {
  id: string;
  name: string;
  plannedStartTime: string;
  plannedEndTime: string;
  completedAt?: string;
  isCompleted: boolean;
  type: TaskType;
  isCarryOver?: boolean;
}

export interface DailyLog {
  date: string; // YYYY-MM-DD
  tasks: Task[];
  isDayClosed: boolean;
  failed?: boolean;
}

export type AppTab = 'today' | 'stats';
