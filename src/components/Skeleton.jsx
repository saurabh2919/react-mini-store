import './Skeleton.css';

export function Skeleton({ className = '' }) {
  return <span aria-hidden="true" className={`skeleton-shimmer ${className}`} />;
}

export function SessionSkeleton() {
  return (
    <div className="mx-auto grid max-w-md gap-5 px-4 py-12" role="status">
      <span className="sr-only">Checking your session</span>
      <Skeleton className="h-8 w-2/3 rounded" />
      <Skeleton className="h-5 w-full rounded" />
      <Skeleton className="h-5 w-3/4 rounded" />
    </div>
  );
}

export function OrderSkeleton({ label }) {
  return (
    <div className="store-panel mt-4 grid gap-5" role="status">
      <span className="sr-only">{label}</span>
      <div className="flex justify-between">
        <Skeleton className="h-6 w-1/2 rounded" />
        <Skeleton className="h-6 w-16 rounded-full" />
      </div>
      <Skeleton className="h-4 w-2/3 rounded" />
      <div className="flex items-center gap-3">
        <Skeleton className="size-14 rounded-lg" />
        <Skeleton className="h-5 w-1/2 rounded" />
      </div>
      <Skeleton className="h-6 w-24 justify-self-end rounded" />
    </div>
  );
}
