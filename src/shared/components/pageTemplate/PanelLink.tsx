import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

/** Link "ver tudo" do cabeçalho de um `Panel`. */
export function PanelLink({ href, children }: Readonly<{ href: string; children: string }>) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-1 rounded-sm text-sm font-medium text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      {children}
      <ArrowRight className="size-3.5" aria-hidden="true" />
    </Link>
  );
}
