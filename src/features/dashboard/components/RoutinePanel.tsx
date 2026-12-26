'use client';

import dynamic from 'next/dynamic';
import { useState } from 'react';
import { CircleCheck, Circle } from 'lucide-react';
import { useGate } from '@/shared/access/Gate';
import { Panel, type PanelStatus } from '@/shared/components/pageTemplate';
import { Button } from '@/shared/components/ui/Button';
import { Progress } from '@/shared/components/ui/Progress';
import { cn } from '@/shared/lib/utils';
import { toDateTimeLocalInputValue } from '@/shared/utils/datetimeForm';
import { formatNumber } from '@/shared/utils/numberFormat';
import type { PondRoutine, RoutineTask } from '../utils/routine';

const FeedingDialog = dynamic(() =>
  import('@/features/feeding/components/FeedingDialog').then((m) => m.FeedingDialog),
);
const WaterQualityDialog = dynamic(() =>
  import('@/features/waterQuality/components/WaterQualityDialog').then((m) => m.WaterQualityDialog),
);

const MAX_PONDS = 6;
const time = new Intl.DateTimeFormat('pt-BR', { hour: '2-digit', minute: '2-digit' });

function doneLabel({ doneAt, feedKg }: RoutineTask): string | null {
  if (!doneAt) return null;
  const at = time.format(doneAt);
  return feedKg === null
    ? at
    : `${formatNumber(feedKg, { maximumFractionDigits: 1 })}\u00A0kg · ${at}`;
}

type TaskRowProps = Readonly<{
  task: RoutineTask;
  tankName: string;
  disabled: boolean;
  onSelect: (task: RoutineTask) => void;
}>;

function TaskRow({ task, tankName, disabled, onSelect }: TaskRowProps) {
  const done = doneLabel(task);
  const Icon = done ? CircleCheck : Circle;
  return (
    <li>
      <button
        type="button"
        disabled={disabled}
        onClick={() => onSelect(task)}
        className="flex min-h-11 w-full touch-manipulation items-center gap-3 rounded-md px-2 py-1.5 text-left text-sm transition-colors hover:bg-accent/60 focus-visible:outline-2 focus-visible:outline-primary disabled:pointer-events-none"
      >
        <Icon
          className={cn('size-5 shrink-0', done ? 'text-primary' : 'text-muted-foreground')}
          aria-hidden="true"
        />
        <span className={cn('min-w-0 flex-1 truncate', done && 'text-muted-foreground')}>
          {task.label}
          <span className="sr-only">
            {' '}
            em {tankName}, {done ? 'concluída' : 'pendente'}
          </span>
        </span>
        <span
          className={cn(
            'shrink-0 text-xs tabular-nums',
            done ? 'text-muted-foreground' : 'font-medium text-primary',
          )}
        >
          {done ?? (disabled ? null : 'Registrar')}
        </span>
      </button>
    </li>
  );
}

type RoutinePanelProps = Readonly<{
  routine: PondRoutine[];
  status: PanelStatus;
  onRetry: () => void;
}>;

/** Checklist do dia do operador. Tocar na atividade abre o registro que a conclui. */
export function RoutinePanel({ routine, status, onRetry }: RoutinePanelProps) {
  const { enabled, reason } = useGate({ permission: 'create-feeding', write: true });
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<{ task: RoutineTask; now: string } | null>(null);

  const tasks = routine.flatMap((pond) => pond.tasks);
  const doneCount = tasks.filter((task) => task.doneAt).length;
  const allDone = doneCount === tasks.length;
  const visible = expanded ? routine : routine.slice(0, MAX_PONDS);

  const handleSelect = (task: RoutineTask) => {
    setSelected({ task, now: toDateTimeLocalInputValue(new Date().toISOString()) });
    setOpen(true);
  };

  return (
    <>
      <Panel
        title="Minhas atividades"
        description={
          reason ??
          (allDone ? 'Rotina de hoje concluída.' : 'Rotina de hoje. Toque para registrar.')
        }
        action={
          status === 'ready' ? (
            <p className="text-sm font-medium tabular-nums" aria-live="polite">
              {doneCount} de {tasks.length} concluídas
            </p>
          ) : null
        }
        status={status}
        empty="Nenhum lote ativo, então não há rotina para hoje."
        onRetry={onRetry}
      >
        <Progress
          value={tasks.length > 0 ? (doneCount / tasks.length) * 100 : 0}
          aria-label="Atividades concluídas hoje"
          className="mb-4"
        />
        <div className="grid gap-x-6 gap-y-4 md:grid-cols-2 2xl:grid-cols-3">
          {visible.map(({ tank, tasks: pondTasks }) => (
            <div key={tank.id} className="min-w-0">
              <h3 className="truncate border-b border-border px-2 pb-1.5 text-sm font-semibold">
                {tank.name}
              </h3>
              <ul className="mt-1">
                {pondTasks.map((task) => (
                  <TaskRow
                    key={task.id}
                    task={task}
                    tankName={tank.name}
                    disabled={!enabled}
                    onSelect={handleSelect}
                  />
                ))}
              </ul>
            </div>
          ))}
        </div>
        {routine.length > MAX_PONDS ? (
          <Button
            variant="ghost"
            className="mt-3 self-start"
            aria-expanded={expanded}
            onClick={() => setExpanded((value) => !value)}
          >
            {expanded ? 'Mostrar menos' : `Mostrar os ${routine.length} viveiros`}
          </Button>
        ) : null}
      </Panel>

      {selected?.task.kind === 'feeding' ? (
        <FeedingDialog
          open={open}
          onOpenChange={setOpen}
          mode="create"
          feeding={null}
          prefill={{ batchId: selected.task.targetId, feedingDate: selected.now }}
        />
      ) : null}
      {selected?.task.kind === 'water' ? (
        <WaterQualityDialog
          open={open}
          onOpenChange={setOpen}
          mode="create"
          record={null}
          prefill={{ tankId: selected.task.targetId, measuredAt: selected.now }}
        />
      ) : null}
    </>
  );
}
