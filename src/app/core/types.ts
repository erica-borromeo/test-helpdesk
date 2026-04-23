export interface Ticket {
  id: string;
  title: string;
  description?: string;
  priority?: 'HIGH' | 'MEDIUM' | 'LOW';
  assignee?: string;
  assignees?: string[]; // array of avatar URLs
  status?: string;
  timeLeft?: string;
  statusBadge?: string;
  attachments?: number;
  comments?: number;
}

export interface Column {
  id: string;
  title: string;
  statusLabel?: string;
  tickets: Ticket[];
}
