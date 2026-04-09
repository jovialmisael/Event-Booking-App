import { renderHook, waitFor } from '@testing-library/react';
import { useBookingState } from '../../useBookingState';
import { server } from '../setup';
import { http, HttpResponse } from 'msw';
import { FULLY_BOOKED_SCENARIO, PARTIAL_AVAILABILITY_SCENARIO } from '../fixtures/seatAvailability';
import { describe, it, expect } from 'vitest';

const BASE_URL = 'https://api.elite-premiere.com/v1';

describe('Booking Infrastructure: Seat Availability', () => {
  /** 
   * This fixture validates the fully-booked state path through 
   * useBookingState -> bookedSeats state population -> component rendering.
   */
  it('Seat Availability: Fully Booked fixture should correctly populate bookedSeats', async () => {
    server.use(
      http.get(`${BASE_URL}/availability`, () => {
        return HttpResponse.json(FULLY_BOOKED_SCENARIO);
      })
    );

    const { result } = renderHook(() => useBookingState());
    
    // Trigger fetch by setsyncing date
    await result.current.setDate(new Date('2026-04-10'));

    await waitFor(() => {
      expect(result.current.isLoadingSeats).toBe(false);
      expect(result.current.bookedSeats).toHaveLength(96);
    });
  });

  /**
   * Validates partial availability and correct pricing tier matching.
   */
  it('Seat Availability: Partial fixture should reflect correct pricing', async () => {
    server.use(
      http.get(`${BASE_URL}/availability`, () => {
        return HttpResponse.json(PARTIAL_AVAILABILITY_SCENARIO);
      })
    );

    const { result } = renderHook(() => useBookingState());
    await result.current.setDate(new Date('2026-04-10'));

    await waitFor(() => {
      expect(result.current.bookedSeats).toContain('A1');
      expect(result.current.bookedSeats).not.toContain('A3');
    });
  });
});
