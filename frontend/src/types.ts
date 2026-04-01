export interface Issue {
  id: number;
  identifier: string;
  title: string;
  description: string;
  status: string;
  priority: string;
  assignee: string;
  labels: string[];
  created_at: string;
  updated_at: string;
}

export type IssueStatus = 'Backlog' | 'Todo' | 'In Progress' | 'Done' | 'Cancelled';
export type IssuePriority = 'No priority' | 'Urgent' | 'High' | 'Medium' | 'Low';
