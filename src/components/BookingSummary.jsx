import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Ticket } from 'lucide-react';

const RollingDigit = ({ value, placement }) => {
  return (
    <div className="relative inline-flex items-center justify-center overflow-hidden h-[1.2em] w-[0.6em] mx-[0.02em] font-serif text-gold-400">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={`${placement}-${value}`}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0, position: 'absolute' }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="absolute"
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </div>
  );
};

const RollingPrice = ({ price }) => {
  const priceString = Math.floor(price).toString();
  const chars = priceString.split('');

  return (
    <div className="flex text-3xl font-serif">
      <span className="text-gold-400 mr-1">$</span>
      <div className="flex">
        <AnimatePresence mode="popLayout">
          {chars.map((char, index) => {
            // we use index from right so digit places are stable
            const placement = chars.length - index;
            return <RollingDigit key={`col-${placement}`} value={char} placement={placement} />;
          })}
        </AnimatePresence>
      </div>
    </div>
  );
};


export default function BookingSummary({ selectedSeats, selectedDate, onCheckout }) {
  const totalPrice = useMemo(() => {
    return selectedSeats.reduce((sum, seat) => sum + seat.price, 0);
  }, [selectedSeats]);

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 100, opacity: 0 }}
      transition={{ type: 'spring', bounce: 0, duration: 0.6 }}
      className="fixed bottom-0 left-0 w-full z-50 p-4 sm:p-6 pb-6 sm:pb-8 pointer-events-none"
    >
      <div className="max-w-4xl mx-auto glass-panel bg-midnight-900/90 backdrop-blur-2xl border border-white/10 rounded-2xl p-4 sm:p-6 shadow-[0_-10px_40px_rgba(0,0,0,0.5)] flex flex-col sm:flex-row items-center justify-between gap-4 pointer-events-auto relative overflow-hidden">
        {/* Subtle glow inside bar */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-gold-400/50 to-transparent" />

        <div className="flex items-center gap-4 sm:gap-6 w-full sm:w-auto">
          <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
            <Ticket className="text-gold-400 w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">Your Selection</p>
            <div className="flex items-baseline gap-2">
              <span className="text-white font-medium">
                {selectedSeats.length > 0 ? `${selectedSeats.length} Seat${selectedSeats.length > 1 ? 's' : ''}` : 'No seats selected'}
              </span>
              {selectedSeats.length > 0 && (
                <span className="text-sm text-gray-500 hidden sm:inline">
                  ({selectedSeats.map(s => s.id).join(', ')})
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-6 sm:gap-10 w-full sm:w-auto">
          <div className="flex flex-col items-start sm:items-end">
            <span className="text-xs text-gray-400 uppercase tracking-widest mb-1">Total Price</span>
            <RollingPrice price={totalPrice} />
          </div>
          
          <motion.button
            onClick={onCheckout}
            whileHover={selectedSeats.length > 0 ? { scale: 1.05 } : {}}
            whileTap={selectedSeats.length > 0 ? { scale: 0.95 } : {}}
            className={`
              flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-medium tracking-wide transition-all
              ${selectedSeats.length > 0 
                ? 'bg-gold-500 text-midnight-900 hover:bg-gold-400 shadow-[0_0_20px_rgba(212,175,55,0.4)]' 
                : 'bg-white/10 text-gray-400 cursor-not-allowed'}
            `}
            disabled={selectedSeats.length === 0}
          >
            <span>Checkout</span>
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
