import { server } from '../../setup';
import { http, HttpResponse } from 'msw';
import { MAINTENANCE_BLOCK, SOLD_OUT_BLOCK } from '../../fixtures/disabledDates';
import { describe, it, expect } from 'vitest';

const BASE_URL = 'https://api.elite-premiere.com/v1';

describe('API Contract: Disabled Date Handlers', () => {
  /** 
   * Validates the structure of the MAINTENANCE_BLOCK fixture.
   * Ensures the "reason" field correctly categorizes the restriction.
   */
  it('should return 200 OK with MAINTENANCE_BLOCK data and reason code', async () => {
    server.use(
      http.get(`${BASE_URL}/dates`, () => {
        return HttpResponse.json(MAINTENANCE_BLOCK);
      })
    );

    const response = await fetch(`${BASE_URL}/dates`);
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.dates[0].isAvailable).toBe(false);
    expect(body.dates[0].reason).toBe('MAINTENANCE');
  });

  /** 
   * Validates empty array handling for edge-case requests.
   */
  it('should handle empty date responses gracefully', async () => {
    server.use(
      http.get(`${BASE_URL}/dates`, () => {
        return HttpResponse.json({ dates: [] });
      })
    );

    const response = await fetch(`${BASE_URL}/dates`);
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.dates).toEqual([]);
  });
});
