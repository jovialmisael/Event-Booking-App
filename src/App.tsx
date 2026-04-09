import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar } from './components/Calendar';
import { SeatMap } from './components/SeatMap';
import { BookingSummary } from './components/BookingSummary';
import { ErrorBoundary } from './components/ErrorBoundary';
import { useBookingState } from './useBookingState';
import { History, Sparkles } from 'lucide-react';

// We'll keep the original confirmation and history for now but adapt them
import ConfirmationScreen from './components/ConfirmationScreen';
import BookingHistory from './components/BookingHistory';

const App: React.FC = () => {
  const { 
    selectedDate, 
    setDate, 
    selectedSeats, 
    addSeat, 
    removeSeat, 
    bookedSeats, 
    pricingBreakdown,
    resetBooking,
    isLoading,
    isLoadingSeats,
    error,
    refreshAvailability
  } = useBookingState();

  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState<any>(null);

  const handleCheckout = () => {
    const booking = {
      id: `ELITE-${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
      date: selectedDate,
      seats: selectedSeats,
      totalPrice: pricingBreakdown.total,
      timestamp: Date.now()
    };
    
    // Save to actual history (optional: could be moved to useBookingState)
    const history = JSON.parse(localStorage.getItem('eliteBookingHistory') || '[]');
    localStorage.setItem('eliteBookingHistory', JSON.stringify([booking, ...history]));
    
    setConfirmedBooking(booking);
    resetBooking(); // This clears the current storage state
  };

  if (isLoading) return null;

  return (
    <ErrorBoundary>
      <div className="min-h-screen relative overflow-hidden flex flex-col pt-10 px-4">
        {/* Background Ambience */}
        <div className="absolute top-0 left-0 w-full h-full -z-10 bg-midnight-900">
          <div className="absolute top-[10%] left-[10%] w-[500px] h-[500px] bg-violet-neon/5 rounded-full blur-[150px] animate-pulse" />
          <div className="absolute bottom-[10%] right-[10%] w-[600px] h-[600px] bg-gold-400/5 rounded-full blur-[180px]" />
        </div>

        <header className="max-w-6xl w-full mx-auto mb-16 flex flex-col md:flex-row items-center justify-between gap-8 z-10">
          <div className="text-center md:text-left">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3 mb-2 justify-center md:justify-start"
            >
              <Sparkles className="text-gold-400 w-6 h-6" />
              <h1 className="text-4xl md:text-6xl font-serif text-gold-400">Elite Event Premiere</h1>
            </motion.div>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-gray-500 tracking-[0.3em] uppercase text-[10px] font-bold"
            >
              The Pinnacle of Exclusive Entertainment
            </motion.p>
          </div>
          
          <motion.button 
            whileHover={{ scale: 1.05, backgroundColor: 'rgba(212, 175, 55, 0.1)' }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsHistoryOpen(true)}
            className="flex items-center gap-3 px-6 py-3 rounded-2xl border border-white/10 bg-white/5 text-gray-300 hover:text-gold-400 transition-all font-bold text-xs tracking-widest uppercase"
          >
            <History className="w-4 h-4" />
            <span>Archive</span>
          </motion.button>
        </header>

        <main className="max-w-7xl w-full mx-auto flex-1 flex flex-col lg:flex-row gap-10 items-start z-10 pb-32">
          <AnimatePresence mode="popLayout">
            {!selectedDate ? (
              <motion.div 
                key="calendar-step"
                layoutId="content-container"
                className="w-full max-w-xl mx-auto"
              >
                <div className="text-center mb-10">
                  <h2 className="text-3xl font-serif text-white mb-3">Select Your Premiere Date</h2>
                  <p className="text-gray-500 text-sm">Every evening is a unique masterpiece. Choose yours.</p>
                </div>
                <Calendar 
                  selectedDate={selectedDate} 
                  onDateSelect={setDate} 
                />
              </motion.div>
            ) : (
              <div className="w-full flex flex-col lg:flex-row gap-10 animate-in fade-in slide-in-from-right-10 duration-700">
                <motion.div 
                  layoutId="content-container"
                  className="w-full lg:w-[400px] shrink-0"
                >
                  <div className="glass-panel p-8 rounded-[2rem] border border-white/10 bg-midnight-800/60 backdrop-blur-3xl sticky top-10">
                    <span className="text-[10px] text-gray-500 uppercase tracking-[0.2em] font-bold block mb-4">Selected Premiere</span>
                    <h3 className="text-3xl font-serif text-gold-400 mb-6">
                      {selectedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                    </h3>
                    <div className="flex flex-col gap-4 mb-8">
                       <div className="flex justify-between text-sm">
                          <span className="text-gray-500">Standard Seats</span>
                          <span className="text-white">{selectedSeats.filter(s => s.tier === 'REGULAR').length}</span>
                       </div>
                       <div className="flex justify-between text-sm">
                          <span className="text-violet-neon/80 font-medium">VIP Lounges</span>
                          <span className="text-white">{selectedSeats.filter(s => s.tier === 'VIP').length}</span>
                       </div>
                    </div>
                    <button 
                      onClick={() => setDate(null)}
                      className="w-full py-4 text-[10px] font-bold text-gray-400 hover:text-gold-400 transition-all uppercase tracking-[0.3em] border border-white/5 hover:border-gold-400/20 rounded-xl"
                    >
                      Change Date
                    </button>
                  </div>
                </motion.div>

                <div className="flex-1 w-full">
                  <SeatMap 
                    selectedSeats={selectedSeats}
                    onSeatClick={(seat) => {
                      if (selectedSeats.some(s => s.id === seat.id)) removeSeat(seat.id);
                      else addSeat(seat);
                    }}
                    bookedSeats={bookedSeats}
                    isLoading={isLoadingSeats}
                    error={error}
                  />
                </div>
              </div>
            )}
          </AnimatePresence>
        </main>

        <AnimatePresence>
          {selectedDate && (
            <BookingSummary 
              selectedSeats={selectedSeats}
              pricing={pricingBreakdown}
              onCheckout={handleCheckout}
              isValid={selectedSeats.length > 0}
            />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {confirmedBooking && (
            <ConfirmationScreen 
              booking={confirmedBooking} 
              onReset={() => setConfirmedBooking(null)} 
            />
          )}
        </AnimatePresence>

        <BookingHistory 
          isOpen={isHistoryOpen} 
          onClose={() => setIsHistoryOpen(false)} 
          history={[]} // Need to fetch from localstorage or move history to useBookingState
        />
      </div>
    </ErrorBoundary>
  );
};

export default App;
