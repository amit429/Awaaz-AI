import { Phone, type LucideIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { initials } from '@/lib/format';
import { cn } from '@/lib/utils';

export function Person({ name, accent, className }: { name?: string | null; accent?: boolean; className?: string }) {
  return (
    <Avatar className={cn('size-11', className)}>
      <AvatarFallback className={cn('text-sm font-semibold', accent ? 'bg-accent text-accent-foreground' : 'bg-secondary text-secondary-foreground')}>{name ? initials(name) : <Phone className="size-4" />}</AvatarFallback>
    </Avatar>
  );
}

/** A bordered list: one card, rows divided by lines. Used instead of a stack of separate cards. */
export function RowList({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn('divide-y overflow-hidden rounded-2xl border bg-card', className)}>{children}</div>;
}

export function EmptyState({ title, body, action, icon: Icon }: { title: string; body: string; action?: React.ReactNode; icon?: LucideIcon }) {
  return (
    <div className="rounded-2xl border border-dashed p-8 text-center">
      {Icon && <span className="mx-auto mb-3 grid size-11 place-items-center rounded-full bg-secondary text-muted-foreground"><Icon className="size-5" aria-hidden="true" /></span>}
      <p className="font-medium">{title}</p>
      <p className="mx-auto mt-1 max-w-sm text-sm text-muted-foreground">{body}</p>
      {action && <div className="mt-4 flex justify-center">{action}</div>}
    </div>
  );
}

/** Placeholder rows shaped like the lists they stand in for (avatar, two lines of text). */
export function RowListSkeleton({ rows = 3, avatar = true }: { rows?: number; avatar?: boolean }) {
  const { t } = useTranslation();
  return (
    <RowList>
      <span role="status" className="sr-only">{t('common.loading')}</span>
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} aria-hidden="true" className="flex items-center gap-3 p-3.5">
          {avatar && <Skeleton className="size-11 shrink-0 rounded-full" />}
          <div className="grid flex-1 gap-2">
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-3.5 w-3/4" />
          </div>
        </div>
      ))}
    </RowList>
  );
}

/** Shown when a list could not be fetched, so a failure is never mistaken for "nothing here yet". */
export function QueryError({ onRetry, className }: { onRetry: () => void; className?: string }) {
  const { t } = useTranslation();
  return (
    <Alert variant="destructive" role="alert" className={className}>
      <AlertDescription className="flex flex-wrap items-center justify-between gap-3">
        <span>{t('common.serverDown')}</span>
        <Button size="sm" variant="outline" onClick={onRetry}>{t('common.tryAgain')}</Button>
      </AlertDescription>
    </Alert>
  );
}
