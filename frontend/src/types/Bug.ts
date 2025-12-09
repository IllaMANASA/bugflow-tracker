export type Severity = 'Low' | 'Medium' | 'High' | 'Critical';
export type Status = 'Open' | 'In Progress' | 'Fixed' | 'Closed';
export type Category =
  | 'UI/UX'
  | 'Backend'
  | 'Database'
  | 'Authentication'
  | 'Performance'
  | 'Security'
  | 'API'
  | 'Other';

export interface UserRef {
  _id: string;
  name: string;
  email: string;
}

export interface StatusHistoryEntry {
  status: Status;
  changedBy: UserRef;
  timestamp: string;
  comment?: string;
}

export interface Bug {
  _id: string;
  title: string;
  description: string;
  category: Category;
  severity: Severity;
  status: Status;
  confidential?: boolean;
  assignedTo?: UserRef | null;
  reportedBy: UserRef;
  createdAt: string;
  updatedAt: string;
  statusHistory?: StatusHistoryEntry[];
  tags?: string[];
  dueDate?: string;
}
