import { cookies } from 'next/headers';
import { normalizeAuthUser, type AuthApiDataLike } from '@/features/auth/mappers/authUser.mapper';
import { ErrorMessages } from '@/shared/constants/errorMessages';
import { failureResponse, successResponse } from '@/shared/lib/api/responseEnvelope';
import { HttpClient, serverHttpClient } from '@/shared/lib/http';
import { getApiBaseUrl } from '@/shared/lib/http/apiUrl';
import { authCookieOptions, resolveCookieMaxAge } from '@/shared/lib/http/authCookie';
import { HttpError } from '@/shared/lib/http/httpError';
import { renewSession } from '@/shared/lib/http/serverSession';
import { shouldRefresh } from '@/shared/lib/http/sessionRefresh';
import { decodeJWT } from '@/shared/utils/jwt';
import {
  LOGIN_LOCK_SECONDS,
  LOGIN_LOCKED_MESSAGE,
  parseLoginLockout,
} from '@/features/auth/utils/loginLockout';

const publicHttpClient = new HttpClient({ baseUrl: getApiBaseUrl() });

type LoginApiResponse = {
  status: boolean;
  response?: {
    token?: string;
  };
  message?: string;
};

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { email?: string; password?: string };
    const { email, password } = body;

    if (!email || !password) {
      return failureResponse(ErrorMessages.LOGIN_REQUIRED_FIELDS, 400);
    }
    const data = await publicHttpClient.request<LoginApiResponse>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    const token = data.response?.token;
    if (!token) return failureResponse(ErrorMessages.LOGIN_CREDENTIALS, 401);

    const cookieStore = await cookies();
    cookieStore.set({
      ...authCookieOptions(resolveCookieMaxAge(decodeJWT(token))),
      value: token,
    });

    // O token nunca é devolvido ao browser: fica apenas no cookie httpOnly.
    return successResponse({ ok: true, message: data.message || 'Login successful' }, 200);
  } catch (error) {
    if (error instanceof HttpError) {
      // Bloqueio por tentativas: a API responde 401 com texto próprio; aqui vira 429.
      const lockSeconds =
        error.status === 429
          ? (error.retryAfterSeconds ?? LOGIN_LOCK_SECONDS)
          : parseLoginLockout(error.message);
      if (lockSeconds !== null && (error.status === 401 || error.status === 429)) {
        return failureResponse(LOGIN_LOCKED_MESSAGE, 429, undefined, {
          code: 'LOGIN_LOCKED',
          retryAfterSeconds: lockSeconds,
        });
      }
      if (error.status === 401) return failureResponse(ErrorMessages.LOGIN_CREDENTIALS, 401);
      if (error.status === 422) return failureResponse(ErrorMessages.LOGIN_REQUIRED_FIELDS, 400);
    }
    return failureResponse(ErrorMessages.LOGIN_SERVER_ERROR, 500);
  }
}

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get('auth_token')?.value;

  if (!token) {
    return successResponse({ isAuthenticated: false }, 200);
  }

  let decodedToken = decodeJWT(token);
  if (!decodedToken) {
    cookieStore.set({ ...authCookieOptions(0), value: '' });
    return successResponse({ isAuthenticated: false, reason: 'session_ended' }, 200);
  }
  if (shouldRefresh(decodedToken)) {
    const renewed = await renewSession();
    decodedToken = renewed ? decodeJWT(renewed) : null;
    if (!decodedToken)
      return successResponse({ isAuthenticated: false, reason: 'session_ended' }, 200);
  }

  try {
    const data = await serverHttpClient.request<AuthApiDataLike & { response?: AuthApiDataLike }>(
      '/api/auth/me',
      { method: 'GET' },
    );
    return successResponse(
      { isAuthenticated: true, user: normalizeAuthUser(data.response ?? data, decodedToken) },
      200,
    );
  } catch (error) {
    // Backend rejeitou o token (revogado/inválido): a sessão não é mais válida.
    if (error instanceof HttpError && (error.status === 401 || error.status === 403)) {
      cookieStore.set({ ...authCookieOptions(0), value: '' });
      return successResponse({ isAuthenticated: false, reason: 'session_ended' }, 200);
    }
    // Indisponibilidade transitória do backend: usa o JWT (já validado quanto à expiração).
    return successResponse(
      { isAuthenticated: true, user: normalizeAuthUser({}, decodedToken) },
      200,
    );
  }
}
