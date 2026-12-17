import { withAuthGuard } from '@/features/auth/guards/withAuthGuard';
import { successResponse } from '@/shared/lib/api/responseEnvelope';
import { withErrorHandling } from '@/shared/lib/api/routeMiddleware';
import { serverHttpClient } from '@/shared/lib/http';

type ParamsContext = { params: Promise<{ id: string }> };

/** POST multipart (`photos[]`), repassado como veio para a API. */
const handler = withErrorHandling(async (req: Request, { params }: ParamsContext) => {
  const { id } = await params;
  await serverHttpClient.request(`/api/company/mortality/${id}/photos`, {
    method: 'POST',
    body: await req.formData(),
  });
  return successResponse(null, 201);
}, 'Mortality photos API Proxy');

export const POST = withAuthGuard(async (_auth, req: Request, context: ParamsContext) =>
  handler(req, context),
);
