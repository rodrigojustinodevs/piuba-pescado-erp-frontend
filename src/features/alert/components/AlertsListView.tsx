'use client';

import { BellRing, CheckCheck } from 'lucide-react';
import { useState } from 'react';
import { Gate } from '@/shared/access/Gate';
import { useActionGuard } from '@/shared/access/useActionGuard';
import { DetailsStatusBadge } from '@/shared/components/detailsDialog';
import { Pagination, StatusFilterTabs } from '@/shared/components/list';
import {
  ListEmptyState,
  ListErrorState,
  ListLoadingState,
} from '@/shared/components/states/ListStates';
import { DataTable, type DataTableColumn } from '@/shared/components/Table';
import { Button } from '@/shared/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/Card';
import { PageHeader } from '@/shared/components/ui/PageHeader';
import { useAlertModal } from '@/shared/components/AlertModal/AlertModalContext';
import { formatDateTimeShortPtBR } from '@/shared/utils/dateFormat';
import {
  useAlerts,
  useResolveAlert,
  useResolveAllAlerts,
  useUnreadAlertsCount,
} from '../hooks/useAlerts';
import type { Alert } from '../types';
import { categoryLabel, SEVERITY_LABELS, severityTone } from '../utils/labels';

type Filter = 'pending' | 'resolved' | 'all';

const COLUMNS: Array<DataTableColumn<Alert>> = [
  {
    id: 'severity',
    header: 'Severidade',
    cell: (a) => (
      <DetailsStatusBadge
        tone={severityTone(a.severity)}
        label={SEVERITY_LABELS[a.severity] ?? a.severity}
      />
    ),
  },
  { id: 'category', header: 'Categoria', cell: (a) => categoryLabel(a.category) },
  {
    id: 'message',
    header: 'Alerta',
    cellClassName: 'max-w-md',
    cell: (a) => <span className="line-clamp-2 break-words">{a.message || a.alertType}</span>,
  },
  {
    id: 'occurrences',
    header: 'Ocorrências',
    align: 'right',
    cellClassName: 'tabular-nums',
    cell: (a) => a.occurrences,
  },
  {
    id: 'last',
    header: 'Último disparo',
    cellClassName: 'tabular-nums whitespace-nowrap',
    cell: (a) => (a.lastTriggeredAt ? formatDateTimeShortPtBR(a.lastTriggeredAt) : '—'),
  },
  {
    id: 'status',
    header: 'Situação',
    cell: (a) =>
      a.status === 'resolved' ? (
        <DetailsStatusBadge tone="neutral" label="Resolvido" />
      ) : (
        <DetailsStatusBadge tone="info" label="Pendente" />
      ),
  },
];

/**
 * Central de alertas gerados pela API (água, mortalidade, biometria, ração, estoque).
 * A API não filtra nem ordena a listagem: o filtro vale só para a página carregada.
 */
export function AlertsListView() {
  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState<Filter>('pending');
  const { data, isLoading, error } = useAlerts(page);
  const { count } = useUnreadAlertsCount();
  const resolve = useResolveAlert();
  const resolveAll = useResolveAllAlerts();
  const { guardAll } = useActionGuard();
  const { showWarning } = useAlertModal();

  const alerts = (data?.alerts ?? []).filter((a) => filter === 'all' || a.status === filter);

  const rowActions = (a: Alert) =>
    a.status === 'resolved'
      ? []
      : guardAll([
          [
            {
              label: 'Marcar como resolvido',
              icon: <CheckCheck className="h-4 w-4" aria-hidden="true" />,
              disabled: resolve.isPending,
              onClick: () => resolve.mutate(a.id),
            },
            { permission: 'update-alert', write: true },
          ],
        ]);

  const content = () => {
    if (isLoading) return <ListLoadingState label="Carregando alertas…" />;
    if (error)
      return (
        <ListErrorState
          title="Não foi possível carregar os alertas"
          message="Verifique a conexão e tente de novo."
        />
      );
    return (
      <DataTable
        data={alerts}
        columns={COLUMNS}
        getRowId={(a) => a.id}
        rowActions={rowActions}
        showPagination={false}
        emptyState={
          <ListEmptyState
            title={
              filter === 'pending'
                ? 'Nenhum alerta pendente nesta página.'
                : 'Nenhum alerta nesta página.'
            }
            subtitle="Os alertas são abertos automaticamente quando uma leitura ou registro sai do esperado."
          />
        }
      />
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <PageHeader
          breadcrumb="Produção / Alertas"
          title="Alertas"
          subtitle={
            count > 0
              ? `${count} ${count === 1 ? 'alerta pendente' : 'alertas pendentes'} na empresa.`
              : 'Nenhum alerta pendente.'
          }
          icon={<BellRing className="h-6 w-6 text-primary" aria-hidden="true" />}
        />
        {count > 0 ? (
          <Gate permission="update-alert" write>
            <Button
              type="button"
              variant="outline"
              disabled={resolveAll.isPending}
              onClick={() =>
                showWarning(
                  'Resolver todos os alertas?',
                  `Os ${count} alertas pendentes serão marcados como resolvidos. Se a condição continuar, a API abre o alerta de novo.`,
                  'Resolver todos',
                  () => resolveAll.mutate(),
                )
              }
            >
              <CheckCheck className="h-4 w-4" aria-hidden="true" />
              {resolveAll.isPending ? 'Resolvendo…' : 'Resolver todos'}
            </Button>
          </Gate>
        ) : null}
      </div>

      <Card>
        <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-3">
          <CardTitle className="text-base">Lista de alertas</CardTitle>
          <StatusFilterTabs<Filter>
            filter={filter}
            onChange={setFilter}
            options={[
              { value: 'pending', label: 'Pendentes' },
              { value: 'resolved', label: 'Resolvidos' },
              { value: 'all', label: 'Todos' },
            ]}
          />
        </CardHeader>
        <CardContent className="p-0">
          {content()}
          {data && data.total > data.perPage ? (
            <Pagination
              page={page}
              limit={data.perPage}
              total={data.total}
              itemLabelPlural="alertas"
              onPageChange={setPage}
            />
          ) : null}
        </CardContent>
      </Card>
    </div>
  );
}
