/**
 * Modelo das telas internas. Referência de uso: src/features/dashboard/components/DashboardView.tsx
 *
 *   <PageTemplate title description actions>
 *     <MetricStrip label> <Metric/>… </MetricStrip>
 *     <Panel title status onRetry action={<PanelLink/>}> … </Panel>
 *   </PageTemplate>
 */
export { PageTemplate } from './PageTemplate';
export { Panel, type PanelStatus } from './Panel';
export { PanelLink } from './PanelLink';
export { Metric, MetricStrip } from './MetricStrip';
