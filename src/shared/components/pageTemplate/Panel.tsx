import { useId, type ReactNode } from 'react';
import { Button } from '@/shared/components/ui/Button';
import { Skeleton } from '@/shared/components/ui/Skeleton';
import { cn } from '@/shared/lib/utils';

export type PanelStatus = 'loading' | 'error' | 'empty' | 'ready';

type PanelProps = Readonly<{
  title: string;
  description?: ReactNode;
  /** Link ou controle no canto do cabeçalho. */
  action?: ReactNode;
  status?: PanelStatus;
  /** Mensagem do estado `empty`. */
  empty?: ReactNode;
  onRetry?: () => void;
  className?: string;
  children: ReactNode;
}>;

/** Bloco de conteúdo com título. Cada painel trata o próprio carregamento, erro e vazio. */
export function Panel({
  title,
  description,
  action,
  status = 'ready',
  empty,
  onRetry,
  className,
  children,
}: PanelProps) {
  const titleId = useId();
  return (
    <section
      aria-labelledby={titleId}
      aria-busy={status === 'loading'}
      className={cn(
        'flex min-w-0 flex-col rounded-xl border border-border bg-card p-5 text-card-foreground',
        className,
      )}
    >
      <div className="mb-4 flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
        <div className="min-w-0 flex-1 basis-32">
          <h2 id={titleId} className="text-base font-semibold tracking-tight">
            {title}
          </h2>
          {description && status !== 'loading' && status !== 'error' ? (
            <p className="mt-0.5 text-sm text-muted-foreground">{description}</p>
          ) : null}
        </div>
        {action}
      </div>
      <PanelBody status={status} empty={empty} onRetry={onRetry}>
        {children}
      </PanelBody>
    </section>
  );
}

function PanelBody({
  status,
  empty,
  onRetry,
  children,
}: Pick<PanelProps, 'empty' | 'onRetry' | 'children'> & { status: PanelStatus }) {
  if (status === 'loading') {
    return (
      <>
        <output className="sr-only">Carregando…</output>
        <Skeleton className="min-h-48 w-full flex-1" />
      </>
    );
  }
  if (status === 'error') {
    return (
      <div role="alert" className="flex flex-1 flex-col items-center justify-center gap-3 py-8">
        <p className="text-center text-sm text-muted-foreground">
          Não foi possível carregar estes dados.
        </p>
        {onRetry ? (
          <Button variant="outline" size="sm" onClick={onRetry}>
            Tentar novamente
          </Button>
        ) : null}
      </div>
    );
  }
  if (status === 'empty') {
    return (
      <div className="flex flex-1 items-center justify-center py-8 text-center text-sm text-pretty text-muted-foreground">
        {empty}
      </div>
    );
  }
  return <>{children}</>;
}
