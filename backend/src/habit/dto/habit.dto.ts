export class HabitDTO {
  id: string;
  title: string;
  description: string;
  type: boolean;
  target: number;
  periodicity: string;
  created_at: string;
  isActive: boolean;
}

export class createHabitDTO {
  title: string;
  description?: string;
  type?: boolean;
  target?: number;
  periodicity: 'DAILY' | 'WEEKLY' | 'MONTHLY' | 'WEEKDAYS' | 'CUSTOM';
}