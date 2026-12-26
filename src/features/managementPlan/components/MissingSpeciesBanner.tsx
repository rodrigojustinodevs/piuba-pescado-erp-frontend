import { AlertTriangle } from 'lucide-react';

export function MissingSpeciesBanner() {
  return (
    <div className="flex items-start gap-3 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
      <AlertTriangle className="h-5 w-5 shrink-0 text-amber-500" aria-hidden="true" />
      <p>Este lote não tem espécie informada. Edite o lote para gerar o plano.</p>
    </div>
  );
}
