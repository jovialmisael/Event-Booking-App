import { BookingState } from './types';

const STORAGE_KEY = 'ELITE_EVENT_BOOKING_V1';
const SCHEMA_VERSION = 1;

export const persistBookingState = (state: Partial<BookingState>): void => {
  try {
    const dataToSave = {
      ...state,
      version: SCHEMA_VERSION,
      updatedAt: new Date().toISOString()
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToSave));
  } catch (error) {
    console.error('Failed to persist booking state:', error);
    if (error instanceof DOMException && error.name === 'QuotaExceededError') {
      // Handle storage full - maybe clear old history or warn user
    }
  }
};

export const restoreBookingState = (): BookingState | null => {
  try {
    const serialized = localStorage.getItem(STORAGE_KEY);
    if (!serialized) return null;

    const data = JSON.parse(serialized);

    // Version Migration & Validation
    if (data.version !== SCHEMA_VERSION) {
      console.warn('Storage version mismatch. Clearing stale data.');
      localStorage.removeItem(STORAGE_KEY);
      return null;
    }

    // TTL Check: Clear if older than 24 hours
    const updatedAt = new Date(data.updatedAt).getTime();
    if (Date.now() - updatedAt > 24 * 60 * 60 * 1000) {
      localStorage.removeItem(STORAGE_KEY);
      return null;
    }

    return data as BookingState;
  } catch (error) {
    console.error('Failed to restore booking state:', error);
    return null;
  }
};

export const clearBookingState = (): void => {
  localStorage.removeItem(STORAGE_KEY);
};
