import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { Seat, BookingState, PricingBreakdown, ApiError } from './types';
import { persistBookingState, restoreBookingState, clearBookingState } from './storageUtils';
import { apiService } from './apiService';

export const useBookingState = () => {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedSeats, setSelectedSeats] = useState<Seat[]>([]);
  const [bookedSeats, setBookedSeats] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingSeats, setIsLoadingSeats] = useState(false);
  const [error, setError] = useState<ApiError | null>(null);
  
  const pollingRef = useRef<NodeJS.Timeout | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  // Initial Hydration from Storage
  useEffect(() => {
    const saved = restoreBookingState();
    if (saved) {
      if (saved.selectedDate) setSelectedDate(new Date(saved.selectedDate));
      setSelectedSeats(saved.selectedSeats || []);
    }
    
    // Initial fetch for dates
    fetchDates();
    setIsLoading(false);

    return () => {
      stopPolling();
      abortControllerRef.current?.abort();
    };
  }, []);

  const fetchDates = async () => {
    try {
      await apiService.getAvailableDates(new Date().toISOString().substring(0, 7));
    } catch (err: any) {
      setError(err as ApiError);
    }
  };

  const fetchAvailability = useCallback(async (date: Date) => {
    setIsLoadingSeats(true);
    setError(null);
    try {
      const response = await apiService.getSeatAvailability(date.toISOString().split('T')[0]);
      
      // Check if any currently selected seats became booked by others
      const newlyBooked = response.bookedSeats.filter(id => 
        selectedSeats.some(s => s.id === id)
      );
      
      if (newlyBooked.length > 0) {
        setSelectedSeats(prev => prev.filter(s => !response.bookedSeats.includes(s.id)));
        setError({
          code: 'CONFLICT',
          message: `Some of your selected seats (${newlyBooked.join(', ')}) were just reserved by another guest.`,
          retryable: false
        });
      }

      setBookedSeats(response.bookedSeats);
    } catch (err: any) {
      setError(err as ApiError);
    } finally {
      setIsLoadingSeats(false);
    }
  }, [selectedSeats]);

  // Polling Logic
  const startPolling = useCallback((date: Date) => {
    stopPolling();
    pollingRef.current = setInterval(() => {
      fetchAvailability(date);
    }, 10000); // 10s intervals
  }, [fetchAvailability]);

  const stopPolling = useCallback(() => {
    if (pollingRef.current) {
      clearInterval(pollingRef.current);
      pollingRef.current = null;
    }
  }, []);

  // Effect to trigger fetch and polling when date changes
  useEffect(() => {
    if (selectedDate) {
      fetchAvailability(selectedDate);
      startPolling(selectedDate);
    } else {
      stopPolling();
      setBookedSeats([]);
    }
  }, [selectedDate, fetchAvailability, startPolling, stopPolling]);

  // Sync with Storage
  useEffect(() => {
    if (!isLoading) {
      persistBookingState({
        selectedDate: selectedDate?.toISOString() || null,
        selectedSeats
      });
    }
  }, [selectedDate, selectedSeats, isLoading]);

  const setDate = useCallback((date: Date | null) => {
    setSelectedDate(date);
    if (date === null) {
      setSelectedSeats([]);
    }
  }, []);

  const addSeat = useCallback((seat: Seat) => {
    setSelectedSeats((prev) => [...prev, seat]);
  }, []);

  const removeSeat = useCallback((seatId: string) => {
    setSelectedSeats((prev) => prev.filter((s) => s.id !== seatId));
  }, []);

  const resetBooking = useCallback(() => {
    setSelectedDate(null);
    setSelectedSeats([]);
    clearBookingState();
  }, []);

  const pricingBreakdown = useMemo((): PricingBreakdown => {
    const subtotal = selectedSeats.reduce((sum, s) => sum + s.price, 0);
    const tax = subtotal * 0.08;
    const items: Record<string, { count: number; subtotal: number; price: number }> = {};
    
    selectedSeats.forEach(s => {
      if (!items[s.tier]) items[s.tier] = { count: 0, subtotal: 0, price: s.price };
      items[s.tier].count++;
      items[s.tier].subtotal += s.price;
    });

    return {
      subtotal,
      tax,
      total: subtotal + tax,
      itemized: Object.entries(items).map(([tier, data]) => ({ tier: tier as any, ...data }))
    };
  }, [selectedSeats]);

  return {
    selectedDate,
    selectedSeats,
    bookedSeats,
    isLoading,
    isLoadingSeats,
    error,
    setDate,
    addSeat,
    removeSeat,
    resetBooking,
    pricingBreakdown,
    totalPrice: pricingBreakdown.total,
    refreshAvailability: () => selectedDate && fetchAvailability(selectedDate)
  };
};
