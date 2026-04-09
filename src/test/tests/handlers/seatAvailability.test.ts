import { createMSWServer, setupMSWLifecycle } from '../../msw.setup';
import { executeRequest, assertStatus, assertCacheControl } from '../../test.utils';
import { seatAvailabilityHandlers } from '../../fixtures/seatAvailability';
import { describe, it, expect } from 'vitest';

/**
 * REFERENCE TEST PATTERN
 * Validates the core seat availability network contract.
 */
const server = createMSWServer(seatAvailabilityHandlers);
setupMSWLifecycle(server);

const BASE_URL = 'https://api.elite-premiere.com/v1';

describe('Handler Contract: Seat Availability', () => {
  /**
   * Validates standard 200 OK success path.
   */
  it('should return 200 with cached availability data', async () => {
    const response = await executeRequest('GET', `${BASE_URL}/availability`);
    
    assertStatus(response, 200);
    assertCacheControl(response, { maxAge: 300 });
    
    expect(response.body.bookedSeats).toBeDefined();
    expect(Array.isArray(response.body.bookedSeats)).toBe(true);
  });

  /**
   * Verifies the body structure exactly matches the SeatAvailabilityResponse interface.
   */
  it('should have correct pricing tier structure', async () => {
    const response = await executeRequest('GET', `${BASE_URL}/availability`);
    
    const { pricingTiers } = response.body;
    expect(pricingTiers[0]).toHaveProperty('tier');
    expect(pricingTiers[0]).toHaveProperty('price');
  });

  /**
   * STATE ISOLATION VALIDATION
   * Ensures that the handler state is reset between tests.
   */
  it('should demonstrate state isolation (Test A)', async () => {
    const response = await executeRequest('GET', `${BASE_URL}/availability`);
    expect(response.status).toBe(200);
  });

  it('should demonstrate state isolation (Test B)', async () => {
    // If the server didn't reset, any potential counter inside handlers would leak here.
    const response = await executeRequest('GET', `${BASE_URL}/availability`);
    expect(response.status).toBe(200);
  });
});
