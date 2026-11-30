import './PageLoader.css';

type Props = {
  label?: string;
  /** Compact inline loader for section skeletons. */
  compact?: boolean;
};

export function PageLoader({ label = 'Loading…', compact = false }: Props) {
  return (
    <div
      className={`page-loader${compact ? ' page-loader--compact' : ''}`}
      role="status"
      aria-live="polite"
      aria-busy="true"
      aria-label={label}
    >
      <span className="page-loader__spinner" aria-hidden="true" />
      <span className="page-loader__label">{label}</span>
    </div>
  );
}
