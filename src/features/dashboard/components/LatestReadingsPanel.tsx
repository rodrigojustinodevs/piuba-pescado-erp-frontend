import type { WaterQuality } from '@/features/waterQuality/types';
import { DetailsStatusBadge } from '@/shared/components/detailsDialog';
import { Panel, PanelLink, type PanelStatus } from '@/shared/components/pageTemplate';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/shared/components/ui/Table';
import { formatNullableDatePtBR } from '@/shared/utils/dateFormat';
import { QUALITY_META } from '../utils/quality';
import { WaterValue } from './WaterValue';

type LatestReadingsPanelProps = Readonly<{
  readings: WaterQuality[];
  status: PanelStatus;
  onRetry: () => void;
}>;

export function LatestReadingsPanel({ readings, status, onRetry }: LatestReadingsPanelProps) {
  return (
    <Panel
      title="Últimas leituras"
      description="Registros mais recentes de qualidade da água"
      action={<PanelLink href="/company/water-qualities">Ver leituras</PanelLink>}
      status={status}
      empty="Nenhuma leitura registrada."
      onRetry={onRetry}
    >
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Viveiro</TableHead>
            <TableHead>Qualidade</TableHead>
            <TableHead className="whitespace-nowrap">Oxigênio (mg/L)</TableHead>
            <TableHead className="whitespace-nowrap">Temperatura (°C)</TableHead>
            <TableHead>pH</TableHead>
            <TableHead className="whitespace-nowrap">Amônia (mg/L)</TableHead>
            <TableHead>Medido em</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {readings.map((reading) => {
            const meta = QUALITY_META[reading.quality] ?? QUALITY_META.unknown;
            return (
              <TableRow key={reading.id}>
                <TableCell className="whitespace-nowrap font-medium">
                  {reading.tank?.name || '—'}
                </TableCell>
                <TableCell>
                  <DetailsStatusBadge tone={meta.tone} label={meta.label} />
                </TableCell>
                <TableCell>
                  <WaterValue param="dissolvedOxygen" value={reading.dissolvedOxygen} hideUnit />
                </TableCell>
                <TableCell>
                  <WaterValue param="temperature" value={reading.temperature} hideUnit />
                </TableCell>
                <TableCell>
                  <WaterValue param="ph" value={reading.ph} />
                </TableCell>
                <TableCell>
                  <WaterValue param="ammonia" value={reading.ammonia} hideUnit />
                </TableCell>
                <TableCell className="whitespace-nowrap tabular-nums text-muted-foreground">
                  {formatNullableDatePtBR(reading.measuredAt, true)}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </Panel>
  );
}
