'use client';

import { useSearchParams } from 'next/navigation';
import { Alert, AlertDescription } from '@/shared/components/ui/Alert';
import { ErrorMessages } from '@/shared/constants/errorMessages';

/** Chegou ao login porque a sessão acabou (senha trocada, refresh recusado ou janela vencida). */
export function SessionEndedNotice() {
  const reason = useSearchParams().get('reason');
  if (reason !== 'session_ended') return null;
  return (
    <Alert className="mb-6">
      <AlertDescription>{ErrorMessages.SESSION_ENDED}</AlertDescription>
    </Alert>
  );
}
