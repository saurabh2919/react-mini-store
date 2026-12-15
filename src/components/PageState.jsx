import { AlertCircle, PackageOpen, RefreshCw } from 'lucide-react';
import './PageState.css';

function StateCard({ icon: Icon, heading: Heading = 'h2', title, message, error, children }) {
  return (
    <div className="page-state" role={error ? 'alert' : undefined}>
      <span className="page-state-icon">
        <Icon size={28} strokeWidth={1.75} aria-hidden="true" />
      </span>
      <Heading className="page-state-title">{title}</Heading>
      <p className="page-state-text">{message}</p>
      {children}
    </div>
  );
}

export function EmptyState({ icon = PackageOpen, title, message, children }) {
  return (
    <StateCard icon={icon} title={title} message={message}>
      {children}
    </StateCard>
  );
}

export function ErrorState({ heading, title, message, onRetry, isRetrying = false }) {
  return (
    <StateCard error icon={AlertCircle} heading={heading} title={title} message={message}>
      {onRetry && (
        <button type="button" className="btn btn-primary" disabled={isRetrying} onClick={onRetry}>
          <RefreshCw size={16} aria-hidden="true" />
          {isRetrying ? 'Retrying…' : 'Retry'}
        </button>
      )}
    </StateCard>
  );
}
