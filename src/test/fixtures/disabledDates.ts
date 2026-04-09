import { AvailableDatesResponse } from '../../types';
import { http, HttpResponse } from 'msw';

const BASE_URL = 'https://api.elite-premiere.com/v1';

export const MAINTENANCE_BLOCK: AvailableDatesResponse = {
  dates: [
    { date: '2026-04-15', isAvailable: false, reason: 'MAINTENANCE' },
    { date: '2026-04-16', isAvailable: true }
  ]
};

export const SOLD_OUT_BLOCK: AvailableDatesResponse = {
  dates: [
    { date: '2026-04-20', isAvailable: false, reason: 'SOLD_OUT' }
  ]
};

export const PRIVATE_SESSION_BLOCK: AvailableDatesResponse = {
  dates: [
    { date: '2026-04-25', isAvailable: false, reason: 'STAFF_ONLY' }
  ]
};

export const disabledDateHandlers = [
  http.get(`${BASE_URL}/dates`, () => {
    return HttpResponse.json(MAINTENANCE_BLOCK, {
      headers: { 'Cache-Control': 'public, max-age=3600' }
    });
  })
];
