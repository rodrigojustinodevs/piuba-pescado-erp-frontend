import type { Quality } from '@/features/waterQuality/types';
import type { DetailTone } from '@/shared/components/detailsDialog';

/** Nível de qualidade da API → rótulo e tom semântico. */
export const QUALITY_META: Record<Quality, { label: string; tone: DetailTone }> = {
  excellent: { label: 'Excelente', tone: 'success' },
  good: { label: 'Boa', tone: 'success' },
  warning: { label: 'Atenção', tone: 'warning' },
  critical: { label: 'Crítica', tone: 'danger' },
  unknown: { label: 'Sem classificação', tone: 'neutral' },
};
