import { server } from '../../setup';
import { http, HttpResponse } from 'msw';
import { FULLY_BOOKED_SCENARIO, PARTIAL_AVAILABILITY_SCENARIO } from '../../fixtures/seatAvailability';
import { describe, it, expect } from 'vitest';

const BASE_URL = 'https://api.elite-premiere.com/v1';

describe('API Contract: Seat Availability Handlers', () => {
  /** 
   * Validates the 200 OK contract for the Fully Booked scenario.
   * Ensures the body structure matches the SeatAvailabilityResponse interface.
   */
  it('should return 200 OK with FULLY_BOOKED_SCENARIO body', async () => {
    server.use(
      http.get(`${BASE_URL}/availability`, () => {
        return HttpResponse.json(FULLY_BOOKED_SCENARIO, {
          headers: { 'Cache-Control': 'max-age=3600' }
        });
      })
    );

    const response = await fetch(`${BASE_URL}/availability`);
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(response.headers.get('Content-Type')).toContain('application/json');
    expect(response.headers.get('Cache-Control')).toBe('max-age=3600');
    
    // Type & Structure Validation
    expect(Array.isArray(body.bookedSeats)).toBe(true);
    expect(body.bookedSeats).toHaveLength(96);
    expect(body.pricingTiers).toEqual(FULLY_BOOKED_SCENARIO.pricingTiers);
  });

  /** 
   * Verifies that the partial availability fixture maintains 
   * correct pricing object integrity during serialization.
   */
  it('should return 200 OK with PARTIAL_AVAILABILITY_SCENARIO body', async () => {
    server.use(
      http.get(`${BASE_URL}/availability`, () => {
        return HttpResponse.json(PARTIAL_AVAILABILITY_SCENARIO);
      })
    );

    const response = await fetch(`${BASE_URL}/availability`);
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.bookedSeats).toEqual(PARTIAL_AVAILABILITY_SCENARIO.bookedSeats);
    expect(body.pricingTiers[0]).toHaveProperty('tier');
    expect(body.pricingTiers[0]).toHaveProperty('price');
  });
});
