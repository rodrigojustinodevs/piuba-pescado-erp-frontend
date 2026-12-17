import { z } from 'zod';

export const createFeedingSchema = z.object({
  batchId: z.string().min(1, 'Lote é obrigatório'),
  feedingDate: z.string().min(1, 'Data da alimentação é obrigatória'),
  quantityProvided: z.number().min(0.01, 'Quantidade fornecida deve ser maior que zero'),
  feedType: z.string().min(1, 'Tipo de ração é obrigatório'),
  supplyId: z.string().min(1, 'Selecione a ração (insumo)'),
  stockReductionQuantity: z.number().min(0, 'Redução de estoque deve ser maior ou igual a zero'),
});

/** Na edição, sem insumo a API mantém o estoque atual. */
export const editFeedingSchema = createFeedingSchema.extend({ supplyId: z.string() });

export type CreateFeedingFormData = z.infer<typeof createFeedingSchema>;
