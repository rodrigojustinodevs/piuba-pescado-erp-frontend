import { fmtMoney } from '@/features/reportExport/format';
import { formatCalendarDatePtBR } from '@/shared/utils/dateFormat';
import type { ManagementPlanDraft } from '../../types';
import { CULTURE_SYSTEM_LABELS } from '../../utils/labels';
import { fmtValue } from '../../utils/planFormat';
import { PlanBlock, PlanNotice, PlanStat, PlanStats } from './blocks';

const FCR_WARNING = 'fcr_out_of_reference';
const MISSING_FEED = 'Não calculado: falta taxa de ração para parte do ciclo.';

/** Junta só as partes com valor; um `—` dentro da dica não informa nada. */
function hint(...parts: Array<string | false | null>): string | undefined {
  return parts.filter(Boolean).join(' · ') || undefined;
}

type FeedNumbersProps = {
  projection: ManagementPlanDraft['projection'];
  unreliable: boolean;
};

function FeedStats({ projection, unreliable }: Readonly<FeedNumbersProps>) {
  const { totalFeedKg, feedConversion, referenceFcr, estimatedFeedCost, feedPricePerKg } =
    projection;
  const suffix = unreliable ? (
    <span className="font-normal text-amber-800"> (não confiável)</span>
  ) : null;

  return (
    <>
      <PlanStat label="Ração total">
        {totalFeedKg === null ? (
          <span className="font-normal">{MISSING_FEED}</span>
        ) : (
          <Reliability unreliable={unreliable}>
            {fmtValue(totalFeedKg, 'kg')}
            {suffix}
          </Reliability>
        )}
      </PlanStat>
      <PlanStat
        label="Conversão alimentar (FCA)"
        hint={hint(referenceFcr !== null && `Referência: ${fmtValue(referenceFcr, '', 2)}`)}
      >
        <Reliability unreliable={unreliable}>
          {fmtValue(feedConversion, '', 2)}
          {feedConversion === null ? null : suffix}
        </Reliability>
      </PlanStat>
      <PlanStat
        label="Custo estimado da ração"
        hint={hint(feedPricePerKg !== null && `${fmtMoney(feedPricePerKg)} por kg`)}
      >
        <Reliability unreliable={unreliable}>
          {fmtMoney(estimatedFeedCost)}
          {estimatedFeedCost === null ? null : suffix}
        </Reliability>
      </PlanStat>
    </>
  );
}

/** Valor não confiável perde o destaque dos demais números. */
function Reliability({
  unreliable,
  children,
}: Readonly<{ unreliable: boolean; children: React.ReactNode }>) {
  return unreliable ? (
    <span className="font-normal text-muted-foreground">{children}</span>
  ) : (
    <>{children}</>
  );
}

const LIMIT_SOURCE_LABELS = {
  species: 'limite da espécie',
  application_default: 'limite padrão do sistema',
} as const;

function DensityStat({ density }: Readonly<{ density: ManagementPlanDraft['density'] }>) {
  const exceeds = density.exceedsLimit === true;
  const source = density.limitSource ? ` (${LIMIT_SOURCE_LABELS[density.limitSource]})` : '';
  return (
    <PlanStat
      label="Densidade na despesca"
      alert={exceeds}
      hint={hint(
        density.currentKgM3 !== null && `Hoje: ${fmtValue(density.currentKgM3, 'kg/m³', 2)}`,
        density.limitKgM3 !== null && `Limite: ${fmtValue(density.limitKgM3, 'kg/m³', 2)}${source}`,
        density.maxAnimalsAtTarget !== null &&
          `Máximo na meta: ${fmtValue(density.maxAnimalsAtTarget, 'animais', 0)}`,
        density.cultureSystem !== null && CULTURE_SYSTEM_LABELS[density.cultureSystem],
      )}
    >
      {fmtValue(density.projectedKgM3, 'kg/m³', 2)}
      {exceeds ? ' — acima do limite' : null}
    </PlanStat>
  );
}

export function PlanNumbers({ draft }: Readonly<{ draft: ManagementPlanDraft }>) {
  const { current, projection, density } = draft;
  const fcrWarning = draft.warnings.find((warning) => warning.code === FCR_WARNING);

  return (
    <PlanBlock title="Números do lote">
      {fcrWarning ? (
        <PlanNotice tone="warning" title="Ração, conversão e custo não são confiáveis">
          <p>{fcrWarning.message}</p>
        </PlanNotice>
      ) : null}
      <PlanStats>
        <PlanStat
          label="Peso médio atual"
          hint={hint(
            current.observedDailyGainG !== null &&
              `Ganho observado: ${fmtValue(current.observedDailyGainG, 'g/dia', 2)}`,
          )}
        >
          {fmtValue(current.averageWeightG, 'g')}
        </PlanStat>
        <PlanStat
          label="Animais vivos"
          hint={hint(
            current.survivalPct !== null && `Sobrevivência: ${fmtValue(current.survivalPct, '%')}`,
          )}
        >
          {fmtValue(current.alive, '', 0)}
        </PlanStat>
        <PlanStat
          label="Biomassa atual"
          hint={hint(
            current.dailyFeedKg !== null &&
              `Ração hoje: ${fmtValue(current.dailyFeedKg, 'kg/dia')}`,
          )}
        >
          {fmtValue(current.biomassKg, 'kg')}
        </PlanStat>
        <PlanStat
          label="Despesca prevista"
          hint={`Em ${fmtValue(projection.durationDays, 'dias', 0)}, com ${fmtValue(projection.harvestWeightG, 'g')}`}
        >
          {formatCalendarDatePtBR(projection.harvestDate)}
        </PlanStat>
        <PlanStat
          label="Biomassa na despesca"
          hint={`${fmtValue(projection.aliveAtHarvest, 'animais', 0)}`}
        >
          {fmtValue(projection.harvestBiomassKg, 'kg')}
        </PlanStat>
        <DensityStat density={density} />
        <FeedStats projection={projection} unreliable={fcrWarning !== undefined} />
      </PlanStats>
    </PlanBlock>
  );
}
