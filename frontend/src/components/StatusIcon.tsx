import './StatusIcon.css';

interface StatusIconProps {
  status: string;
  size?: number;
}

export default function StatusIcon({ status, size = 16 }: StatusIconProps) {
  const getStatusClass = () => {
    switch (status.toLowerCase()) {
      case 'todo':
        return 'status-todo';
      case 'in progress':
        return 'status-inprogress';
      case 'done':
        return 'status-done';
      case 'cancelled':
        return 'status-cancelled';
      case 'backlog':
      default:
        return 'status-backlog';
    }
  };

  const getStatusContent = () => {
    switch (status.toLowerCase()) {
      case 'done':
        return (
          <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
            <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5" />
            <path d="M5.5 8l2 2 3-3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );
      case 'in progress':
        return (
          <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
            <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5" />
            <path d="M8 2a6 6 0 010 12" fill="currentColor" opacity="0.3" />
          </svg>
        );
      case 'cancelled':
        return (
          <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
            <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5" />
            <path d="M5.5 5.5l5 5M10.5 5.5l-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        );
      case 'todo':
        return (
          <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
            <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        );
      case 'backlog':
      default:
        return (
          <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
            <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 2" />
          </svg>
        );
    }
  };

  return (
    <span className={`status-icon ${getStatusClass()}`}>
      {getStatusContent()}
    </span>
  );
}
