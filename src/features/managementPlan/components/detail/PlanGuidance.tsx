import { EMPTY_VALUE } from '@/features/reportExport/format';
import { DetailsStatusBadge } from '@/shared/components/detailsDialog';
import { formatCalendarDatePtBR } from '@/shared/utils/dateFormat';
import type { ManagementPlanContent } from '../../types';
import { RISK_SEVERITY, waterParameterLabel } from '../../utils/labels';
import { fmtRange, fmtValue } from '../../utils/planFormat';
import { PlanBlock, PlanBulletGroup, PlanBullets, PlanCell, PlanTable, PlanText } from './blocks';

const severityOrder = (risk: ManagementPlanContent['risks'][number]) =>
  RISK_SEVERITY[risk.severity]?.order ?? Number.MAX_SAFE_INTEGER;

/** Orientações escritas pela IA: água, biometria, sanidade, despesca, indicadores e riscos. */
export function PlanGuidance({ content }: Readonly<{ content: ManagementPlanContent }>) {
  const { waterQualityMonitoring, biometryPlan, healthBiosecurity, harvestPlan, kpis } = content;
  const risks = content.risks.toSorted((a, b) => severityOrder(a) - severityOrder(b));

  return (
    <>
      {waterQualityMonitoring.length > 0 ? (
        <PlanBlock title="Qualidade da água">
          <PlanTable
            caption="Monitoramento da qualidade da água"
            headers={['Parâmetro', 'Ideal', 'Crítico', 'Frequência', 'Ação corretiva']}
          >
            {waterQualityMonitoring.map((row) => (
              <tr key={row.parameter}>
                <PlanCell>{waterParameterLabel(row.parameter)}</PlanCell>
                <PlanCell>{fmtRange(row.idealMin, row.idealMax, row.unit)}</PlanCell>
                <PlanCell>{row.criticalThreshold ?? EMPTY_VALUE}</PlanCell>
                <PlanCell>{row.frequency}</PlanCell>
                <PlanCell wide>{row.correctiveAction}</PlanCell>
              </tr>
            ))}
          </PlanTable>
        </PlanBlock>
      ) : null}

      <PlanBlock title="Biometria">
        <p className="text-sm">
          A cada {fmtValue(biometryPlan.frequencyDays, 'dias', 0)}. Amostra:{' '}
          {biometryPlan.sampleSize}
        </p>
        <PlanText label="Procedimento">{biometryPlan.procedure}</PlanText>
        <PlanText label="Ajuste da ração">{biometryPlan.feedAdjustmentRule}</PlanText>
      </PlanBlock>

      <PlanBlock title="Sanidade e biossegurança">
        <div className="grid gap-4 md:grid-cols-2">
          <PlanBulletGroup
            label="Preparação do viveiro"
            items={healthBiosecurity.pondPreparation}
          />
          <PlanText label="Aclimatação">{healthBiosecurity.acclimation}</PlanText>
          <PlanBulletGroup label="Profilaxia" items={healthBiosecurity.prophylaxis} />
          <PlanBulletGroup label="Sinais de alerta" items={healthBiosecurity.warningSigns} />
          <PlanText label="Em caso de mortalidade">{healthBiosecurity.mortalityProtocol}</PlanText>
        </div>
      </PlanBlock>

      <PlanBlock title="Despesca">
        <p className="text-sm tabular-nums">
          Data estimada: {formatCalendarDatePtBR(harvestPlan.estimatedDate)} · Jejum:{' '}
          {fmtValue(harvestPlan.fastingHours, 'h')}
        </p>
        <div className="grid gap-4 md:grid-cols-2">
          <PlanBulletGroup label="Procedimento" items={harvestPlan.procedure} />
          <PlanBulletGroup label="Pós-despesca" items={harvestPlan.postHarvest} />
        </div>
      </PlanBlock>

      {kpis.length > 0 ? (
        <PlanBlock title="Indicadores">
          <PlanTable
            caption="Indicadores do plano"
            headers={['Indicador', 'Meta', 'Alerta quando']}
          >
            {kpis.map((kpi, index) => (
              <tr key={`${index}-${kpi.name}`}>
                <PlanCell>{kpi.name}</PlanCell>
                <PlanCell>{kpi.target}</PlanCell>
                <PlanCell wide>{kpi.alertCondition}</PlanCell>
              </tr>
            ))}
          </PlanTable>
        </PlanBlock>
      ) : null}

      {risks.length > 0 ? (
        <PlanBlock title="Riscos">
          <ul className="space-y-3">
            {risks.map((risk, index) => {
              const severity = RISK_SEVERITY[risk.severity];
              return (
                <li key={`${index}-${risk.description}`} className="text-sm">
                  {severity ? (
                    <DetailsStatusBadge tone={severity.tone} label={severity.label} />
                  ) : null}
                  <p className="mt-1 wrap-break-word font-medium">{risk.description}</p>
                  <p className="wrap-break-word text-muted-foreground">{risk.action}</p>
                </li>
              );
            })}
          </ul>
        </PlanBlock>
      ) : null}

      {content.assumptions.length > 0 ? (
        <PlanBlock title="Premissas">
          <PlanBullets items={content.assumptions} />
        </PlanBlock>
      ) : null}
    </>
  );
}
