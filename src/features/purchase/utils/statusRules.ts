/** Espelha `PurchaseStatus::canTransitionTo` da API: só oferece o que ela aceita. */
export function canReceivePurchase(status: string | null | undefined): boolean {
  const value = status?.toLowerCase();
  return value === 'approved' || value === 'partially_received';
}

/** Compra recebida ou cancelada não pode ser editada nem excluída. */
export function canModifyPurchase(status: string | null | undefined): boolean {
  const value = status?.toLowerCase();
  return value !== 'received' && value !== 'cancelled';
}
