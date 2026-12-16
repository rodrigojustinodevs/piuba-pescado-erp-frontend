import { withAuthGuard } from '@/features/auth/guards/withAuthGuard';
import { successResponse } from '@/shared/lib/api/responseEnvelope';
import { withErrorHandling } from '@/shared/lib/api/routeMiddleware';
import { serverHttpClient } from '@/shared/lib/http';

type Ctx = { params: Promise<{ id: string }> };

/** PATCH /api/company/alerts/{id}/resolve — marca um alerta como resolvido. */
const handler = withErrorHandling(async (_req: Request, ctx: Ctx) => {
  const { id } = await ctx.params;
  await serverHttpClient.request(`/api/company/alert/${encodeURIComponent(id)}/resolve`, {
    method: 'PATCH',
  });
  return successResponse({ ok: true }, 200);
}, 'Alert Resolve API Proxy');

export const PATCH = withAuthGuard(async (_auth, req: Request, ctx: Ctx) => handler(req, ctx));
