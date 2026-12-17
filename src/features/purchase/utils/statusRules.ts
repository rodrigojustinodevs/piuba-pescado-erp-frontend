/** Espelha `PurchaseStatus::canTransitionTo` da API: só oferece o que ela aceita. */
export function canReceivePurchase(status: string | null | undefined): boolean {
  const value = status?.toLowerCase();
  return value === 'approved' || value === 'partially_received';
}

/** Compra recebida ainda é editável (menos itens e status); cancelada, não. */
export function canEditPurchase(status: string | null | undefined): boolean {
  return status?.toLowerCase() !== 'cancelled';
}

/** A API recusa excluir compra recebida ou cancelada. */
export function canDeletePurchase(status: string | null | undefined): boolean {
  const value = status?.toLowerCase();
  return value !== 'received' && value !== 'cancelled';
}
