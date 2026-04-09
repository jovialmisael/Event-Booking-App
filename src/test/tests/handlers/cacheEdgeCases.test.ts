import { createMSWServer, setupMSWLifecycle } from '../../msw.setup';
import { executeRequest, assertStatus, assertCacheControl } from '../../test.utils';
import { http, HttpResponse } from 'msw';
import { describe, it, expect } from 'vitest';

const BASE_URL = 'https://api.elite-premiere.com/v1';

const cacheHandlers = [
  http.get(`${BASE_URL}/stable-data`, () => {
    return HttpResponse.json({ data: 'STABLE' }, {
        headers: { 'Cache-Control': 'public, max-age=3600' }
    });
  }),
  http.get(`${BASE_URL}/volatile-data`, () => {
    return HttpResponse.json({ data: 'VOLATILE' }, {
        headers: { 'Cache-Control': 'no-store, max-age=0' }
    });
  })
];

const server = createMSWServer(cacheHandlers);
setupMSWLifecycle(server);

describe('Handler Contract: Cache Edge Cases', () => {
  /** 
   * Verifies high-stability data uses long-term caching.
   */
  it('should return 200 with one hour cache for stable data', async () => {
    const response = await executeRequest('GET', `${BASE_URL}/stable-data`);
    
    assertStatus(response, 200);
    assertCacheControl(response, { maxAge: 3600 });
  });

  /** 
   * Verifies critical paths disable caching entirely.
   */
  it('should return 200 with max-age=0 for volatile data', async () => {
    const response = await executeRequest('GET', `${BASE_URL}/volatile-data`);
    
    assertStatus(response, 200);
    assertCacheControl(response, { maxAge: 0, noCache: true });
  });

  /** 
   * Verifies consistency of cache headers for repeated calls.
   */
  it('should maintain consistent cache-control for multiple calls', async () => {
    const first = await executeRequest('GET', `${BASE_URL}/stable-data`);
    const second = await executeRequest('GET', `${BASE_URL}/stable-data`);
    
    expect(first.headers.get('cache-control')).toBe(second.headers.get('cache-control'));
  });
});
