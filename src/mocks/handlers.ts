import { http, HttpResponse } from 'msw';
import { fixtures } from './fixtures';

const BASE_URL = 'https://api.elite-premiere.com/v1';

export const handlers = [
  http.get(`${BASE_URL}/dates`, () => {
    return HttpResponse.json(fixtures.dates.success);
  }),

  http.get(`${BASE_URL}/availability`, ({ request }) => {
    const url = new URL(request.url);
    const date = url.searchParams.get('date');
    
    if (date === '2026-04-11') {
        return HttpResponse.json(fixtures.availability.noneAvailable);
    }
    
    return HttpResponse.json(fixtures.availability.success);
  }),

  http.post(`${BASE_URL}/book`, async ({ request }) => {
    const payload = await request.json() as any;
    
    if (!payload.date || !payload.seats || payload.seats.length === 0) {
        return new HttpResponse(null, { status: 400 });
    }
    
    return HttpResponse.json(fixtures.confirmation.success);
  }),
];
