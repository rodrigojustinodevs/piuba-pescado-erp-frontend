import { TriangleAlert } from 'lucide-react';
import {
  parameterStatus,
  WATER_THRESHOLDS,
  type WaterParam,
} from '@/features/waterQuality/utils/thresholds';
import { cn } from '@/shared/lib/utils';
import { formatNumber } from '@/shared/utils/numberFormat';
import { toNumber } from '../utils/aggregate';

type WaterValueProps = Readonly<{
  param: WaterParam;
  value: string | number | null | undefined;
  /** Oculta a unidade quando o cabeçalho da coluna já a informa. */
  hideUnit?: boolean;
  className?: string;
}>;

/** Valor de um parâmetro da água, com aviso (ícone + texto) quando sai da faixa ideal. */
export function WaterValue({ param, value, hideUnit = false, className }: WaterValueProps) {
  const parsed = toNumber(value);
  if (parsed === null) return <span className={cn('text-muted-foreground', className)}>—</span>;
  const status = parameterStatus(param, parsed);
  const { unit } = WATER_THRESHOLDS[param];
  return (
    <span
      className={cn('inline-flex items-center gap-1 whitespace-nowrap tabular-nums', className)}
    >
      {formatNumber(parsed, { maximumFractionDigits: 2 })}
      {unit && !hideUnit ? `\u00A0${unit}` : null}
      {status && !status.inRange ? (
        <>
          <TriangleAlert
            className={cn(
              'size-3.5 shrink-0',
              status.tone === 'danger'
                ? 'text-rose-600 dark:text-rose-400'
                : 'text-amber-600 dark:text-amber-400',
            )}
            aria-hidden="true"
          />
          <span className="sr-only">({status.label})</span>
        </>
      ) : null}
    </span>
  );
}
