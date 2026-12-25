import type { ReactNode } from 'react';
import { cn } from '@/shared/lib/utils';

/** Blocos visuais das seções do plano. Os textos da IA são sempre renderizados como texto puro. */

export function PlanBlock({ title, children }: Readonly<{ title: string; children: ReactNode }>) {
  return (
    <section className="min-w-0 space-y-3">
      <h3 className="text-sm font-semibold text-foreground text-balance">{title}</h3>
      {children}
    </section>
  );
}

const NOTICE_TONES = {
  info: 'border-sky-200 bg-sky-50 text-sky-900',
  warning: 'border-amber-200 bg-amber-50 text-amber-900',
  danger: 'border-red-200 bg-red-50 text-red-800',
} as const;

export function PlanNotice({
  tone,
  title,
  id,
  role,
  children,
}: Readonly<{
  tone: keyof typeof NOTICE_TONES;
  title?: string;
  id?: string;
  role?: 'status' | 'alert';
  children: ReactNode;
}>) {
  return (
    <div
      id={id}
      role={role}
      className={cn('wrap-break-word rounded-lg border p-4 text-sm', NOTICE_TONES[tone])}
    >
      {title ? <p className="mb-1 font-medium">{title}</p> : null}
      {children}
    </div>
  );
}

export function PlanText({ label, children }: Readonly<{ label: string; children: string }>) {
  if (!children) return null;
  return (
    <div className="min-w-0">
      <h4 className="text-xs font-medium text-muted-foreground">{label}</h4>
      <p className="mt-0.5 whitespace-pre-line wrap-break-word text-sm text-foreground">
        {children}
      </p>
    </div>
  );
}

export function PlanBullets({ items }: Readonly<{ items: readonly string[] }>) {
  return (
    <ul className="list-disc space-y-1 pl-5 text-sm">
      {items.map((item, index) => (
        <li key={`${index}-${item}`} className="wrap-break-word">
          {item}
        </li>
      ))}
    </ul>
  );
}

export function PlanBulletGroup({
  label,
  items,
}: Readonly<{ label: string; items: readonly string[] }>) {
  if (items.length === 0) return null;
  return (
    <div className="min-w-0">
      <h4 className="mb-0.5 text-xs font-medium text-muted-foreground">{label}</h4>
      <PlanBullets items={items} />
    </div>
  );
}

export function PlanStats({ children }: Readonly<{ children: ReactNode }>) {
  return <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">{children}</dl>;
}

export function PlanStat({
  label,
  hint,
  alert = false,
  children,
}: Readonly<{ label: string; hint?: ReactNode; alert?: boolean; children: ReactNode }>) {
  return (
    <div
      className={cn(
        'min-w-0 rounded-lg border p-3',
        alert ? 'border-red-200 bg-red-50' : 'border-border bg-muted/30',
      )}
    >
      <dt className="text-xs font-medium text-muted-foreground">{label}</dt>
      <dd
        className={cn(
          'mt-1 wrap-break-word text-sm font-semibold tabular-nums',
          alert ? 'text-red-800' : 'text-foreground',
        )}
      >
        {children}
      </dd>
      {hint ? (
        <dd
          className={cn(
            'mt-0.5 wrap-break-word text-xs tabular-nums',
            alert ? 'text-red-800' : 'text-muted-foreground',
          )}
        >
          {hint}
        </dd>
      ) : null}
    </div>
  );
}

/** Tabela que rola na horizontal dentro do próprio bloco; focável para rolar pelo teclado. */
export function PlanTable({
  caption,
  headers,
  children,
}: Readonly<{ caption: string; headers: readonly string[]; children: ReactNode }>) {
  return (
    <div
      role="region"
      aria-label={caption}
      tabIndex={0}
      className="max-h-96 overflow-auto rounded-lg border border-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <table className="w-full text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-muted">
          <tr>
            {headers.map((header) => (
              <th
                key={header}
                scope="col"
                className="px-3 py-2 text-left align-bottom font-medium text-muted-foreground"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">{children}</tbody>
      </table>
    </div>
  );
}

export function PlanCell({
  wide = false,
  children,
}: Readonly<{ wide?: boolean; children: ReactNode }>) {
  return (
    <td
      className={cn(
        'px-3 py-2 align-top text-foreground tabular-nums',
        wide ? 'min-w-48' : 'whitespace-nowrap',
      )}
    >
      {children}
    </td>
  );
}
