'use client';

import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { DropdownMenuItem } from '@/shared/components/DropdownMenu/dropdown-menu';
import { useToast } from '@/shared/contexts/ToastContext';
import { useGate, type GateRules } from './Gate';

type GatedMenuItemProps = GateRules &
  Omit<ComponentPropsWithoutRef<typeof DropdownMenuItem>, 'children'> & {
    children: ReactNode;
  };

/**
 * Item de menu de ação com as duas regras de acesso:
 *  - papel/permissão insuficiente → o item não aparece;
 *  - bloqueio de plano → o item continua focável (`aria-disabled`) e, ao ser escolhido,
 *    mostra o motivo em vez de executar. Item `disabled` do Radix não recebe foco, e o
 *    usuário de teclado nunca leria o motivo.
 */
export function GatedMenuItem({
  role,
  permission,
  write,
  feature,
  onSelect,
  onClick,
  className,
  children,
  ...props
}: Readonly<GatedMenuItemProps>) {
  const { visible, reason } = useGate({ role, permission, write, feature });
  const { showWarning } = useToast();
  if (!visible) return null;

  if (reason) {
    return (
      <DropdownMenuItem
        {...props}
        aria-disabled="true"
        title={reason}
        className={`${className ?? ''} opacity-60`}
        onSelect={() => showWarning(reason)}
      >
        {children}
      </DropdownMenuItem>
    );
  }

  return (
    <DropdownMenuItem {...props} className={className} onSelect={onSelect} onClick={onClick}>
      {children}
    </DropdownMenuItem>
  );
}
