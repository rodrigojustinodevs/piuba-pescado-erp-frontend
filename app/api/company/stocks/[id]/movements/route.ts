import type { CreateMovementData } from '@/features/stock/types';
import { toApiMovement } from '@/features/stock/utils/movementMapper';
import { withAuthGuard } from '@/features/auth/guards/withAuthGuard';
import { successResponse } from '@/shared/lib/api/responseEnvelope';
import { withErrorHandling } from '@/shared/lib/api/routeMiddleware';
import { serverHttpClient } from '@/shared/lib/http';

const CONTEXT = 'Stock Movements API Proxy';

type ParamsContext = {
  params: Promise<{ id: string }>;
};

const handler = withErrorHandling(async function POST(req: Request, routeContext: ParamsContext) {
  const { id } = await routeContext.params;
  const payload = (await req.json()) as Omit<CreateMovementData, 'stockId'>;
  const { path, body } = toApiMovement(id, payload);

  await serverHttpClient.request<unknown>(path, { method: 'POST', body: JSON.stringify(body) });

  return successResponse(null, 201);
}, CONTEXT);

export const POST = withAuthGuard(async (_auth, req: Request, routeContext: ParamsContext) =>
  handler(req, routeContext),
);
