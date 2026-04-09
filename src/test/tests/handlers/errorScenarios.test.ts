import { createMSWServer, setupMSWLifecycle } from '../../msw.setup';
import { executeRequest, assertStatus } from '../../test.utils';
import { errorHandlers, CONFLICT_ERROR } from '../../fixtures/errorScenarios';
import { describe, it, expect } from 'vitest';

const server = createMSWServer(errorHandlers);
setupMSWLifecycle(server);

const BASE_URL = 'https://api.elite-premiere.com/v1';

describe('Handler Contract: Error Scenarios', () => {
  /** 
   * Verifies 409 Conflict logic for checkout double-booking.
   */
  it('should return 409 Conflict with appropriate error metadata', async () => {
    const response = await executeRequest('POST', `${BASE_URL}/book`, {
        body: JSON.stringify({ date: '2026-04-10', seats: ['A1'] })
    });
    
    assertStatus(response, 409);
    expect(response.body.code).toBe(CONFLICT_ERROR.code);
    expect(response.body.retryable).toBe(false);
  });

  /** 
   * Tests fast-failure for unknown client errors.
   */
  it('should not contain cache headers on error responses', async () => {
    const response = await executeRequest('POST', `${BASE_URL}/book`);
    expect(response.headers.get('cache-control')).toBeNull();
  });
});
