'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { DashboardLayout } from '@/shared/components/Layout';
import { LoadingState } from '@/shared/components/states/PageStates';
import { useAuthContext } from '@/shared/contexts/AuthContext';
import { canOpenRoute } from './routeAccess';

/** Barra a tela antes de montá-la: sem papel, nenhuma consulta é disparada. */
export function RouteAccessGate({ children }: Readonly<{ children: ReactNode }>) {
  const pathname = usePathname();
  const { user } = useAuthContext();

  // Sem usuário ainda (SSR e primeira pintura): mesmo conteúdo no servidor e no cliente.
  if (!user) return <LoadingState />;
  if (canOpenRoute(pathname, user.role)) return <>{children}</>;

  return (
    <DashboardLayout>
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
        <h1 className="text-lg font-semibold text-slate-900">Sem acesso a esta tela</h1>
        <p className="mt-2 text-sm text-slate-600">
          Seu perfil não tem permissão para ver esta página. Fale com um administrador da empresa.
        </p>
        <Link
          href="/dashboard/configuracoes"
          className="mt-4 inline-block text-sm font-medium text-teal-700 underline"
        >
          Ir para as configurações
        </Link>
      </div>
    </DashboardLayout>
  );
}
