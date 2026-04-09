import { renderHook, waitFor } from '@testing-library/react';
import { useBookingState } from '../../useBookingState';
import { server } from '../setup';
import { http, HttpResponse } from 'msw';
import { CONFLICT_ERROR, VALIDATION_ERROR } from '../fixtures/errorScenarios';
import { describe, it, expect } from 'vitest';

const BASE_URL = 'https://api.elite-premiere.com/v1';

describe('Error Ecosystem: Retriable vs Non-Retriable', () => {
  /** 
   * Verifies that non-retriable errors (409 Conflict) fail 
   * immediately without triggering the backoff engine.
   */
  it('Errors: Conflict (409) should fail immediately', async () => {
    let callCount = 0;
    server.use(
      http.get(`${BASE_URL}/availability`, () => {
        callCount++;
        return HttpResponse.json(CONFLICT_ERROR, { status: 409 });
      })
    );

    const { result } = renderHook(() => useBookingState());
    result.current.setDate(new Date('2026-04-10'));

    await waitFor(() => {
      expect(callCount).toBe(1); // No retries
      expect(result.current.error?.code).toBe('CONFLICT');
    });
  });

  /** Fast-failure for 400 errors. */
  it('Errors: Validation (400) should not retry', async () => {
    let callCount = 0;
    server.use(
      http.get(`${BASE_URL}/availability`, () => {
        callCount++;
        return HttpResponse.json(VALIDATION_ERROR, { status: 400 });
      })
    );

    const { result } = renderHook(() => useBookingState());
    result.current.setDate(new Date('2026-04-10'));

    await waitFor(() => {
      expect(callCount).toBe(1);
      expect(result.current.error?.code).toBe('VALIDATION_ERROR');
    });
  });
});
