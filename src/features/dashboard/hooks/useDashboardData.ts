'use client';

import { useMemo } from 'react';
import { useBatches } from '@/features/batch/hooks/useBatches';
import { useFeedings } from '@/features/feeding/hooks/useFeedings';
import { useTanks } from '@/features/tank/hooks/useTanks';
import { useWaterQualities } from '@/features/waterQuality/hooks/useWaterQualities';
import type { PanelStatus } from '@/shared/components/pageTemplate';
import {
  dailyAverages,
  feedByBatch,
  filterByWindow,
  latestReadings,
  pondStatuses,
  summarizeReadings,
  totalFeed,
} from '../utils/aggregate';
import { dailyRoutine } from '../utils/routine';

/** Tamanho da amostra buscada em cada módulo (não há endpoint agregado no backend). */
const SAMPLE_SIZE = 100;

type QueryState = { isLoading: boolean; isError: boolean };

/** Estado de um painel a partir das consultas de que ele depende. */
function statusOf(queries: QueryState[], isEmpty = false): PanelStatus {
  if (queries.some((q) => q.isError)) return 'error';
  if (queries.some((q) => q.isLoading)) return 'loading';
  return isEmpty ? 'empty' : 'ready';
}

export function useDashboardData() {
  const tanks = useTanks({ limit: SAMPLE_SIZE });
  const batches = useBatches({ limit: SAMPLE_SIZE });
  const water = useWaterQualities({ limit: SAMPLE_SIZE });
  const feedings = useFeedings({ limit: SAMPLE_SIZE });

  // O "hoje" acompanha a última busca: atualizar depois da meia-noite reinicia a rotina,
  // mesmo que a API devolva os mesmos registros.
  const updatedAt = Math.max(water.dataUpdatedAt, feedings.dataUpdatedAt);

  const data = useMemo(() => {
    const now = new Date(updatedAt);
    const tankList = tanks.data?.tanks ?? [];
    const batchList = batches.data?.batches ?? [];
    const readingList = water.data?.waterQualities ?? [];
    const readings = filterByWindow(readingList, (r) => r.measuredAt, now);
    const recentFeedings = filterByWindow(feedings.data?.feedings ?? [], (f) => f.feedingDate, now);

    const sampled = [
      [tanks.data?.total, tankList.length],
      [batches.data?.total, batchList.length],
      [water.data?.total, readingList.length],
      [feedings.data?.total, feedings.data?.feedings.length],
    ];

    return {
      tankTotal: tanks.data?.total ?? tankList.length,
      activeTanks: tankList.filter((t) => t.status === 'active').length,
      batchTotal: batches.data?.total ?? batchList.length,
      activeBatches: batchList.filter((b) => b.status === 'active').length,
      routine: dailyRoutine(batchList, readingList, feedings.data?.feedings ?? [], now),
      ponds: pondStatuses(tankList, readingList),
      averages: summarizeReadings(readings),
      trends: {
        temperature: dailyAverages(readings, 'temperature', now),
        dissolvedOxygen: dailyAverages(readings, 'dissolvedOxygen', now),
      },
      latestReadings: latestReadings(readingList),
      feedByBatch: feedByBatch(recentFeedings),
      feedTotal: totalFeed(recentFeedings),
      truncated: sampled.some(([total, loaded]) => (total ?? 0) > (loaded ?? 0)),
    };
  }, [tanks.data, batches.data, water.data, feedings.data, updatedAt]);

  const queries = [tanks, batches, water, feedings];

  return {
    data,
    status: {
      tanks: statusOf([tanks]),
      batches: statusOf([batches]),
      routine: statusOf([batches, water, feedings], data.routine.length === 0),
      ponds: statusOf([tanks, water], data.ponds.length === 0),
      averages: statusOf([water]),
      trends: statusOf([water], data.averages.readings === 0),
      latestReadings: statusOf([water], data.latestReadings.length === 0),
      feed: statusOf([feedings], data.feedByBatch.length === 0),
    },
    /** Nenhum módulo respondeu: provável queda da conexão ou da API. */
    isOffline: queries.every((q) => q.isError),
    isRefreshing: queries.some((q) => q.isFetching && !q.isLoading),
    refetch: () => void Promise.all(queries.map((q) => q.refetch())),
  };
}
