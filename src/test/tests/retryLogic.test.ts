import { renderHook, waitFor } from '@testing-library/react';
import { useBookingState } from '../../useBookingState';
import { server } from '../setup';
import { http, HttpResponse } from 'msw';
import { RETRIABLE_SUCCESS_AFTER_TWO_FAILURES } from '../fixtures/retryScenarios';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

const BASE_URL = 'https://api.elite-premiere.com/v1';

describe('Resilience Engine: Retry Logic', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  /**
   * Verifies retriable errors (503) trigger exponential backoff:
   * 1st failure -> 500ms delay
   * 2nd failure -> 1000ms delay
   * Success on 3rd attempt
   */
  it('Retry Logic: should succeed after two retriable failures with backoff', async () => {
    let callCount = 0;
    server.use(
      http.get(`${BASE_URL}/availability`, () => {
        const scenario = RETRIABLE_SUCCESS_AFTER_TWO_FAILURES.sequence[callCount];
        callCount++;
        return HttpResponse.json(scenario.body, { status: scenario.status });
      })
    );

    const { result } = renderHook(() => useBookingState());
    
    // Start the process
    result.current.setDate(new Date('2026-04-10'));

    // First attempt fails immediately. 
    // We should wait for the first retry delay (500ms)
    await vi.advanceTimersByTimeAsync(500); 
    
    // Second attempt fails.
    // Wait for the second retry delay (1000ms)
    await vi.advanceTimersByTimeAsync(1000);

    await waitFor(() => {
      expect(callCount).toBe(3);
      expect(result.current.isLoadingSeats).toBe(false);
      expect(result.current.error).toBeNull();
    });
  });
});
