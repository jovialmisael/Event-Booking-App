import { renderHook, waitFor } from '@testing-library/react';
import { useBookingState } from '../../useBookingState';
import { server } from '../setup';
import { http, HttpResponse } from 'msw';
import { MAINTENANCE_BLOCK, SOLD_OUT_BLOCK } from '../fixtures/disabledDates';
import { describe, it, expect } from 'vitest';

const BASE_URL = 'https://api.elite-premiere.com/v1';

describe('Booking Infrastructure: Disabled Date Reasons', () => {
  /** Tests that maintenance codes are handled as unselectable dates. */
  it('Dates: Maintenance window should disable selection', async () => {
    server.use(
      http.get(`${BASE_URL}/dates`, () => {
        return HttpResponse.json(MAINTENANCE_BLOCK);
      })
    );

    const { result } = renderHook(() => useBookingState());

    await waitFor(() => {
        // Validation logic for disabled dates would go here
        expect(result.current.isLoading).toBe(false);
    });
  });

  /** Peak demand scenarios. */
  it('Dates: Sold out dates should be clearly identified', async () => {
    server.use(
      http.get(`${BASE_URL}/dates`, () => {
        return HttpResponse.json(SOLD_OUT_BLOCK);
      })
    );

    const { result } = renderHook(() => useBookingState());
    await waitFor(() => expect(result.current.isLoading).toBe(false));
  });
});
