import { t } from '../domain/language.ts';

interface ErrorWithResponse {
  response?: { data?: { message?: string } };
}

export const getApiError = (error: unknown) =>
  t((error as ErrorWithResponse | null | undefined)?.response?.data?.message || 'Request failed');
