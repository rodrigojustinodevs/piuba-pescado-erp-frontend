import type { Metadata } from 'next';
import { Suspense } from 'react';
import { AuthHeader } from '@/features/auth/components/AuthHeader';
import { LoginForm } from '@/features/auth/components/LoginForm';
import { SessionEndedNotice } from '@/features/auth/components/SessionEndedNotice';

export const metadata: Metadata = { title: 'Entrar' };

export default function LoginPage() {
  return (
    <>
      <AuthHeader
        title="Acesse sua conta"
        description="Entre com suas credenciais para continuar."
      />
      <Suspense fallback={null}>
        <SessionEndedNotice />
      </Suspense>
      <LoginForm />
    </>
  );
}
