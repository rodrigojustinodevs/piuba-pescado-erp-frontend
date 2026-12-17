'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useToast } from '@/shared/contexts/ToastContext';
import { mortalityService } from '../services/mortalityService';
import type { CreateMortalityData } from '../types';
import { isHandledGlobally } from '@/shared/lib/http/apiError';

type UseCreateMortalityOptions = {
  skipNavigateToList?: boolean;
};

export function useCreateMortality(_options: UseCreateMortalityOptions = {}) {
  const queryClient = useQueryClient();
  const { showSuccess, showError } = useToast();

  return useMutation({
    mutationFn: async ({ photos = [], ...data }: CreateMortalityData & { photos?: File[] }) => {
      const mortality = await mortalityService.create(data);
      if (!photos.length) return { mortality, photosError: null };
      // O registro já existe: falha nas fotos não pode virar "tente de novo" e duplicar.
      const photosError = await mortalityService.addPhotos(mortality.id, photos).then(
        () => null,
        (error: Error) => error,
      );
      return { mortality, photosError };
    },
    onSuccess: ({ photosError }) => {
      queryClient.invalidateQueries({ queryKey: ['mortalities', 'list'] });
      if (!photosError) showSuccess('Mortalidade criada com sucesso!');
      else if (!isHandledGlobally(photosError)) {
        showError(`Mortalidade criada, mas as fotos não foram enviadas. ${photosError.message}`);
      }
    },
    onError: (error: Error) => {
      if (isHandledGlobally(error)) return;
      showError(error.message || 'Erro ao criar mortalidade. Tente novamente.');
    },
  });
}
