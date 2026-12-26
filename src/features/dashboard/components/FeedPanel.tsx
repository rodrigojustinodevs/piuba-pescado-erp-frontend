import { Panel, PanelLink, type PanelStatus } from '@/shared/components/pageTemplate';
import { formatNumber } from '@/shared/utils/numberFormat';
import { DASHBOARD_WINDOW_DAYS, type FeedByBatch } from '../utils/aggregate';

const kg = (value: number) => `${formatNumber(value, { maximumFractionDigits: 1 })}\u00A0kg`;

type FeedPanelProps = Readonly<{
  items: FeedByBatch[];
  total: number;
  status: PanelStatus;
  onRetry: () => void;
  className?: string;
}>;

export function FeedPanel({ items, total, status, onRetry, className }: FeedPanelProps) {
  const max = items[0]?.quantity || 1;
  return (
    <Panel
      title="Ração por lote"
      description={`${kg(total)} nos últimos ${DASHBOARD_WINDOW_DAYS} dias`}
      action={<PanelLink href="/company/feedings">Ver registros</PanelLink>}
      status={status}
      empty={`Nenhuma alimentação registrada nos últimos ${DASHBOARD_WINDOW_DAYS} dias.`}
      onRetry={onRetry}
      className={className}
    >
      <ul className="space-y-4">
        {items.map((item) => (
          <li key={item.batch}>
            <div className="flex items-baseline justify-between gap-3 text-sm">
              <span className="min-w-0 truncate">{item.batch}</span>
              <span className="shrink-0 font-medium tabular-nums">{kg(item.quantity)}</span>
            </div>
            <div className="mt-1.5 h-2 rounded-r bg-muted" aria-hidden="true">
              <div
                className="h-full rounded-r bg-primary"
                style={{ width: `${(item.quantity / max) * 100}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
