import { useState } from 'react';
import { createIssue } from '../api';
import { IssueStatus, IssuePriority } from '../types';
import './CreateIssueModal.css';

interface CreateIssueModalProps {
  onClose: () => void;
  onCreated: () => void;
}

const STATUSES: IssueStatus[] = ['Backlog', 'Todo', 'In Progress', 'Done', 'Cancelled'];
const PRIORITIES: IssuePriority[] = ['No priority', 'Urgent', 'High', 'Medium', 'Low'];

export default function CreateIssueModal({ onClose, onCreated }: CreateIssueModalProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<string>('Backlog');
  const [priority, setPriority] = useState<string>('No priority');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!title.trim()) return;
    setSubmitting(true);
    try {
      await createIssue({ title: title.trim(), description, status, priority });
      onCreated();
    } catch (err) {
      console.error('Failed to create issue:', err);
      setSubmitting(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') onClose();
    if (e.key === 'Enter' && e.metaKey) handleSubmit();
  };

  return (
    <div className="modal-overlay" onClick={onClose} onKeyDown={handleKeyDown}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-breadcrumb">
            <span className="modal-team-badge">MCP</span>
            <span className="modal-sep">&gt;</span>
            <span className="modal-new-label">New Issue</span>
          </div>
          <button className="modal-close-btn" onClick={onClose}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="modal-body">
          <input
            className="modal-title-input"
            placeholder="Issue title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
          />
          <textarea
            className="modal-desc-input"
            placeholder="Add description..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            onKeyDown={handleKeyDown}
            rows={3}
          />
        </div>

        <div className="modal-footer">
          <div className="modal-meta-buttons">
            <select
              className="meta-select"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              {STATUSES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
            <select
              className="meta-select"
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              {PRIORITIES.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>
          <div className="modal-actions">
            <button
              className="create-btn"
              onClick={handleSubmit}
              disabled={!title.trim() || submitting}
            >
              {submitting ? 'Creating...' : 'Create issue'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
