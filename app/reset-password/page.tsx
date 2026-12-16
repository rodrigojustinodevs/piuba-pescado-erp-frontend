'use client';

import { Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Lock } from 'lucide-react';
import { z } from 'zod';
import { resetPasswordSchema, useResetPassword, type ResetPasswordFormData } from '@/features/auth';
import { AuthCard } from '@/features/auth/components/AuthCard';
import { PasswordChecklist } from '@/features/auth/components/PasswordChecklist';
import { DEFAULT_PASSWORD_POLICY } from '@/features/auth/utils/passwordPolicy';
import { PasswordInput } from '@/shared/components/form';
import { Button, buttonVariants } from '@/shared/components/ui/Button';
import { cn } from '@/shared/lib/utils';

const formSchema = z
  .object({
    password: z
      .string()
      .min(
        DEFAULT_PASSWORD_POLICY.minLength,
        `A senha deve ter pelo menos ${DEFAULT_PASSWORD_POLICY.minLength} caracteres.`,
      ),
    password_confirmation: z.string().min(1, 'Confirme a senha'),
  })
  .refine((d) => d.password === d.password_confirmation, {
    message: 'As senhas não conferem',
    path: ['password_confirmation'],
  });

function ResetPasswordForm() {
  const params = useSearchParams();
  const token = params.get('token') ?? '';
  const email = params.get('email') ?? '';
  const linkValid = resetPasswordSchema.safeParse({
    token,
    email,
    password: 'x'.repeat(8),
    password_confirmation: 'x'.repeat(8),
  }).success;

  const { mutate, isPending, isSuccess, isError, error } = useResetPassword();
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<ResetPasswordFormData>({ resolver: zodResolver(formSchema) });
  const password = useWatch({ control, name: 'password' }) ?? '';
  // "Token inválido ou expirado." da API: o link não serve mais; a saída é pedir outro.
  const tokenExpired = isError && /token/i.test(error.message);

  if (!linkValid) {
    return (
      <>
        <p
          role="alert"
          className="rounded-md border border-red-100 bg-red-50 p-3 text-sm text-red-600"
        >
          Link de redefinição inválido ou incompleto. Solicite um novo.
        </p>
        <p className="mt-6 text-center text-sm">
          <Link
            href="/forgot-password"
            className="font-medium text-primary hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Solicitar novo link
          </Link>
        </p>
      </>
    );
  }

  if (isSuccess) {
    return (
      <>
        <output className="block rounded-md border border-green-100 bg-green-50 p-3 text-sm text-green-700">
          Senha redefinida com sucesso.
        </output>
        <Link href="/login" className={cn(buttonVariants(), 'mt-6 w-full')}>
          Ir para o login
        </Link>
      </>
    );
  }

  return (
    <form
      onSubmit={handleSubmit((d) => mutate({ token, email, ...d }))}
      className="space-y-5"
      noValidate
    >
      <div>
        <label htmlFor="password" className="mb-1 block text-sm font-medium text-gray-700">
          Nova senha
        </label>
        <div className="relative">
          <Lock
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
            aria-hidden="true"
          />
          <PasswordInput
            id="password"
            autoComplete="new-password"
            inputClassName="pl-10"
            {...register('password')}
            error={errors.password?.message}
            aria-describedby="password-rules"
          />
        </div>
        <PasswordChecklist
          id="password-rules"
          password={password}
          policy={DEFAULT_PASSWORD_POLICY}
        />
      </div>
      <div>
        <label
          htmlFor="password_confirmation"
          className="mb-1 block text-sm font-medium text-gray-700"
        >
          Confirmar nova senha
        </label>
        <div className="relative">
          <Lock
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
            aria-hidden="true"
          />
          <PasswordInput
            id="password_confirmation"
            autoComplete="new-password"
            inputClassName="pl-10"
            {...register('password_confirmation')}
            error={errors.password_confirmation?.message}
          />
        </div>
      </div>
      {isError && (
        <div
          role="alert"
          className="rounded-md border border-red-100 bg-red-50 p-3 text-sm text-red-600"
        >
          {error.message}
          {tokenExpired ? (
            <>
              {' '}
              <Link
                href="/forgot-password"
                className="font-medium underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
              >
                Solicitar novo link
              </Link>
            </>
          ) : null}
        </div>
      )}
      <Button type="submit" disabled={isPending} className="w-full">
        {isPending ? 'Salvando…' : 'Redefinir senha'}
      </Button>
    </form>
  );
}

export default function ResetPasswordPage() {
  return (
    <AuthCard
      title="Definir nova senha"
      description="Escolha uma nova senha para acessar sua conta."
    >
      <Suspense fallback={null}>
        <ResetPasswordForm />
      </Suspense>
    </AuthCard>
  );
}
