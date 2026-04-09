import { server } from '../../setup';
import { http, HttpResponse } from 'msw';
import { CONFLICT_ERROR, SERVER_ERROR } from '../../fixtures/errorScenarios';
import { describe, it, expect } from 'vitest';

const BASE_URL = 'https://api.elite-premiere.com/v1';

describe('API Contract: Error Scenario Handlers', () => {
  /** 
   * Verifies the 409 Conflict contract for double-booking attempts.
   */
  it('should return 409 Conflict with CONFLICT_ERROR body', async () => {
    server.use(
      http.post(`${BASE_URL}/book`, () => {
        return HttpResponse.json(CONFLICT_ERROR, { status: 409 });
      })
    );

    const response = await fetch(`${BASE_URL}/book`, { method: 'POST' });
    const body = await response.json();

    expect(response.status).toBe(409);
    expect(body.code).toBe('CONFLICT');
    expect(body.retryable).toBe(false);
  });

  /** 
   * Verifies the 500 Server Error contract with custom headers.
   */
  it('should return 500 Server Error for retriable infrastructure failures', async () => {
    server.use(
      http.get(`${BASE_URL}/availability`, () => {
        return HttpResponse.json(SERVER_ERROR, { 
          status: 500,
          headers: { 'Retry-After': '5' }
        });
      })
    );

    const response = await fetch(`${BASE_URL}/availability`);
    const body = await response.json();

    expect(response.status).toBe(500);
    expect(response.headers.get('Retry-After')).toBe('5');
    expect(body.retryable).toBe(true);
  });
});
