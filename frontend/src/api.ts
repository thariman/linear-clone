import { Issue } from './types';

const API_BASE = '/api/issues';

export async function fetchIssues(): Promise<Issue[]> {
  const res = await fetch(API_BASE);
  if (!res.ok) throw new Error('Failed to fetch issues');
  return res.json();
}

export async function fetchIssue(id: number): Promise<Issue> {
  const res = await fetch(`${API_BASE}/${id}`);
  if (!res.ok) throw new Error('Failed to fetch issue');
  return res.json();
}

export async function createIssue(data: {
  title: string;
  description?: string;
  status?: string;
  priority?: string;
}): Promise<Issue> {
  const res = await fetch(API_BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to create issue');
  return res.json();
}

export async function updateIssue(
  id: number,
  data: Partial<Omit<Issue, 'id' | 'identifier' | 'created_at' | 'updated_at'>>
): Promise<Issue> {
  const res = await fetch(`${API_BASE}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to update issue');
  return res.json();
}

export async function deleteIssue(id: number): Promise<void> {
  const res = await fetch(`${API_BASE}/${id}`, {
    method: 'DELETE',
  });
  if (!res.ok) throw new Error('Failed to delete issue');
}
