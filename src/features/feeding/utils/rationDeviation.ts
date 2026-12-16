/**
 * A API abre o alerta `ration_deviation` quando a quantidade fornecida se afasta
 * mais de 20% da ração recomendada pela última biometria. Aqui só antecipamos o
 * aviso; o alerta continua sendo da API.
 */
export const RATION_DEVIATION_LIMIT = 0.2;

export function rationDeviation(provided: number, recommended: number | null | undefined) {
  if (!recommended || recommended <= 0 || !Number.isFinite(provided) || provided <= 0) return null;
  const ratio = (provided - recommended) / recommended;
  return { ratio, exceeds: Math.abs(ratio) > RATION_DEVIATION_LIMIT };
}
