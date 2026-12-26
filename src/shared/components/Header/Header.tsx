import { Search, Bell } from 'lucide-react';
import { InputHeader } from '@/shared/components/ui/InputHeader';
import { Button } from '@/shared/components/ui/Button';
import { Avatar, AvatarFallback } from '@/shared/components/ui/Avatar';
import { SidebarTrigger } from '@/shared/components/Sidebar/Sidebar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/shared/components/DropdownMenu/dropdown-menu';
import { Badge } from '@/shared/components/ui/Badge';
import { useAuthContext } from '@/shared/contexts/AuthContext';
import { canSeeSettings } from '@/features/companySettings/utils/permissions';
import Link from 'next/link';
import { useUnreadAlertsCount } from '@/features/alert/hooks/useAlerts';

/** Contador de alertas pendentes (`alerts/unread-count`); some para quem não vê alertas. */
function AlertsBell() {
  const { canView, count } = useUnreadAlertsCount();
  if (!canView) return null;
  const label = count > 0 ? `Alertas: ${count} pendentes` : 'Alertas: nenhum pendente';
  return (
    <Button variant="ghost" size="icon" className="relative" asChild>
      <Link href="/company/alerts" aria-label={label}>
        <Bell className="h-4 w-4" aria-hidden="true" />
        {count > 0 ? (
          <Badge
            aria-hidden="true"
            className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full px-1 py-0 text-[10px] tabular-nums"
          >
            {count > 99 ? '99+' : count}
          </Badge>
        ) : null}
      </Link>
    </Button>
  );
}

export interface HeaderProps {
  onMenuClick?: () => void;
}

export function AppHeader({ onMenuClick }: HeaderProps = {}) {
  const { user, logout } = useAuthContext();
  const name = user?.name || 'Usuário';

  return (
    <header className="flex h-14 items-center gap-4 border-b border-border bg-card px-4">
      <SidebarTrigger className="-ml-1" onClick={onMenuClick} />

      <div className="relative ml-auto flex-1 max-w-sm">
        <Search
          className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground"
          aria-hidden="true"
        />
        <InputHeader type="search" aria-label="Buscar" placeholder="Buscar…" className="pl-8 h-9" />
      </div>

      <div className="flex items-center gap-2">
        <AlertsBell />

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="flex items-center gap-2 px-2">
              <Avatar className="h-7 w-7">
                <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                  {name.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <span className="hidden text-sm font-medium sm:inline-block">{name}</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuLabel>Minha Conta</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Perfil</DropdownMenuItem>
            {canSeeSettings(user?.role) ? (
              <DropdownMenuItem asChild>
                <Link href="/dashboard/configuracoes">Configurações</Link>
              </DropdownMenuItem>
            ) : null}
            <DropdownMenuSeparator />
            <DropdownMenuItem onSelect={() => void logout()}>Sair</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
