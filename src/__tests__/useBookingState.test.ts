import { renderHook, waitFor } from '@testing-library/react';
import { useBookingState } from '../useBookingState';
import { server } from '../test/setup';
import { http, HttpResponse } from 'msw';
import { FIXTURE_DATE, MOCK_SEATS } from '../mocks/fixtures';
import { describe, it, expect, vi } from 'vitest';

const BASE_URL = 'https://api.elite-premiere.com/v1';

describe('useBookingState Hook', () => {
  it('should fetch dates on mount', async () => {
    const { result } = renderHook(() => useBookingState());
    
    expect(result.current.isLoading).toBe(true);
    
    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });
  });

  it('should fetch seat availability when a date is selected', async () => {
    const { result } = renderHook(() => useBookingState());
    
    const targetDate = new Date(FIXTURE_DATE);
    
    await result.current.setDate(targetDate);
    
    expect(result.current.isLoadingSeats).toBe(true);
    
    await waitFor(() => {
      expect(result.current.isLoadingSeats).toBe(false);
      expect(result.current.bookedSeats).toContain('A1');
    });
  });

  it('should handle retriable errors with exponential backoff', async () => {
    let callCount = 0;
    server.use(
      http.get(`${BASE_URL}/availability`, () => {
        callCount++;
        return new HttpResponse(null, { status: 500 });
      })
    );

    const { result } = renderHook(() => useBookingState());
    await result.current.setDate(new Date(FIXTURE_DATE));

    // Should retry 2 times (total 3 attempts)
    await waitFor(() => {
      expect(callCount).toBe(3);
      expect(result.current.error?.code).toBe('SERVER_ERROR');
    }, { timeout: 5000 });
  });

  it('should fallback to localStorage if API fails after retries', async () => {
    // Prep localStorage with cached data
    const cacheKey = 'ELITE_EVENT_BOOKING_V1';
    const mockCache = {
      version: 1,
      updatedAt: new Date().toISOString(),
      selectedDate: new Date(FIXTURE_DATE).toISOString(),
      selectedSeats: [MOCK_SEATS[0]]
    };
    localStorage.setItem(cacheKey, JSON.stringify(mockCache));

    // Force API failure
    server.use(
      http.get(`${BASE_URL}/availability`, () => {
        return new HttpResponse(null, { status: 503 });
      })
    );

    const { result } = renderHook(() => useBookingState());

    await waitFor(() => {
      expect(result.current.selectedSeats).toHaveLength(1);
      expect(result.current.selectedSeats[0].id).toBe(MOCK_SEATS[0].id);
    });
  });

  it('should detect conflicts during polling', async () => {
    // 1. Initial success
    const { result } = renderHook(() => useBookingState());
    const targetDate = new Date(FIXTURE_DATE);
    
    await result.current.setDate(targetDate);
    
    const seatToSelect = MOCK_SEATS.find(s => s.id === 'B1')!;
    result.current.addSeat(seatToSelect);

    // 2. Mock a change where 'B1' becomes booked by someone else
    server.use(
      http.get(`${BASE_URL}/availability`, () => {
        return HttpResponse.json({
          bookedSeats: ['B1', 'A1', 'A2'],
          pricingTiers: []
        });
      })
    );

    // Initial check passes, wait for polling logic to detect it
    // Or we can manually trigger the refresh if implemented as helper
    await result.current.refreshAvailability();

    await waitFor(() => {
      expect(result.current.selectedSeats).toHaveLength(0);
      expect(result.current.error?.code).toBe('CONFLICT');
    });
  });

  it('should abort in-flight requests on unmount', async () => {
    const abortSpy = vi.spyOn(AbortController.prototype, 'abort');
    
    const { unmount } = renderHook(() => useBookingState());
    unmount();
    
    expect(abortSpy).toHaveBeenCalled();
  });
});
