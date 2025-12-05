'use client';

import { Card, CardContent, CardHeader } from '@/components/ui/card';

/**
 * Skeleton loader for form inputs
 */
export function FormSkeleton() {
  return (
    <Card>
      <CardHeader>
        <div className="h-6 bg-muted rounded w-1/3 mb-2"></div>
        <div className="h-4 bg-muted rounded w-2/3"></div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="h-4 bg-muted rounded w-1/4"></div>
          <div className="h-10 bg-muted rounded"></div>
        </div>
        <div className="space-y-2">
          <div className="h-4 bg-muted rounded w-1/4"></div>
          <div className="h-24 bg-muted rounded"></div>
        </div>
        <div className="h-10 bg-muted rounded w-1/3"></div>
      </CardContent>
    </Card>
  );
}

/**
 * Skeleton loader for results display
 */
export function ResultsSkeleton() {
  return (
    <Card>
      <CardHeader>
        <div className="h-6 bg-muted rounded w-1/3"></div>
      </CardHeader>
      <CardContent className="space-y-6">
        {Array.from({ length: 3 }).map((_, idx) => (
          <div key={idx} className="space-y-4 pb-6 border-b last:border-b-0">
            <div className="h-5 bg-muted rounded w-1/4"></div>
            <div className="space-y-2">
              <div className="h-4 bg-muted rounded"></div>
              <div className="h-4 bg-muted rounded w-5/6"></div>
              <div className="h-4 bg-muted rounded w-4/5"></div>
            </div>
            <div className="h-20 bg-muted rounded"></div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

/**
 * Skeleton loader for pricing cards
 */
export function PricingSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {Array.from({ length: 4 }).map((_, idx) => (
        <Card key={idx}>
          <CardHeader>
            <div className="h-6 bg-muted rounded w-1/2 mb-2"></div>
            <div className="h-4 bg-muted rounded w-3/4"></div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="h-8 bg-muted rounded w-1/3"></div>
            <div className="h-10 bg-muted rounded"></div>
            <div className="space-y-2">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-4 bg-muted rounded w-5/6"></div>
              ))}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

/**
 * Skeleton loader for dashboard
 */
export function DashboardSkeleton() {
  return (
    <div className="space-y-6">
      <div className="h-8 bg-muted rounded w-1/3"></div>
      <FormSkeleton />
      <ResultsSkeleton />
    </div>
  );
}

/**
 * Skeleton loader for table rows
 */
export function TableRowSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div className="space-y-2">
      {Array.from({ length: rows }).map((_, idx) => (
        <div key={idx} className="flex gap-4 p-4 bg-muted rounded">
          <div className="h-4 bg-background rounded flex-1"></div>
          <div className="h-4 bg-background rounded w-1/4"></div>
          <div className="h-4 bg-background rounded w-1/4"></div>
        </div>
      ))}
    </div>
  );
}
