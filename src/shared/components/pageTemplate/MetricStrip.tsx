import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { Skeleton } from '@/shared/components/ui/Skeleton';

/** Faixa de indicadores: 2 colunas no celular, 4 a partir de `xl`. */
export function MetricStrip({ label, children }: Readonly<{ label: string; children: ReactNode }>) {
  return (
    <section
      aria-label={label}
      className="overflow-hidden rounded-xl border border-border bg-border"
    >
      <dl className="grid grid-cols-2 gap-px xl:grid-cols-4">{children}</dl>
    </section>
  );
}

type MetricProps = Readonly<{
  label: string;
  value: string;
  unit?: string;
  note?: ReactNode;
  icon: LucideIcon;
  isLoading?: boolean;
}>;

export function Metric({ label, value, unit, note, icon: Icon, isLoading = false }: MetricProps) {
  return (
    <div className="flex min-w-0 flex-col bg-card p-4 sm:p-5">
      <dt className="flex items-center gap-2 text-sm text-muted-foreground">
        <Icon className="size-4 shrink-0 text-primary" aria-hidden="true" />
        {label}
      </dt>
      {isLoading ? (
        <dd className="mt-2">
          <span className="sr-only">Carregando…</span>
          <Skeleton className="h-9 w-24" />
        </dd>
      ) : (
        <>
          <dd className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {value}
            {unit ? (
              <span className="ml-1 text-sm font-normal tracking-normal text-muted-foreground">
                {unit}
              </span>
            ) : null}
          </dd>
          {note ? <dd className="mt-1 text-xs text-muted-foreground">{note}</dd> : null}
        </>
      )}
    </div>
  );
}
