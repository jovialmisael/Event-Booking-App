import { renderHook, waitFor } from '@testing-library/react';
import { useBookingState } from '../../useBookingState';
import { VALID_CACHE, EXPIRED_CACHE, CORRUPTED_CACHE } from '../fixtures/cacheEdgeCases';
import { describe, it, expect, beforeEach } from 'vitest';

const STORAGE_KEY = 'ELITE_EVENT_BOOKING_V1';

describe('Persistence Layer: Cache Edge Cases', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  /** Validates that valid cached data is restored on mount without API dependency for that specific data. */
  it('Cache: Valid cache should hydrate state instantly', async () => {
    const updatedAt = new Date().toISOString();
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...VALID_CACHE, updatedAt }));

    const { result } = renderHook(() => useBookingState());

    await waitFor(() => {
      expect(result.current.selectedDate?.toISOString()).toBe(VALID_CACHE.selectedDate);
      expect(result.current.selectedSeats).toHaveLength(1);
    });
  });

  /** Verifies that stale cache (over 24h) is discarded. */
  it('Cache: Expired cache should be ignored', async () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(EXPIRED_CACHE));

    const { result } = renderHook(() => useBookingState());

    await waitFor(() => {
      expect(result.current.selectedDate).toBeNull();
      expect(result.current.selectedSeats).toHaveLength(0);
    });
  });

  /** Verifies robust recovery from malformed data. */
  it('Cache: Corrupted cache should fall back to empty state', async () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(CORRUPTED_CACHE));

    const { result } = renderHook(() => useBookingState());

    await waitFor(() => {
      expect(result.current.selectedSeats).toHaveLength(0);
    });
  });
});
