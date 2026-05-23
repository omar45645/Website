import { cn } from "@/lib/utils";

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-md bg-ao-border/60",
        className
      )}
    />
  );
}

export function ToolCardSkeleton() {
  return (
    <div className="flex flex-col rounded-2xl border border-ao-border bg-ao-card p-5 shadow-card">
      <div className="flex items-start justify-between mb-4">
        <Skeleton className="h-11 w-11 rounded-xl" />
      </div>
      <Skeleton className="h-3.5 w-3/4 mb-2" />
      <Skeleton className="h-2.5 w-full mb-1" />
      <Skeleton className="h-2.5 w-2/3 mb-4" />
      <div className="mt-auto flex items-center gap-1.5">
        <Skeleton className="h-1.5 w-1.5 rounded-full" />
        <Skeleton className="h-2 w-10" />
      </div>
    </div>
  );
}

export function ProgramCardSkeleton() {
  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-ao-border bg-ao-card p-6">
      <div className="flex items-center justify-between">
        <Skeleton className="h-5 w-24 rounded-full" />
      </div>
      <Skeleton className="h-12 w-12 rounded-2xl" />
      <div>
        <Skeleton className="h-4 w-3/5 mb-2" />
        <Skeleton className="h-3 w-full mb-1" />
        <Skeleton className="h-3 w-4/5" />
      </div>
    </div>
  );
}

export function StatCardSkeleton() {
  return (
    <div className="relative overflow-hidden rounded-xl border border-ao-border bg-ao-card shadow-card">
      <div className="absolute left-0 top-0 bottom-0 w-1 rounded-l-xl bg-ao-border/60" />
      <div className="px-5 py-5 pl-6">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <Skeleton className="h-2 w-20 mb-2" />
            <Skeleton className="h-8 w-12 mb-2" />
            <Skeleton className="h-2 w-24" />
          </div>
          <Skeleton className="h-11 w-11 rounded-xl" />
        </div>
      </div>
    </div>
  );
}
