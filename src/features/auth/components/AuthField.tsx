import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';

type AuthFieldProps = Readonly<{
  /** `id` do input passado em `children`. */
  htmlFor: string;
  label: string;
  icon: LucideIcon;
  /** Ação ao lado do rótulo (ex.: link "Esqueceu a senha?"). */
  action?: ReactNode;
  children: ReactNode;
}>;

/** Rótulo + ícone das telas de autenticação. O input usa `size="lg"` e `inputClassName="pl-11"`. */
export function AuthField({ htmlFor, label, icon: Icon, action, children }: AuthFieldProps) {
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between gap-4">
        <label htmlFor={htmlFor} className="text-sm font-medium text-foreground">
          {label}
        </label>
        {action}
      </div>
      <div className="relative">
        {/* Altura do input `lg`: a mensagem de erro não desloca o ícone. `z-10`: o PasswordInput é `relative`. */}
        <span
          className="pointer-events-none absolute left-4 top-0 z-10 flex h-12.5 items-center text-muted-foreground"
          aria-hidden="true"
        >
          <Icon className="size-4.5" />
        </span>
        {children}
      </div>
    </div>
  );
}
