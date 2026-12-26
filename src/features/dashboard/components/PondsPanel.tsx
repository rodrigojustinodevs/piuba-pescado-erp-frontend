import Link from 'next/link';
import { DetailsStatusBadge } from '@/shared/components/detailsDialog';
import { Panel, PanelLink, type PanelStatus } from '@/shared/components/pageTemplate';
import { formatRelativeTimePtBR } from '@/shared/utils/dateFormat';
import { parseApiDate, type PondStatus } from '../utils/aggregate';
import { QUALITY_META } from '../utils/quality';
import { WaterValue } from './WaterValue';

const MAX_PONDS = 9;

function summary(ponds: PondStatus[]): string {
  const count = (quality: PondStatus['quality']) =>
    ponds.filter((pond) => pond.quality === quality).length;
  const critical = count('critical');
  const warning = count('warning');
  const parts = [
    critical > 0 ? `${critical} em nível crítico` : null,
    warning > 0 ? `${warning} em atenção` : null,
  ].filter(Boolean);
  return parts.length > 0
    ? `${parts.join(' e ')}, de ${ponds.length} ativos`
    : `Nenhum problema na última leitura dos ${ponds.length} ativos`;
}

function PondCell({ pond }: Readonly<{ pond: PondStatus }>) {
  const { tank, quality, reading } = pond;
  const meta = QUALITY_META[quality];
  const measuredAt = parseApiDate(reading?.measuredAt);
  return (
    <li className="min-w-0">
      <Link
        href={`/company/tanks/${tank.id}`}
        className="flex h-full flex-col gap-3 rounded-lg border border-border p-3.5 transition-colors hover:border-primary/40 hover:bg-accent/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <span className="flex items-center justify-between gap-2">
          <span className="truncate text-sm font-medium">{tank.name}</span>
          <span className="flex shrink-0">
            <DetailsStatusBadge tone={meta.tone} label={reading ? meta.label : 'Sem leitura'} />
          </span>
        </span>
        {reading ? (
          <>
            <span className="grid grid-cols-2 gap-2">
              <span className="flex flex-col">
                <span className="text-xs text-muted-foreground">Oxigênio</span>
                <WaterValue
                  param="dissolvedOxygen"
                  value={reading.dissolvedOxygen}
                  className="font-semibold"
                />
              </span>
              <span className="flex flex-col">
                <span className="text-xs text-muted-foreground">Temperatura</span>
                <WaterValue
                  param="temperature"
                  value={reading.temperature}
                  className="font-semibold"
                />
              </span>
            </span>
            <span className="mt-auto text-xs text-muted-foreground">
              {measuredAt
                ? `Medido ${formatRelativeTimePtBR(measuredAt.toISOString())}`
                : 'Data da leitura não informada'}
            </span>
          </>
        ) : (
          <span className="text-xs text-pretty text-muted-foreground">
            Nenhuma medição recente deste viveiro.
          </span>
        )}
      </Link>
    </li>
  );
}

type PondsPanelProps = Readonly<{
  ponds: PondStatus[];
  status: PanelStatus;
  onRetry: () => void;
  className?: string;
}>;

/** Situação da água por viveiro, com os que pedem ação primeiro. */
export function PondsPanel({ ponds, status, onRetry, className }: PondsPanelProps) {
  const hidden = ponds.length - MAX_PONDS;
  return (
    <Panel
      title="Situação dos viveiros"
      description={ponds.length > 0 ? summary(ponds) : undefined}
      action={<PanelLink href="/company/tanks">Ver viveiros</PanelLink>}
      status={status}
      empty="Nenhum viveiro ativo. Cadastre um viveiro para acompanhar a qualidade da água."
      onRetry={onRetry}
      className={className}
    >
      <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,13.5rem),1fr))] gap-3">
        {ponds.slice(0, MAX_PONDS).map((pond) => (
          <PondCell key={pond.tank.id} pond={pond} />
        ))}
      </ul>
      {hidden > 0 ? (
        <p className="mt-3 text-xs text-muted-foreground">
          {hidden === 1 ? 'Mais 1 viveiro' : `Mais ${hidden} viveiros`} em situação igual ou melhor.
        </p>
      ) : null}
    </Panel>
  );
}
