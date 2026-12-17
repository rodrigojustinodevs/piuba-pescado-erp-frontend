import { RouteAccessGate } from '@/shared/access/RouteAccessGate';

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RouteAccessGate>{children}</RouteAccessGate>;
}
