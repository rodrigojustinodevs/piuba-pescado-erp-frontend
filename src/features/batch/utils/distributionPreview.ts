/**
 * Preview do custo por tanque na distribuição de alevinos. A API divide o custo
 * total proporcionalmente à quantidade de cada tanque; aqui é só uma estimativa
 * para o usuário conferir antes de enviar (o valor gravado é o da API).
 */
export type DistributionRow = { tankId?: string; quantity?: number };

export function distributionCostPreview(
  totalCost: number,
  rows: DistributionRow[],
): (number | null)[] {
  const quantities = rows.map((r) =>
    Number.isFinite(r.quantity) && (r.quantity ?? 0) > 0 ? Number(r.quantity) : 0,
  );
  const sum = quantities.reduce((a, b) => a + b, 0);
  if (!Number.isFinite(totalCost) || totalCost <= 0 || sum <= 0) return rows.map(() => null);
  return quantities.map((q) => (q > 0 ? (totalCost * q) / sum : null));
}

/** Tanques já escolhidos em outras linhas (cada tanque recebe um lote só). */
export function tanksTakenByOtherRows(rows: DistributionRow[], index: number): Set<string> {
  return new Set(rows.flatMap((r, i) => (i !== index && r.tankId ? [r.tankId] : [])));
}
