import { Seat, SeatTier, AvailableDatesResponse, SeatAvailabilityResponse, BookingConfirmation } from '../types';

export const FIXTURE_DATE = '2026-04-10';

export const MOCK_SEATS: Seat[] = (() => {
  const seats: Seat[] = [];
  ['A', 'B'].forEach(row => {
    for (let i = 1; i <= 10; i++) {
        const id = `${row}${i}`;
        const isVip = row === 'A';
        seats.push({
            id,
            row,
            number: i,
            tier: isVip ? 'VIP' : 'REGULAR',
            price: isVip ? 150 : 85,
            isBooked: false
        });
    }
  });
  return seats;
})();

export const fixtures = {
  dates: {
    success: {
      dates: [
        { date: FIXTURE_DATE, isAvailable: true },
        { date: '2026-04-11', isAvailable: false, reason: 'MAINTENANCE' },
        { date: '2026-04-12', isAvailable: true }
      ]
    } as AvailableDatesResponse,
    fullyBooked: {
      dates: [
        { date: FIXTURE_DATE, isAvailable: false, reason: 'SOLD_OUT' }
      ]
    } as AvailableDatesResponse
  },
  availability: {
    success: {
      bookedSeats: ['A1', 'A2', 'B5'],
      pricingTiers: [
        { tier: 'VIP', price: 150 },
        { tier: 'REGULAR', price: 85 }
      ]
    } as SeatAvailabilityResponse,
    noneAvailable: {
      bookedSeats: MOCK_SEATS.map(s => s.id),
      pricingTiers: [
        { tier: 'VIP', price: 150 },
        { tier: 'REGULAR', price: 85 }
      ]
    } as SeatAvailabilityResponse
  },
  confirmation: {
    success: {
      id: 'ELITE-TEST-123',
      status: 'confirmed',
      timestamp: 123456789
    } as BookingConfirmation
  }
};
