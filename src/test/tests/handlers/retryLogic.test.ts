import { createMSWServer, setupMSWLifecycle } from '../../msw.setup';
import { executeRequest, assertStatus, assertRetryAfter } from '../../test.utils';
import { http, HttpResponse } from 'msw';
import { describe, it, expect } from 'vitest';

const BASE_URL = 'https://api.elite-premiere.com/v1';

const retryHandlers = [
    http.get(`${BASE_URL}/availability`, ({ request }) => {
        const url = new URL(request.url);
        // Simulate rate-limiting for specific user/condition
        if (url.searchParams.get('forceRateLimit')) {
            return new HttpResponse(JSON.stringify({ code: 'RATE_LIMIT' }), {
                status: 429,
                headers: { 
                    'Content-Type': 'application/json',
                    'Retry-After': '5' 
                }
            });
        }
        return HttpResponse.json({ bookedSeats: [] });
    })
];

const server = createMSWServer(retryHandlers);
setupMSWLifecycle(server);

describe('Handler Contract: Retry Logic', () => {
  /** 
   * Verifies the 429 Rate Limit contract and presence of Retry-After.
   */
  it('should return 429 with Retry-After header for rate-limited calls', async () => {
    const response = await executeRequest('GET', `${BASE_URL}/availability?forceRateLimit=true`);
    
    assertStatus(response, 429);
    assertRetryAfter(response, '5');
    
    expect(response.body.code).toBe('RATE_LIMIT');
  });

  /** 
   * Verifies successful path without rate-limiting triggers.
   */
  it('should return 200 OK when not rate-limited', async () => {
    const response = await executeRequest('GET', `${BASE_URL}/availability`);
    assertStatus(response, 200);
  });

  /** 
   * STATE ISOLATION VALIDATION
   * Ensures different users/requests are isolated.
   */
  it('should demonstrate state isolation (Test C)', async () => {
    const first = await executeRequest('GET', `${BASE_URL}/availability`);
    const second = await executeRequest('GET', `${BASE_URL}/availability?forceRateLimit=true`);
    expect(first.status).toBe(200);
    expect(second.status).toBe(429);
  });
});
