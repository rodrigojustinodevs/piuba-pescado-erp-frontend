import type {
  ApiManagementPlanResponse,
  GenerateManagementPlanInput,
  ManagementPlan,
} from '@/features/managementPlan';
import { mapApiManagementPlan } from '@/features/managementPlan/utils/apiMapper';
import { serverHttpClient } from '@/shared/lib/http';
import { withAuthGuard } from '@/features/auth/guards/withAuthGuard';
import { successResponse } from '@/shared/lib/api/responseEnvelope';
import { withErrorHandling } from '@/shared/lib/api/routeMiddleware';

const CONTEXT = 'Generate Management Plan API Proxy';

type RouteParams = { params: Promise<{ id: string }> };

const handler = withErrorHandling(async function POST(req: Request, routeContext: RouteParams) {
  const { id } = await routeContext.params;
  const body = (await req.json()) as GenerateManagementPlanInput;

  const data = await serverHttpClient.request<ApiManagementPlanResponse>(
    `/api/company/batch/${id}/management-plan/generate`,
    {
      method: 'POST',
      body: JSON.stringify(body),
    },
  );

  const managementPlan: ManagementPlan = mapApiManagementPlan(data.response);
  return successResponse(managementPlan, 202);
}, CONTEXT);

export const POST = withAuthGuard(async (_auth, req: Request, routeContext: RouteParams) =>
  handler(req, routeContext),
);
