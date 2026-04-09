import { 
  AvailableDatesResponse, 
  SeatAvailabilityResponse, 
  BookingRequest, 
  BookingConfirmation, 
  ApiError 
} from './types';

const BASE_URL = 'https://api.elite-premiere.com/v1';

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Enhanced fetch with retry logic and exponential backoff
 */
async function fetchWithRetry<T>(
  url: string, 
  options: RequestInit = {}, 
  retries = 2, 
  backoff = 500
): Promise<T> {
  try {
    // In a real app, this would be: 
    // const response = await fetch(`${BASE_URL}${url}`, options);
    
    // SIMULATED API BEHAVIOR for demonstration
    await sleep(800); // Network latency
    
    // Randomly fail to test retry logic (10% chance)
    if (Math.random() < 0.1) {
        throw new Error('SIMULATED_SERVER_ERROR');
    }

    // Mock responses based on URL
    if (url.includes('/dates')) {
        return { 
          dates: [
            { date: '2026-04-10', isAvailable: true },
            { date: '2026-04-11', isAvailable: false, reason: 'Sold Out' },
            { date: '2026-04-12', isAvailable: true },
          ] 
        } as any;
    }
    
    if (url.includes('/availability')) {
        return {
          bookedSeats: ['A1', 'A2', 'B5', 'B6', 'C10', 'C12'],
          pricingTiers: [
            { tier: 'VIP', price: 150 },
            { tier: 'REGULAR', price: 85 }
          ]
        } as any;
    }

    if (url.includes('/book')) {
        return { id: 'ELITE-CONF-' + Math.random().toString(36).substr(2, 9).toUpperCase(), status: 'confirmed', timestamp: Date.now() } as any;
    }

    throw new Error('Not Found');
  } catch (error: any) {
    if (retries > 0) {
      await sleep(backoff);
      return fetchWithRetry(url, options, retries - 1, backoff * 2);
    }
    
    const apiError: ApiError = {
      code: error.message === 'SIMULATED_SERVER_ERROR' ? 'SERVER_ERROR' : 'NETWORK_ERROR',
      message: 'Luxury systems are currently recalibrating. Please try again.',
      retryable: true
    };
    throw apiError;
  }
}

export const apiService = {
  getAvailableDates: async (month: string): Promise<AvailableDatesResponse> => {
    return fetchWithRetry<AvailableDatesResponse>(`/dates?month=${month}`);
  },

  getSeatAvailability: async (date: string): Promise<SeatAvailabilityResponse> => {
    return fetchWithRetry<SeatAvailabilityResponse>(`/availability?date=${date}`);
  },

  createBooking: async (payload: BookingRequest): Promise<BookingConfirmation> => {
    return fetchWithRetry<BookingConfirmation>(`/book`, {
      method: 'POST',
      body: JSON.stringify(payload)
    });
  }
};
