'use client';

import { Gate } from '@/shared/access/Gate';
import { useActionGuard } from '@/shared/access/useActionGuard';
import { useState, useCallback } from 'react';
import type { Client, ClientDialogMode, ClientCatalogStats } from '../types';
import { ClientTable } from './ClientTable';
import { ClientDialog } from './ClientDialog';
import { ClientCatalogStatsCards } from './ClientCatalogStats';
import { Button } from '@/shared/components/ui/Button';
import { FilterSelect, SearchField } from '@/shared/components/list';
import { Pagination } from '@/shared/components/list/Pagination';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/Card';
import {
  ListEmptyState,
  ListErrorState,
  ListLoadingState,
} from '@/shared/components/states/ListStates';
import { createStandardRowActions } from '@/shared/utils/rowActions';
import { Plus } from 'lucide-react';
import { paginateRows } from '@/shared/lib/pagination/paginateRows';

export type ClientsListViewProps = {
  page: number;
  setPage: (next: number) => void;
  search: string;
  setSearch: (next: string) => void;
  sortBy: string;
  setSortBy: (next: string) => void;
  statusFilter: string;
  setStatusFilter: (next: string) => void;
  segmentFilter: string;
  setSegmentFilter: (next: string) => void;
  isLoading: boolean;
  error: unknown;
  clients: Client[];
  stats: ClientCatalogStats;
  handleDelete: (id: string, label: string) => void;
  isDeleting: boolean;
};

export function ClientsListView({
  page,
  setPage,
  search,
  setSearch,
  statusFilter,
  setStatusFilter,
  segmentFilter,
  setSegmentFilter,
  isLoading,
  error,
  clients,
  stats,
  handleDelete,
}: Readonly<ClientsListViewProps>) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogMode, setDialogMode] = useState<ClientDialogMode>('create');
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [perPage] = useState(10);

  const openDialog = useCallback((mode: ClientDialogMode, client: Client | null = null) => {
    setDialogMode(mode);
    setSelectedClient(client);
    setDialogOpen(true);
  }, []);

  const { guardWrites } = useActionGuard();
  const getRowActions = useCallback(
    (row: Client) =>
      guardWrites(
        createStandardRowActions(
          () => openDialog('view', row),
          () => openDialog('edit', row),
          () => handleDelete(row.id, row.name),
        ),
      ),
    [guardWrites, handleDelete, openDialog],
  );

  const paged = paginateRows(clients, page, perPage);

  const renderContent = () => {
    if (isLoading) return <ListLoadingState />;
    if (error)
      return (
        <ListErrorState
          title="Erro ao carregar clientes"
          message="Não foi possível carregar os clientes. Tente novamente."
        />
      );
    if (clients.length === 0) return <ListEmptyState title="Nenhum cliente encontrado." />;
    return <ClientTable clients={paged.rows} getRowActions={getRowActions} />;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Clientes</h1>
          <p className="mt-1 text-sm text-slate-500">
            Cadastro comercial, segmentação e histórico de vendas.
          </p>
        </div>
        <Gate write>
          <Button className="gap-2 shrink-0" onClick={() => openDialog('create')}>
            <Plus className="h-4 w-4" />
            Novo Cliente
          </Button>
        </Gate>
      </div>

      {/* Stats */}
      <ClientCatalogStatsCards stats={stats} />

      {/* Table card */}
      <Card>
        <CardHeader className="flex-row justify-between px-5 py-4">
          <CardTitle className="text-base">Lista de Clientes</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col gap-3 md:flex-row md:items-center">
            <div className="relative flex-1">
              <SearchField
                search={search}
                setSearch={setSearch}
                setCurrentPage={setPage}
                placeholder="Buscar por nome, documento, contato..."
              />
            </div>

            <FilterSelect
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setPage(1);
              }}
            >
              <option value="">Todos os status</option>
              <option value="active">Ativo</option>
              <option value="prospect">Prospect</option>
              <option value="inactive">Inativo</option>
            </FilterSelect>

            <FilterSelect
              value={segmentFilter}
              onChange={(e) => {
                setSegmentFilter(e.target.value);
                setPage(1);
              }}
            >
              <option value="">Todos os segmentos</option>
              <option value="retail">Varejo</option>
              <option value="wholesale">Atacado</option>
            </FilterSelect>
          </div>

          <section className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
            {renderContent()}
          </section>

          {!isLoading && !error && clients.length > 0 && (
            <Pagination
              page={paged.page}
              limit={perPage}
              total={paged.total}
              itemLabelPlural="clientes"
              onPageChange={setPage}
            />
          )}
        </CardContent>
      </Card>

      <ClientDialog
        open={dialogOpen}
        onOpenChange={(open) => {
          if (!open) setSelectedClient(null);
          setDialogOpen(open);
        }}
        mode={dialogMode}
        client={selectedClient}
        onSuccess={() => setDialogOpen(false)}
        onEdit={() => setDialogMode('edit')}
      />
    </div>
  );
}
