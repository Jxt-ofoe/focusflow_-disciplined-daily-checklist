
import { Task, TaskType } from './types';

export const getTodayDate = () => {
  return new Date().toISOString().split('T')[0];
};

export const calculateMinutes = (start: string, end: string) => {
  const [sH, sM] = start.split(':').map(Number);
  const [eH, eM] = end.split(':').map(Number);
  return (eH * 60 + eM) - (sH * 60 + sM);
};

export const UNIVERSITY_ROUTINE: Omit<Task, 'id' | 'isCompleted'>[] = [
  { name: 'Wake Up & Hydrate', plannedStartTime: '07:00', plannedEndTime: '07:30', type: 'mandatory' },
  { name: 'Morning Deep Work Block', plannedStartTime: '08:00', plannedEndTime: '11:00', type: 'mandatory' },
  { name: 'University Classes / Lab', plannedStartTime: '11:00', plannedEndTime: '13:00', type: 'mandatory' },
  { name: 'Lunch & Social Reset', plannedStartTime: '13:00', plannedEndTime: '14:00', type: 'optional' },
  { name: 'Afternoon Session / Projects', plannedStartTime: '14:00', plannedEndTime: '17:00', type: 'mandatory' },
  { name: 'Physical Movement / Gym', plannedStartTime: '17:30', plannedEndTime: '18:30', type: 'mandatory' },
  { name: 'Dinner & Relaxation', plannedStartTime: '18:30', plannedEndTime: '20:00', type: 'optional' },
  { name: 'Daily Revision & Planning', plannedStartTime: '20:00', plannedEndTime: '21:30', type: 'mandatory' },
  { name: 'Phone Off / Wind Down', plannedStartTime: '22:00', plannedEndTime: '22:30', type: 'mandatory' },
  { name: 'Rest / Sleep', plannedStartTime: '23:00', plannedEndTime: '07:00', type: 'mandatory' },
];

export const generateDailyTasks = (): Task[] => {
  return UNIVERSITY_ROUTINE.map(t => ({
    ...t,
    id: crypto.randomUUID(),
    isCompleted: false,
  }));
};
