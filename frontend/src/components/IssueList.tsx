import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Issue } from '../types';
import { fetchIssues, deleteIssue } from '../api';
import StatusIcon from './StatusIcon';
import CreateIssueModal from './CreateIssueModal';
import './IssueList.css';

type TabFilter = 'all' | 'active' | 'backlog';

export default function IssueList() {
  const [issues, setIssues] = useState<Issue[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<TabFilter>('all');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const navigate = useNavigate();

  const loadIssues = useCallback(async () => {
    try {
      const data = await fetchIssues();
      setIssues(data);
    } catch (err) {
      console.error('Failed to load issues:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadIssues();
  }, [loadIssues]);

  const handleDelete = async (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    if (!confirm('Delete this issue?')) return;
    try {
      await deleteIssue(id);
      setIssues((prev) => prev.filter((i) => i.id !== id));
    } catch (err) {
      console.error('Failed to delete issue:', err);
    }
  };

  const filteredIssues = issues.filter((issue) => {
    if (activeTab === 'active') {
      return issue.status === 'Todo' || issue.status === 'In Progress';
    }
    if (activeTab === 'backlog') {
      return issue.status === 'Backlog';
    }
    return true;
  });

  const groupedIssues = filteredIssues.reduce<Record<string, Issue[]>>((acc, issue) => {
    const group = issue.status;
    if (!acc[group]) acc[group] = [];
    acc[group].push(issue);
    return acc;
  }, {});

  const statusOrder = ['Todo', 'In Progress', 'Backlog', 'Done', 'Cancelled'];

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  if (loading) {
    return <div className="loading">Loading issues...</div>;
  }

  return (
    <div className="issue-list-container">
      <div className="issue-list-header">
        <div className="header-tabs">
          <button
            className={`header-tab ${activeTab === 'all' ? 'active' : ''}`}
            onClick={() => setActiveTab('all')}
          >
            All Issues
          </button>
          <button
            className={`header-tab ${activeTab === 'active' ? 'active' : ''}`}
            onClick={() => setActiveTab('active')}
          >
            Active
          </button>
          <button
            className={`header-tab ${activeTab === 'backlog' ? 'active' : ''}`}
            onClick={() => setActiveTab('backlog')}
          >
            Backlog
          </button>
        </div>
        <div className="header-actions">
          <button className="header-icon-btn" title="Filter">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M2 4h12M4 8h8M6 12h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
          <button className="header-icon-btn" title="Display">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 4h10M3 8h10M3 12h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
          <button className="header-icon-btn" title="Group">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <rect x="2" y="3" width="5" height="4" rx="1" stroke="currentColor" strokeWidth="1.2" />
              <rect x="9" y="3" width="5" height="4" rx="1" stroke="currentColor" strokeWidth="1.2" />
              <rect x="2" y="9" width="5" height="4" rx="1" stroke="currentColor" strokeWidth="1.2" />
              <rect x="9" y="9" width="5" height="4" rx="1" stroke="currentColor" strokeWidth="1.2" />
            </svg>
          </button>
          <button
            className="create-issue-btn"
            onClick={() => setShowCreateModal(true)}
            title="Create issue"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>

      <div className="issue-list-body">
        {statusOrder.map((status) => {
          const group = groupedIssues[status];
          if (!group || group.length === 0) return null;
          return (
            <div key={status} className="status-group">
              <div className="status-group-header">
                <StatusIcon status={status} size={14} />
                <span className="status-group-name">{status}</span>
                <span className="status-group-count">{group.length}</span>
              </div>
              {group.map((issue) => (
                <div
                  key={issue.id}
                  className="issue-row"
                  onClick={() => navigate(`/issue/${issue.id}`)}
                >
                  <div className="issue-row-left">
                    <button className="drag-handle" onClick={(e) => e.stopPropagation()}>
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <circle cx="4" cy="3" r="1" fill="currentColor" />
                        <circle cx="8" cy="3" r="1" fill="currentColor" />
                        <circle cx="4" cy="6" r="1" fill="currentColor" />
                        <circle cx="8" cy="6" r="1" fill="currentColor" />
                        <circle cx="4" cy="9" r="1" fill="currentColor" />
                        <circle cx="8" cy="9" r="1" fill="currentColor" />
                      </svg>
                    </button>
                    <span className="issue-identifier">{issue.identifier}</span>
                    <StatusIcon status={issue.status} size={14} />
                    <span className="issue-title">{issue.title}</span>
                  </div>
                  <div className="issue-row-right">
                    <div className="issue-avatar" title={issue.assignee || 'Unassigned'}>
                      {issue.assignee ? issue.assignee.charAt(0).toUpperCase() : ''}
                    </div>
                    <span className="issue-date">{formatDate(issue.created_at)}</span>
                    <button
                      className="issue-delete-btn"
                      onClick={(e) => handleDelete(e, issue.id)}
                      title="Delete issue"
                    >
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M4 4l6 6M10 4l-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          );
        })}
        {filteredIssues.length === 0 && (
          <div className="empty-state">No issues found</div>
        )}
      </div>

      {showCreateModal && (
        <CreateIssueModal
          onClose={() => setShowCreateModal(false)}
          onCreated={() => {
            setShowCreateModal(false);
            loadIssues();
          }}
        />
      )}
    </div>
  );
}
