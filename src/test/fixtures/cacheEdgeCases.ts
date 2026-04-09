import { BookingState } from '../../types';

/** @scenario Valid Cache - Data within TTL and correct version */
export const VALID_CACHE: BookingState = {
  version: 1,
  selectedDate: '2026-04-10T00:00:00.000Z',
  selectedSeats: [
    { id: 'A3', row: 'A', number: 3, tier: 'VIP', price: 150, isBooked: false }
  ]
};

/** @scenario Expired Cache - Timestamp older than 24 hours */
export const EXPIRED_CACHE = {
  ...VALID_CACHE,
  updatedAt: new Date(Date.now() - 25 * 60 * 60 * 1000).toISOString()
};

/** @scenario Corrupted Cache - Missing required fields */
export const CORRUPTED_CACHE = {
  version: 1,
  selectedDate: '2026-04-10T00:00:00.000Z'
  // Missing selectedSeats
};
