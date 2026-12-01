interface Props {
  fullScreen?: boolean;
  label?: string;
}

export default function Loading({ fullScreen = false, label = 'Loading' }: Props) {
  const spinner = (
    <div className="flex flex-col items-center gap-3" role="status" aria-label={label}>
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-atmos-200 border-t-atmos-500" />
      <span className="text-sm text-slate-400">{label}…</span>
    </div>
  );

  if (fullScreen) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950">
        {spinner}
      </div>
    );
  }
  return <div className="flex items-center justify-center py-12">{spinner}</div>;
}
