import { createMSWServer, setupMSWLifecycle } from '../../msw.setup';
import { executeRequest, assertStatus, assertCacheControl } from '../../test.utils';
import { disabledDateHandlers, MAINTENANCE_BLOCK } from '../../fixtures/disabledDates';
import { describe, it, expect } from 'vitest';

const server = createMSWServer(disabledDateHandlers);
setupMSWLifecycle(server);

const BASE_URL = 'https://api.elite-premiere.com/v1';

describe('Handler Contract: Disabled Date Reasons', () => {
  /** 
   * Validates reasons for non-selectable dates are correctly transmitted.
   */
  it('should return 200 with maintenance reason codes', async () => {
    const response = await executeRequest('GET', `${BASE_URL}/dates`);
    
    assertStatus(response, 200);
    assertCacheControl(response, { maxAge: 3600 });
    
    const { dates } = response.body;
    expect(dates[0].reason).toBe('MAINTENANCE');
    expect(dates[0].isAvailable).toBe(false);
  });

  /** 
   * Verifies empty cases don't crash the handler response.
   */
  it('should handle dates with single reasons correctly', async () => {
    const response = await executeRequest('GET', `${BASE_URL}/dates`);
    expect(response.body.dates).toHaveLength(MAINTENANCE_BLOCK.dates.length);
  });
});
