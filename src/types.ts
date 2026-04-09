export type SeatTier = 'VIP' | 'REGULAR';

export interface Seat {
  id: string;
  row: string;
  number: number;
  tier: SeatTier;
  price: number;
  isBooked: boolean;
}

export interface Booking {
  id: string;
  date: Date;
  seats: Seat[];
  totalPrice: number;
  timestamp: number;
}

export interface BookingState {
  selectedDate: string | null; // Serialized Date
  selectedSeats: Seat[];
  version: number;
}

export interface PricingBreakdown {
  subtotal: number;
  tax: number;
  total: number;
  itemized: {
    tier: SeatTier;
    count: number;
    price: number;
    subtotal: number;
  }[];
}

// API Related Types
export type ApiErrorCode = 'TIMEOUT' | 'NETWORK_ERROR' | 'VALIDATION_ERROR' | 'CONFLICT' | 'SERVER_ERROR';

export interface ApiError {
  code: ApiErrorCode;
  message: string;
  retryable: boolean;
}

export interface AvailableDatesResponse {
  dates: {
    date: string; // ISO date
    isAvailable: boolean;
    reason?: string;
  }[];
}

export interface SeatAvailabilityResponse {
  bookedSeats: string[];
  pricingTiers: {
    tier: SeatTier;
    price: number;
  }[];
}

export interface BookingRequest {
  date: string;
  seats: string[]; // seat IDs
}

export interface BookingConfirmation {
  id: string;
  status: 'confirmed' | 'pending';
  timestamp: number;
}
