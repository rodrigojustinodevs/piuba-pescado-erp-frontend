'use client';

import { useMemo } from 'react';
import { useParams } from 'next/navigation';
import { useTank, useUpdateTank } from '@/features/tank';
import type { CreateTankFormData } from '@/features/tank';

import { useAuthContext } from '@/shared/contexts/AuthContext';
import { DashboardLayout } from '@/shared/components/Layout';
import { LoadingState, NotFoundState } from '@/shared/components/states/PageStates';
import { TankDocumentIcon } from '@/shared/components/icons/AppIcons';
import { TankPageShell, TankUpsertForm } from '@/features/tank/components';

export default function EditTankPage() {
  const params = useParams();
  const id = params.id as string;
  const { data: tank, isLoading } = useTank(id);
  const updateTank = useUpdateTank();
  const { user } = useAuthContext();

  const onSubmit = (data: CreateTankFormData) => {
    return updateTank.mutateAsync({ ...data, id });
  };

  const initialValues = useMemo<CreateTankFormData | undefined>(() => {
    if (!tank) return undefined;
    return {
      companyId: tank.company?.id || user?.companyId || '',
      tankTypeId: tank.tankType.id,
      name: tank.name,
      capacityLiters: tank.capacityLiters,
      location: tank.location || '',
      status: tank.status === 'maintenance' ? 'active' : tank.status,
    };
  }, [tank, user?.companyId]);

  if (isLoading) {
    return (
      <DashboardLayout>
        <LoadingState />
      </DashboardLayout>
    );
  }

  if (!tank) {
    return (
      <DashboardLayout>
        <NotFoundState message="Tanque não encontrado." />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <TankPageShell
        breadcrumb="Dashboard / Tanques / Editar"
        title="Tanque"
        subtitle="Atualize as informações do tanque para monitoramento aquícola"
        icon={<TankDocumentIcon className="h-6 w-6 text-[#0EA5A4]" />}
      >
        <TankUpsertForm
          initialValues={initialValues}
          onSubmit={onSubmit}
          isSubmitting={updateTank.isPending}
          submitLabel="Atualizar Tanque"
          submittingLabel="Atualizando..."
        />
      </TankPageShell>
    </DashboardLayout>
  );
}
