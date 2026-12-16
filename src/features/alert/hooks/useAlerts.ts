'use client';

import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { usePermission } from '@/shared/access/useRole';
import { useAuthContext } from '@/shared/contexts/AuthContext';
import { useToast } from '@/shared/contexts/ToastContext';
import { isHandledGlobally } from '@/shared/lib/http/apiError';
import { alertService } from '../services/alertService';

export const alertKeys = {
  all: ['alerts'] as const,
  list: (page: number) => ['alerts', 'list', page] as const,
  unread: (companyId: string | null | undefined) =>
    ['alerts', 'unread', companyId ?? 'none'] as const,
};

export function useAlerts(page: number) {
  return useQuery({
    queryKey: alertKeys.list(page),
    queryFn: () => alertService.list(page),
    placeholderData: keepPreviousData,
    staleTime: 1000 * 30,
  });
}

/** Contador do header. Só para quem tem `view-alert`; revalida a cada minuto. */
export function useUnreadAlertsCount() {
  const { user, isAuthenticated } = useAuthContext();
  const canView = usePermission('view-alert');
  const query = useQuery({
    queryKey: alertKeys.unread(user?.companyId),
    queryFn: alertService.unreadCount,
    enabled: isAuthenticated && Boolean(user?.companyId) && canView,
    refetchInterval: 60_000,
    staleTime: 30_000,
  });
  return { ...query, canView, count: query.data?.count ?? 0 };
}

function useAfterResolve(message: string) {
  const queryClient = useQueryClient();
  const { showSuccess } = useToast();
  return () => {
    queryClient.invalidateQueries({ queryKey: alertKeys.all });
    showSuccess(message);
  };
}

export function useResolveAlert() {
  const onSuccess = useAfterResolve('Alerta resolvido.');
  const { showError } = useToast();
  return useMutation({
    mutationFn: (id: string) => alertService.resolve(id),
    onSuccess,
    onError: (error: Error) => {
      if (isHandledGlobally(error)) return;
      showError(error.message || 'Não foi possível resolver o alerta. Tente de novo.');
    },
  });
}

export function useResolveAllAlerts() {
  const onSuccess = useAfterResolve('Alertas pendentes resolvidos.');
  const { showError } = useToast();
  return useMutation({
    mutationFn: alertService.resolveAll,
    onSuccess,
    onError: (error: Error) => {
      if (isHandledGlobally(error)) return;
      showError(error.message || 'Não foi possível resolver os alertas. Tente de novo.');
    },
  });
}
