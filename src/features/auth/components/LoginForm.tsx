'use client';

import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Lock, Mail } from 'lucide-react';
import { EmailInput, PasswordInput } from '@/shared/components/form';
import { Button } from '@/shared/components/ui/Button';
import { ErrorMessages } from '@/shared/constants/errorMessages';
import { useRetryCooldown } from '@/shared/hooks/useRetryCooldown';
import { useAuth } from '../hooks/useAuth';
import { loginSchema, type LoginFormData } from '../schemas';
import { AuthField } from './AuthField';

function submitLabel(isLoading: boolean, lockedFor: number): string {
  if (isLoading) return 'Autenticando…';
  if (lockedFor > 0) return `Tente de novo em ${lockedFor}\u00a0s`;
  return 'Entrar';
}

export function LoginForm() {
  const { login, loginError, isLoginError, resetLoginError, isLoading } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({ resolver: zodResolver(loginSchema) });

  // Bloqueio por tentativas (5 falhas em 60 s): o botão espera o tempo da API.
  const lockedFor = useRetryCooldown(isLoginError ? loginError : null);

  const onSubmit = (data: LoginFormData) => {
    if (lockedFor > 0) return;
    resetLoginError();
    login(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <AuthField htmlFor="email" label="E-mail" icon={Mail}>
        <EmailInput
          id="email"
          size="lg"
          placeholder="seu@email.com"
          autoComplete="username"
          spellCheck={false}
          inputClassName="pl-11"
          {...register('email')}
          error={errors.email?.message}
        />
      </AuthField>

      <AuthField
        htmlFor="password"
        label="Senha"
        icon={Lock}
        action={
          <Link
            href="/forgot-password"
            className="text-sm font-medium text-primary hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Esqueceu a senha?
          </Link>
        }
      >
        <PasswordInput
          id="password"
          size="lg"
          placeholder="••••••••"
          autoComplete="current-password"
          inputClassName="pl-11"
          {...register('password')}
          error={errors.password?.message}
        />
      </AuthField>

      {isLoginError ? (
        <div
          role="alert"
          className="rounded-md border border-red-100 bg-red-50 p-3 text-sm text-red-600"
        >
          {loginError?.message || ErrorMessages.LOGIN_CREDENTIALS}
        </div>
      ) : null}

      <Button
        type="submit"
        disabled={isLoading || lockedFor > 0}
        className="h-12 w-full text-base focus-visible:ring-2 focus-visible:ring-offset-2"
      >
        {submitLabel(isLoading, lockedFor)}
      </Button>

      <p className="text-center text-sm text-muted-foreground">
        Não tem uma conta? Fale com seu administrador.
      </p>
    </form>
  );
}
