import type { ReactNode } from 'react';

type PageTemplateProps = Readonly<{
  title: string;
  description?: ReactNode;
  /** Botões da página, à direita do título (abaixo dele no celular). */
  actions?: ReactNode;
  children: ReactNode;
}>;

/** Estrutura padrão das telas internas: título, ações e blocos com espaçamento único. */
export function PageTemplate({ title, description, actions, children }: PageTemplateProps) {
  return (
    <div className="mx-auto w-full max-w-[1600px] space-y-4 lg:space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
        <div className="min-w-0">
          <h1 className="text-balance text-2xl font-semibold tracking-tight text-foreground">
            {title}
          </h1>
          {description ? (
            <p className="mt-1 text-pretty text-sm text-muted-foreground">{description}</p>
          ) : null}
        </div>
        {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
      </header>
      {children}
    </div>
  );
}
