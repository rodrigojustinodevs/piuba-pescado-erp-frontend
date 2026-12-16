import { successResponse, failureResponse } from '@/shared/lib/api/responseEnvelope';
import { withErrorHandling } from '@/shared/lib/api/routeMiddleware';
import { publicHttpClient } from '@/shared/lib/http/publicHttpClient';
import { HttpError } from '@/shared/lib/http/httpError';
import { ErrorMessages } from '@/shared/constants/errorMessages';
import { forgotPasswordSchema } from '@/features/auth/schemas';

/**
 * Resposta sempre genérica: não revela se o e-mail existe. Só o limite de tentativas
 * (3 por hora por e-mail + IP, 429) passa adiante, porque vale para qualquer e-mail.
 */
export const POST = withErrorHandling(async (req: Request) => {
  const parsed = forgotPasswordSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return failureResponse(ErrorMessages.LOGIN_REQUIRED_FIELDS, 400);

  try {
    await publicHttpClient.request('/api/auth/forgot-password', {
      method: 'POST',
      body: JSON.stringify({ email: parsed.data.email }),
    });
  } catch (error) {
    if (!(error instanceof HttpError) || error.status === 429 || error.status >= 500) throw error;
  }

  return successResponse({ ok: true }, 200);
}, 'auth/forgot-password');
