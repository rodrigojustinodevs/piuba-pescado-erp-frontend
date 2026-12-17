import { HttpError, extractErrorDetails } from './httpError';
import { HttpRequestOptions } from './httpTypes';
import { TokenProvider } from './httpAuth';
import { ErrorMessages } from '@/shared/constants/errorMessages';

export interface HttpClientConfig {
  baseUrl: string;
  tokenProvider?: TokenProvider;
  /** Tempo máximo por requisição, em ms (padrão 30s). */
  timeoutMs?: number;
  /**
   * Chamado uma vez quando a resposta é 401. Se devolver `true` (sessão renovada),
   * o request é repetido uma única vez com o token novo.
   */
  onUnauthorized?: () => Promise<boolean>;
}

const DEFAULT_TIMEOUT_MS = 30_000;

type ApiEnvelope<T> = {
  success: boolean;
  data?: T;
  error?: string;
};

function unwrapEnvelope<T>(payload: ApiEnvelope<T> | T, status: number): T {
  if (typeof payload === 'object' && payload !== null && 'success' in payload) {
    if (payload.success === false) {
      throw new HttpError(payload.error || ErrorMessages.UNEXPECTED, status);
    }
    return payload.data as T;
  }
  return payload;
}

export class HttpClient {
  private readonly baseUrl: string;
  private readonly tokenProvider?: TokenProvider;
  private readonly timeoutMs: number;
  private readonly onUnauthorized?: () => Promise<boolean>;

  constructor(config: HttpClientConfig) {
    this.baseUrl = config.baseUrl;
    this.tokenProvider = config.tokenProvider;
    this.timeoutMs = config.timeoutMs ?? DEFAULT_TIMEOUT_MS;
    this.onUnauthorized = config.onUnauthorized;
  }

  async request<T>(endpoint: string, options: HttpRequestOptions = {}): Promise<T> {
    const { expectJson = true, headers: customHeaders, ...fetchInit } = options;

    const url = endpoint.startsWith('http') ? endpoint : `${this.baseUrl}${endpoint}`;

    const attempt = async () => {
      // Em multipart o fetch define o Content-Type, com o boundary.
      const isJson = expectJson && !(fetchInit.body instanceof FormData);
      const headers = await this.buildHeaders(customHeaders, isJson);
      const signal = this.buildSignal(fetchInit.signal);
      return this.send(url, { ...fetchInit, headers, signal });
    };

    let response = await attempt();
    if (response.status === 401 && this.onUnauthorized && (await this.onUnauthorized())) {
      response = await attempt();
    }

    if (!response.ok) {
      const { message, fieldErrors, ...extra } = await extractErrorDetails(response);
      throw new HttpError(message, response.status, fieldErrors, extra);
    }

    if (!expectJson || response.status === 204) {
      return null as T;
    }

    const payload = (await response.json()) as ApiEnvelope<T> | T;
    return unwrapEnvelope<T>(payload, response.status);
  }

  private async buildHeaders(
    custom: HttpRequestOptions['headers'],
    isJson: boolean,
  ): Promise<Headers> {
    const headers = new Headers(custom);

    if (isJson && !headers.has('Content-Type')) {
      headers.set('Content-Type', 'application/json');
    }

    if (this.tokenProvider) {
      const token = await this.tokenProvider.getToken();
      if (!token) {
        throw new HttpError(ErrorMessages.UNAUTHORIZED, 401);
      }
      headers.set('Authorization', `Bearer ${token}`);
    }

    return headers;
  }

  private buildSignal(external?: AbortSignal | null): AbortSignal {
    const timeoutSignal = AbortSignal.timeout(this.timeoutMs);
    return external ? AbortSignal.any([external, timeoutSignal]) : timeoutSignal;
  }

  private async send(url: string, init: RequestInit): Promise<Response> {
    try {
      return await fetch(url, init);
    } catch (error) {
      if (error instanceof DOMException && error.name === 'TimeoutError') {
        throw new HttpError(ErrorMessages.TIMEOUT, 504);
      }
      throw error;
    }
  }

  get<T>(endpoint: string, options: HttpRequestOptions = {}) {
    return this.request<T>(endpoint, { ...options, method: 'GET' });
  }

  post<T>(endpoint: string, body?: unknown, options: HttpRequestOptions = {}) {
    return this.request<T>(endpoint, {
      ...options,
      method: 'POST',
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  }

  put<T>(endpoint: string, body?: unknown, options: HttpRequestOptions = {}) {
    return this.request<T>(endpoint, {
      ...options,
      method: 'PUT',
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  }

  patch<T>(endpoint: string, body?: unknown, options: HttpRequestOptions = {}) {
    return this.request<T>(endpoint, {
      ...options,
      method: 'PATCH',
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  }

  delete<T>(endpoint: string, options: HttpRequestOptions = {}) {
    return this.request<T>(endpoint, { ...options, method: 'DELETE' });
  }
}
