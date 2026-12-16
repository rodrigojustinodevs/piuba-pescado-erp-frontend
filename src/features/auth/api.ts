import axios from 'axios';
import { ErrorMessages } from '@/shared/constants/errorMessages';
import type { LoginCredentials, LoginResponse } from './types';
import type { ResetPasswordPayload } from './schemas';
import { LOGIN_LOCK_SECONDS, LoginLockedError } from './utils/loginLockout';

function retryAfter(headers: unknown): number {
  const raw = (headers as Record<string, unknown> | undefined)?.['retry-after'];
  const seconds = Number(raw);
  return Number.isFinite(seconds) && seconds > 0 ? seconds : LOGIN_LOCK_SECONDS;
}

type ApiEnvelope<T> = { success: true; data: T } | { success: false; error: string };

function unwrapEnvelope<T>(payload: ApiEnvelope<T> | T): T {
  if (
    typeof payload === 'object' &&
    payload !== null &&
    'success' in payload &&
    payload.success === true
  ) {
    return payload.data;
  }
  return payload as T;
}

/**
 * Cliente axios configurado para a API de autenticação
 */
const authApi = axios.create({
  baseURL: '/api/auth',
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Interceptor: traduz erros da API (backend pode vir em inglês) para mensagens
 * em português do ErrorMessages. O usuário sempre vê texto em PT.
 */
authApi.interceptors.response.use(
  (response) => response,
  (error) => {
    if (!axios.isAxiosError(error) || !error.response) {
      return Promise.reject(error);
    }
    const status = error.response.status;
    const url = String(error.config?.url ?? '');

    if (status === 429) {
      // Login bloqueado por tentativas: guarda o tempo para o contador do formulário.
      if (!url.includes('password')) {
        return Promise.reject(new LoginLockedError(retryAfter(error.response.headers)));
      }
      return Promise.reject(new Error(ErrorMessages.TOO_MANY_REQUESTS));
    }

    if (url.includes('password')) {
      const apiMessage = (error.response.data as { error?: string } | undefined)?.error;
      return Promise.reject(
        new Error(status >= 500 || !apiMessage ? ErrorMessages.UNEXPECTED : apiMessage),
      );
    }

    if (status === 400) {
      return Promise.reject(new Error(ErrorMessages.LOGIN_REQUIRED_FIELDS));
    }
    if (status === 401) {
      return Promise.reject(new Error(ErrorMessages.LOGIN_CREDENTIALS));
    }
    if (status >= 500) {
      return Promise.reject(new Error(ErrorMessages.LOGIN_SERVER_ERROR));
    }
    return Promise.reject(new Error(ErrorMessages.UNEXPECTED));
  },
);

/**
 * Serviço de autenticação
 */
export const authService = {
  /**
   * Realiza o login do usuário
   */
  async login(credentials: LoginCredentials): Promise<LoginResponse> {
    const response = await authApi.post<ApiEnvelope<LoginResponse> | LoginResponse>(
      '/',
      credentials,
    );
    return unwrapEnvelope(response.data);
  },

  async forgotPassword(email: string): Promise<void> {
    await authApi.post('/forgot-password', { email });
  },

  async resetPassword(payload: ResetPasswordPayload): Promise<void> {
    await authApi.post('/reset-password', payload);
  },

  /**
   * Realiza o logout do usuário
   */
  async logout(): Promise<{ ok: boolean }> {
    const response = await authApi.post<{ ok: boolean }>('/logout');
    return response.data;
  },

  /**
   * Verifica se o usuário está autenticado e retorna dados do usuário
   */
  async checkAuth(): Promise<{ isAuthenticated: boolean; user?: import('./types').User }> {
    try {
      const response = await authApi.get<
        | ApiEnvelope<{
            isAuthenticated: boolean;
            user?: import('./types').User;
          }>
        | {
            isAuthenticated: boolean;
            user?: import('./types').User;
          }
      >('/');

      const data = unwrapEnvelope(response.data);

      return data;
    } catch {
      return { isAuthenticated: false };
    }
  },
};
