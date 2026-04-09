import React, { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Calendar from './components/Calendar';
import SeatMap from './components/SeatMap';
import BookingSummary from './components/BookingSummary';
import ConfirmationScreen from './components/ConfirmationScreen';
import BookingHistory from './components/BookingHistory';
import { CalendarDays, History } from 'lucide-react';

export default function App() {
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [isClient, setIsClient] = useState(false);
  
  // New state
  const [currentBooking, setCurrentBooking] = useState(null); // The one being confirmed
  const [bookingHistory, setBookingHistory] = useState([]);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const savedState = localStorage.getItem('eliteBookingState');
    if (savedState) {
      const { savedDate, savedSeats } = JSON.parse(savedState);
      if (savedDate) setSelectedDate(new Date(savedDate));
      if (savedSeats) setSelectedSeats(savedSeats);
    }
    
    const savedHistory = localStorage.getItem('eliteBookingHistory');
    if (savedHistory) {
      setBookingHistory(JSON.parse(savedHistory));
    }
  }, []);

  useEffect(() => {
    if (isClient && !currentBooking) {
      localStorage.setItem('eliteBookingState', JSON.stringify({
        savedDate: selectedDate,
        savedSeats: selectedSeats
      }));
    }
  }, [selectedDate, selectedSeats, isClient, currentBooking]);

  const saveHistory = useCallback((newHistory) => {
    setBookingHistory(newHistory);
    localStorage.setItem('eliteBookingHistory', JSON.stringify(newHistory));
  }, []);

  const handleDateSelect = (date) => {
    setSelectedDate(date);
    setSelectedSeats([]); // reset seats when date changes
  };

  const generateBookingId = () => {
    return 'ELITE-' + Math.random().toString(36).substring(2, 8).toUpperCase();
  };

  const handleCheckout = () => {
    const totalPrice = selectedSeats.reduce((sum, seat) => sum + seat.price, 0);
    const newBooking = {
      id: generateBookingId(),
      date: selectedDate,
      seats: selectedSeats,
      totalPrice,
      timestamp: new Date().getTime()
    };
    
    // Save to history immediately
    const newHistory = [newBooking, ...bookingHistory];
    saveHistory(newHistory);
    
    // Set to current to trigger confirmation screen
    setCurrentBooking(newBooking);
    
    // Clear in-progress storage to prevent recovery of just-booked items
    localStorage.removeItem('eliteBookingState');
  };

  const handleReset = () => {
    setCurrentBooking(null);
    setSelectedDate(null);
    setSelectedSeats([]);
  };

  return (
    <div className="min-h-screen relative overflow-hidden flex flex-col pt-10 px-4 py-32 md:py-10">
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 bg-midnight-900">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-neon/10 rounded-full blur-[120px] mix-blend-screen opacity-50 pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-gold-500/10 rounded-full blur-[160px] mix-blend-screen opacity-30 pointer-events-none" />
      </div>

      <header className="max-w-6xl w-full mx-auto mb-10 flex flex-col md:flex-row items-center justify-between gap-6 z-10 relative">
        <div className="text-center md:text-left">
          <motion.h1 
            className="text-4xl md:text-5xl font-serif text-gold-400 mb-2"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Elite Event Premiere
          </motion.h1>
          <motion.p 
            className="text-gray-400 text-sm md:text-base relative inline-block"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Experience luxury and exclusivity unlike ever before.
          </motion.p>
        </div>
        
        <motion.button 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          onClick={() => setIsHistoryOpen(true)}
          className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/10 hover:border-gold-400/50 bg-white/5 hover:bg-gold-400/10 text-gray-300 hover:text-gold-400 transition-all font-medium text-sm"
        >
          <History className="w-4 h-4" />
          <span>My Events</span>
        </motion.button>
      </header>

      <main className="max-w-6xl w-full mx-auto flex-1 flex flex-col md:flex-row gap-6 lg:gap-10 items-start z-10 pb-20">
        <AnimatePresence mode="popLayout" initial={false}>
          {!selectedDate ? (
            <motion.div 
              key="calendar-full"
              layoutId="calendar-container"
              className="w-full max-w-md mx-auto origin-top"
              transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
            >
              <Calendar onSelect={handleDateSelect} selectedDate={selectedDate} />
            </motion.div>
          ) : (
            <motion.div
              layoutId="calendar-container"
              className="w-full md:w-80 shrink-0 origin-top"
              transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
            >
              <div className="glass-panel p-6 rounded-3xl sticky top-10 border border-white/10 bg-midnight-800/60 backdrop-blur-xl shadow-2xl">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-serif text-gold-400">Selected Date</h2>
                  <CalendarDays className="text-gray-400" size={20} />
                </div>
                <p className="text-2xl text-white font-serif mb-4">
                  {selectedDate.toLocaleDateString('en-US', { weekday: 'short', month: 'long', day: 'numeric' })}
                </p>
                <button 
                  onClick={() => handleDateSelect(null)}
                  className="text-xs font-semibold text-gray-500 hover:text-gold-400 transition-colors uppercase tracking-[0.2em]"
                >
                  Change Date
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {selectedDate && (
            <motion.div 
              key="seat-map"
              initial={{ opacity: 0, x: 10, filter: 'blur(10px)' }}
              animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, x: 10, filter: 'blur(10px)' }}
              transition={{ type: 'spring', bounce: 0, duration: 0.8, delay: 0.2 }}
              className="flex-1 w-full"
            >
              <SeatMap 
                selectedSeats={selectedSeats}
                setSelectedSeats={setSelectedSeats}
                selectedDate={selectedDate}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <AnimatePresence>
        {selectedDate && !currentBooking && (
          <BookingSummary 
            selectedSeats={selectedSeats} 
            selectedDate={selectedDate}
            onCheckout={handleCheckout}
          />
        )}
      </AnimatePresence>
      
      <AnimatePresence>
        {currentBooking && (
          <ConfirmationScreen 
            booking={currentBooking} 
            onReset={handleReset} 
          />
        )}
      </AnimatePresence>

      <BookingHistory 
        isOpen={isHistoryOpen} 
        onClose={() => setIsHistoryOpen(false)} 
        history={bookingHistory} 
      />
    </div>
  );
}
