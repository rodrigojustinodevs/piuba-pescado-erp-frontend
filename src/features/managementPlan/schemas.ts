import { z } from 'zod';

export const CULTURE_SYSTEMS = ['earthen_pond', 'cage', 'ras', 'biofloc'] as const;

export const MAX_TARGET_WEIGHT_G = 50_000;
export const MAX_NOTES_LENGTH = 2_000;
export const MAX_REJECTION_REASON_LENGTH = 1_000;

/** Dia local em AAAA-MM-DD, deslocado em dias ou anos. */
function localIsoDate({ days = 0, years = 0 }: { days?: number; years?: number }): string {
  const now = new Date();
  const date = new Date(now.getFullYear() + years, now.getMonth(), now.getDate() + days);
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

/** Primeira e última data aceitas: depois de hoje e antes de 2 anos. */
export function harvestDateBounds(): { min: string; max: string } {
  return { min: localIsoDate({ days: 1 }), max: localIsoDate({ years: 2, days: -1 }) };
}

/** Campo vazio não vai para a API (ela recusa string vazia). */
const emptyToUndefined = (value: unknown) =>
  value === null || (typeof value === 'string' && value.trim() === '') ? undefined : value;

export const generateManagementPlanSchema = z.object({
  targetWeightG: z.preprocess(
    emptyToUndefined,
    z.coerce
      .number('Informe um número')
      .gt(0, 'O peso deve ser maior que zero')
      .max(MAX_TARGET_WEIGHT_G, 'O peso máximo é 50.000 g')
      .optional(),
  ),
  targetHarvestDate: z.preprocess(
    emptyToUndefined,
    z.iso
      .date('Informe uma data válida')
      .refine((date) => date >= harvestDateBounds().min, 'A data deve ser depois de hoje')
      .refine((date) => date <= harvestDateBounds().max, 'A data deve ser antes de 2 anos')
      .optional(),
  ),
  cultureSystem: z.preprocess(
    emptyToUndefined,
    z.enum(CULTURE_SYSTEMS, 'Selecione um sistema da lista').optional(),
  ),
  notes: z.preprocess(
    emptyToUndefined,
    z.string().trim().max(MAX_NOTES_LENGTH, 'Use até 2.000 caracteres').optional(),
  ),
});

/** Valores crus dos campos do formulário (inputs HTML são sempre texto). */
export type GenerateManagementPlanFormValues = Record<
  keyof z.output<typeof generateManagementPlanSchema>,
  string
>;

export const reviewManagementPlanSchema = z
  .object({
    decision: z.enum(['approved', 'rejected']),
    rejectionReason: z
      .string()
      .max(MAX_REJECTION_REASON_LENGTH, 'Use até 1.000 caracteres')
      .optional(),
  })
  .refine((data) => data.decision !== 'rejected' || !!data.rejectionReason?.trim(), {
    message: 'Motivo da rejeição é obrigatório',
    path: ['rejectionReason'],
  });

export type ReviewManagementPlanFormData = z.infer<typeof reviewManagementPlanSchema>;
