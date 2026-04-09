import { Seat, SeatAvailabilityResponse } from '../../types';
import { http, HttpResponse } from 'msw';

const BASE_URL = 'https://api.elite-premiere.com/v1';

export const FULLY_BOOKED_SCENARIO: SeatAvailabilityResponse = {
  bookedSeats: Array.from({ length: 96 }, (_, i) => {
    const row = String.fromCharCode(65 + Math.floor(i / 12));
    const num = (i % 12) + 1;
    return `${row}${num}`;
  }),
  pricingTiers: [
    { tier: 'VIP', price: 150 },
    { tier: 'REGULAR', price: 85 }
  ]
};

export const PARTIAL_AVAILABILITY_SCENARIO: SeatAvailabilityResponse = {
  bookedSeats: ['A1', 'A2', 'B1', 'B2', 'B3', 'C5', 'C6', 'D10', 'D11', 'D12'],
  pricingTiers: [
    { tier: 'VIP', price: 150 },
    { tier: 'REGULAR', price: 85 }
  ]
};

export const VIP_ONLY_AVAILABLE_SCENARIO: SeatAvailabilityResponse = {
  bookedSeats: Array.from({ length: 96 }, (_, i) => {
    const row = String.fromCharCode(65 + Math.floor(i / 12));
    const num = (i % 12) + 1;
    const isVip = i < 36 && num >= 4 && num <= 9;
    return isVip ? '' : `${row}${num}`;
  }).filter(id => id !== ''),
  pricingTiers: [
    { tier: 'VIP', price: 250 }, 
    { tier: 'REGULAR', price: 85 }
  ]
};

export const seatAvailabilityHandlers = [
  http.get(`${BASE_URL}/availability`, () => {
    return HttpResponse.json(PARTIAL_AVAILABILITY_SCENARIO, {
      headers: { 'Cache-Control': 'public, max-age=300' }
    });
  })
];
