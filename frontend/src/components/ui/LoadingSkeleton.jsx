import { cn } from '../../utils';

export default function LoadingSkeleton({ className = '' }) {
  return <div className={cn('bg-gray-100 rounded animate-skeleton-pulse', className)} />;
}

export function ProductCardSkeleton() {
  return (
    <div className="flex flex-col gap-3">
      <LoadingSkeleton className="w-full aspect-[3/4] rounded-card" />
      <LoadingSkeleton className="h-4 w-3/4 rounded" />
      <LoadingSkeleton className="h-4 w-1/2 rounded" />
      <LoadingSkeleton className="h-6 w-1/3 rounded" />
    </div>
  );
}

export function ProductGridSkeleton({ count = 8 }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}
