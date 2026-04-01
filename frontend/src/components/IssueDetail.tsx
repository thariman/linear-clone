import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Issue, IssueStatus, IssuePriority } from '../types';
import { fetchIssue, updateIssue, deleteIssue } from '../api';
import StatusIcon from './StatusIcon';
import './IssueDetail.css';

const STATUSES: IssueStatus[] = ['Backlog', 'Todo', 'In Progress', 'Done', 'Cancelled'];
const PRIORITIES: IssuePriority[] = ['No priority', 'Urgent', 'High', 'Medium', 'Low'];

export default function IssueDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [issue, setIssue] = useState<Issue | null>(null);
  const [loading, setLoading] = useState(true);
  const [editingTitle, setEditingTitle] = useState(false);
  const [editingDesc, setEditingDesc] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [showStatusMenu, setShowStatusMenu] = useState(false);
  const [showPriorityMenu, setShowPriorityMenu] = useState(false);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    fetchIssue(parseInt(id))
      .then((data) => {
        setIssue(data);
        setTitle(data.title);
        setDescription(data.description);
      })
      .catch(() => navigate('/'))
      .finally(() => setLoading(false));
  }, [id, navigate]);

  const handleUpdate = async (updates: Partial<Issue>) => {
    if (!issue) return;
    try {
      const updated = await updateIssue(issue.id, updates);
      setIssue(updated);
      setTitle(updated.title);
      setDescription(updated.description);
    } catch (err) {
      console.error('Failed to update issue:', err);
    }
  };

  const handleTitleBlur = () => {
    setEditingTitle(false);
    if (title !== issue?.title && title.trim()) {
      handleUpdate({ title });
    }
  };

  const handleDescBlur = () => {
    setEditingDesc(false);
    if (description !== issue?.description) {
      handleUpdate({ description });
    }
  };

  const handleDelete = async () => {
    if (!issue || !confirm('Delete this issue?')) return;
    try {
      await deleteIssue(issue.id);
      navigate('/');
    } catch (err) {
      console.error('Failed to delete issue:', err);
    }
  };

  if (loading || !issue) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="issue-detail-layout">
      <div className="issue-detail-main">
        <div className="issue-detail-topbar">
          <div className="topbar-breadcrumb">
            <button className="back-btn" onClick={() => navigate('/')}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M10 4l-4 4 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <span className="breadcrumb-team">MCP Workshop</span>
            <span className="breadcrumb-sep">&gt;</span>
            <span className="breadcrumb-id">{issue.identifier}</span>
            <span className="breadcrumb-title">{issue.title}</span>
          </div>
          <div className="topbar-actions">
            <button className="action-btn" onClick={handleDelete} title="Delete issue">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M4 5h8M5.5 5V4a1 1 0 011-1h3a1 1 0 011 1v1M6.5 7v4M9.5 7v4M5 5l.5 7a1 1 0 001 1h3a1 1 0 001-1L11 5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>

        <div className="issue-detail-content">
          {editingTitle ? (
            <input
              className="issue-title-input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              onBlur={handleTitleBlur}
              onKeyDown={(e) => e.key === 'Enter' && handleTitleBlur()}
              autoFocus
            />
          ) : (
            <h1
              className="issue-detail-title"
              onClick={() => setEditingTitle(true)}
            >
              {issue.title}
            </h1>
          )}

          {editingDesc ? (
            <textarea
              className="issue-desc-input"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              onBlur={handleDescBlur}
              placeholder="Add a description..."
              autoFocus
              rows={6}
            />
          ) : (
            <div
              className="issue-detail-desc"
              onClick={() => setEditingDesc(true)}
            >
              {issue.description || (
                <span className="placeholder-text">Add a description...</span>
              )}
            </div>
          )}
        </div>
      </div>

      <aside className="issue-detail-sidebar">
        <div className="sidebar-section">
          <h3 className="sidebar-section-title">
            Properties
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <path d="M3 4l2 2 2-2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
          </h3>

          <div className="property-row">
            <span className="property-label">
              <StatusIcon status={issue.status} size={14} />
            </span>
            <div className="property-dropdown-wrapper">
              <button
                className="property-value-btn"
                onClick={() => setShowStatusMenu(!showStatusMenu)}
              >
                {issue.status}
              </button>
              {showStatusMenu && (
                <div className="property-dropdown-menu">
                  {STATUSES.map((s) => (
                    <button
                      key={s}
                      className={`dropdown-item ${s === issue.status ? 'active' : ''}`}
                      onClick={() => {
                        handleUpdate({ status: s });
                        setShowStatusMenu(false);
                      }}
                    >
                      <StatusIcon status={s} size={14} />
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="property-row">
            <span className="property-label">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M3 7h8M3 4h8M3 10h5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
              Set priority
            </span>
            <div className="property-dropdown-wrapper">
              <button
                className="property-value-btn"
                onClick={() => setShowPriorityMenu(!showPriorityMenu)}
              >
                {issue.priority === 'No priority' ? '' : issue.priority}
              </button>
              {showPriorityMenu && (
                <div className="property-dropdown-menu">
                  {PRIORITIES.map((p) => (
                    <button
                      key={p}
                      className={`dropdown-item ${p === issue.priority ? 'active' : ''}`}
                      onClick={() => {
                        handleUpdate({ priority: p });
                        setShowPriorityMenu(false);
                      }}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="property-row">
            <span className="property-label">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <circle cx="7" cy="5" r="3" stroke="currentColor" strokeWidth="1.2" />
                <path d="M2 13c0-2.8 2.2-5 5-5s5 2.2 5 5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
              Assign
            </span>
            <input
              className="property-input"
              value={issue.assignee}
              onChange={(e) => handleUpdate({ assignee: e.target.value })}
              placeholder=""
            />
          </div>
        </div>

        <div className="sidebar-section">
          <h3 className="sidebar-section-title">
            Labels
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <path d="M3 4l2 2 2-2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
          </h3>
          <button className="add-property-btn">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M6 2v8M2 6h8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
            Add label
          </button>
        </div>

        <div className="sidebar-section">
          <h3 className="sidebar-section-title">
            Project
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <path d="M3 4l2 2 2-2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
          </h3>
          <button className="add-property-btn">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M6 2v8M2 6h8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
            Add to project
          </button>
        </div>
      </aside>
    </div>
  );
}
