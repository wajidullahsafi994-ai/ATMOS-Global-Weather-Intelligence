interface Props {
  className?: string;
  variant?: 'text' | 'rect' | 'circle';
}

export default function Skeleton({ className = '', variant = 'rect' }: Props) {
  const base = 'animate-pulse bg-slate-700/40';
  const shape =
    variant === 'circle'
      ? 'rounded-full'
      : variant === 'text'
        ? 'h-4 rounded'
        : 'rounded-xl';
  return <div className={`${base} ${shape} ${className}`} aria-hidden="true" />;
}
