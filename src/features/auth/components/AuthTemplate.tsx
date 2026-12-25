import type { ReactNode } from 'react';
import Image from 'next/image';

function AuthBrand() {
  return (
    <div className="flex items-center gap-3">
      <Image src="/icone-piuba-pescados.svg" alt="" width={44} height={44} className="size-11" />
      <div className="leading-tight">
        <p translate="no" className="font-semibold text-foreground">
          Piúba&nbsp;Pescado
        </p>
        <p className="text-sm text-muted-foreground">Aquicultura Inteligente</p>
      </div>
    </div>
  );
}

/** Ilustração da fazenda: faixa no topo em telas pequenas, painel lateral a partir de `lg`. */
function AuthScene() {
  return (
    <div className="relative h-44 shrink-0 overflow-hidden bg-sidebar sm:h-56 lg:h-auto lg:flex-[1.25]">
      <Image
        src="/aquaculture-sidebar-farm.png"
        alt=""
        fill
        preload
        sizes="(min-width: 1024px) 85vw, 100vw"
        className="object-cover object-[70%_35%] lg:object-[72%_50%]"
      />
      <div className="absolute inset-x-0 bottom-0 hidden bg-linear-to-t from-sidebar via-sidebar/85 to-transparent px-12 pb-12 pt-40 lg:block xl:px-16 xl:pb-16">
        <p className="max-w-xl text-balance text-3xl font-semibold leading-tight tracking-tight text-white xl:text-4xl">
          Gestão completa da sua fazenda aquícola em um só lugar.
        </p>
        <p className="mt-4 max-w-md text-pretty leading-relaxed text-white/80">
          Monitore viveiros, controle a produção, gerencie vendas e acompanhe indicadores em tempo
          real.
        </p>
      </div>
    </div>
  );
}

/** Template das telas públicas de autenticação (login, recuperar e redefinir senha). */
export function AuthTemplate({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <div className="flex min-h-svh flex-col bg-card lg:flex-row">
      <AuthScene />
      <main className="relative z-10 -mt-6 flex flex-1 flex-col rounded-t-3xl bg-card px-6 pb-[max(2rem,env(safe-area-inset-bottom))] pt-8 sm:px-10 lg:mt-0 lg:rounded-none lg:px-12 lg:py-10">
        <div className="mx-auto flex w-full max-w-md flex-1 flex-col">
          <AuthBrand />
          <div className="mt-8 lg:my-auto lg:py-10">{children}</div>
        </div>
      </main>
    </div>
  );
}
