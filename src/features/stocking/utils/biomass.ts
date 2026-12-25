/** Biomassa em kg. A API guarda o peso médio do povoamento em gramas. */
export function stockingBiomassKg(stocking: { quantity: number; averageWeight: number }): number {
  return (stocking.quantity * stocking.averageWeight) / 1000;
}
