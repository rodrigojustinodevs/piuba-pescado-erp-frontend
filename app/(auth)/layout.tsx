import type { ReactNode } from 'react';
import { AuthTemplate } from '@/features/auth/components/AuthTemplate';

/** Fica montado entre login, recuperação e redefinição: só o formulário troca. */
export default function AuthLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <AuthTemplate>{children}</AuthTemplate>;
}
