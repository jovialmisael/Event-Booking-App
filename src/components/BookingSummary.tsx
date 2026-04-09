import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import { Seat, PricingBreakdown } from '../types';

interface BookingSummaryProps {
  selectedSeats: Seat[];
  pricing: PricingBreakdown;
  onCheckout: () => void;
  isValid: boolean;
}

const RollingNumber = ({ value }: { value: number }) => {
  const digits = Math.floor(value).toString().split('');
  return (
    <div className="flex overflow-hidden h-[1.1em] font-serif text-3xl text-gold-400">
      <AnimatePresence mode="popLayout" initial={false}>
        {digits.map((d, i) => (
          <motion.span
            key={`${digits.length - i}-${d}`}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          >
            {d}
          </motion.span>
        ))}
      </AnimatePresence>
    </div>
  );
};

export const BookingSummary: React.FC<BookingSummaryProps> = ({ selectedSeats, pricing, onCheckout, isValid }) => {
  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 100, opacity: 0 }}
      className="fixed bottom-0 left-0 w-full z-50 p-6 pointer-events-none"
    >
      <div className="max-w-5xl mx-auto glass-panel bg-midnight-900/90 backdrop-blur-3xl border border-white/10 rounded-3xl p-6 sm:p-8 shadow-[0_-20px_50px_rgba(0,0,0,0.6)] pointer-events-auto flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
        {/* Decorative Top Line */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 h-[2px] bg-gradient-to-r from-transparent via-gold-400/40 to-transparent" />

        <div className="flex items-center gap-6 w-full md:w-auto">
          <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
            <ShoppingBag className="text-gold-400 w-7 h-7" />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] text-gray-400 uppercase tracking-[0.2em] font-bold mb-1">Current Selection</span>
            <div className="flex items-baseline gap-3">
              <span className="text-xl text-white font-medium">
                {selectedSeats.length} {selectedSeats.length === 1 ? 'Elite Seat' : 'Elite Seats'}
              </span>
              <div className="h-4 w-[1px] bg-white/10 hidden sm:block" />
              <div className="hidden sm:flex gap-2">
                {pricing.itemized.map(tier => (
                  <span key={tier.tier} className="text-xs text-gray-500 font-medium">
                    {tier.count} {tier.tier}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between md:justify-end gap-10 w-full md:w-auto border-t md:border-t-0 border-white/5 pt-6 md:pt-0">
          <div className="flex flex-col items-start md:items-end">
             <span className="text-[10px] text-gray-400 uppercase tracking-[0.2em] font-bold mb-1">Estimated Total</span>
             <div className="flex items-baseline gap-1">
                <span className="text-gold-400 font-serif text-xl opacity-70 mb-1">$</span>
                <RollingNumber value={pricing.total} />
             </div>
          </div>

          <motion.button
            whileHover={isValid ? { scale: 1.05, boxShadow: '0 0 30px rgba(212,175,55,0.3)' } : {}}
            whileTap={isValid ? { scale: 0.95 } : {}}
            onClick={onCheckout}
            disabled={!isValid}
            className={`
              flex items-center gap-3 px-10 py-5 rounded-2xl font-bold tracking-widest uppercase text-xs transition-all
              ${isValid 
                ? 'bg-gold-400 text-midnight-900' 
                : 'bg-white/5 text-gray-600 cursor-not-allowed opacity-50'}
            `}
          >
            <span>Proceed to Checkout</span>
            <ArrowRight size={18} />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};
