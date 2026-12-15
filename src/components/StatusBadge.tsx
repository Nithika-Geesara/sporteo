import './StatusBadge.css';

export type StatusBadgeVariant = 'cyan' | 'red';

interface StatusBadgeProps {
  label: string;
  variant: StatusBadgeVariant;
}

export function StatusBadge({ label, variant }: StatusBadgeProps) {
  return (
    <span className={`status-badge status-badge--${variant}`}>
      <span className="status-badge__text">{label}</span>
    </span>
  );
}
