import { ApiError } from '../../types';
import { http, HttpResponse } from 'msw';

const BASE_URL = 'https://api.elite-premiere.com/v1';

export const CONFLICT_ERROR: ApiError = {
  code: 'CONFLICT',
  message: 'This luxury seat was just reserved by another guest.',
  retryable: false
};

export const VALIDATION_ERROR: ApiError = {
  code: 'VALIDATION_ERROR',
  message: 'Your selection does not meet the premiere requirements.',
  retryable: false
};

export const errorHandlers = [
  http.post(`${BASE_URL}/book`, () => {
    return HttpResponse.json(CONFLICT_ERROR, { status: 409 });
  })
];
