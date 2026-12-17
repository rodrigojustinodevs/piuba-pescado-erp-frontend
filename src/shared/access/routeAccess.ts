import { menuConfig, type MenuItemWithAuth } from '@/shared/components/Sidebar/menuConfig';
import { isAtLeast } from './roles';

/** Telas que tratam o próprio acesso (abas por papel, billing). */
const SELF_GATED = ['/dashboard/configuracoes', '/dashboard/assinatura'];

function flatten(items: MenuItemWithAuth[]): MenuItemWithAuth[] {
  return items.flatMap((item) => [item, ...flatten(item.children ?? [])]);
}

const ROUTES = flatten(menuConfig)
  .filter((item) => item.href)
  // o prefixo mais específico vence
  .sort((a, b) => b.href!.length - a.href!.length);

export function canOpenRoute(pathname: string, role: string | null | undefined): boolean {
  const matches = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  if (SELF_GATED.some(matches)) return true;
  if (!isAtLeast(role, 'operator')) return false;

  const allowed = ROUTES.find((item) => matches(item.href!))?.allowedRoles;
  return !allowed?.length || allowed.includes(role!.replaceAll('-', '_') as (typeof allowed)[0]);
}
