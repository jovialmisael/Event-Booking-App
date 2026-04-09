import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Seat } from '../types';

interface SeatMapProps {
  selectedSeats: Seat[];
  onSeatClick: (seat: Seat) => void;
  bookedSeats: string[];
  isLoading?: boolean;
  error?: { code: string; message: string } | null;
}

const ROWS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
const COLS = 12;

export const SeatMap: React.FC<SeatMapProps> = ({ selectedSeats, onSeatClick, bookedSeats }) => {
  const seats = useMemo(() => {
    const arr: Seat[] = [];
    ROWS.forEach((row, rIdx) => {
      for (let i = 1; i <= COLS; i++) {
        const id = `${row}${i}`;
        const isVip = rIdx < 3 && i >= 4 && i <= 9;
        arr.push({
          id,
          row,
          number: i,
          tier: isVip ? 'VIP' : 'REGULAR',
          price: isVip ? 150 : 85,
          isBooked: bookedSeats.includes(id)
        });
      }
    });
    return arr;
  }, [bookedSeats]);

  if (isLoading) {
    return (
      <div className="glass-panel p-8 sm:p-12 rounded-[2.5rem] border border-white/10 bg-midnight-800/80 backdrop-blur-3xl shadow-2xl relative overflow-hidden flex flex-col items-center">
        <div className="w-full max-w-2xl relative h-20 mb-16 flex items-center justify-center">
           <div className="w-48 h-2 bg-white/5 rounded-full animate-pulse" />
        </div>
        <div className="flex flex-col gap-4 w-full">
          {ROWS.map(row => (
            <div key={row} className="flex items-center gap-6 justify-center">
              <div className="w-4 h-4 bg-white/5 rounded animate-pulse" />
              <div className="flex gap-2.5">
                {[...Array(12)].map((_, i) => (
                  <div key={i} className="w-8 h-8 sm:w-10 sm:h-10 rounded-t-xl bg-white/5 animate-pulse" 
                       style={{ animationDelay: `${i * 0.05}s` }} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
      animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
      className="glass-panel p-8 sm:p-12 rounded-[2.5rem] border border-white/10 bg-midnight-800/80 backdrop-blur-3xl shadow-2xl relative overflow-hidden flex flex-col items-center"
    >
      <AnimatePresence>
        {error && (
          <motion.div 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            className="absolute top-4 left-1/2 -translate-x-1/2 z-50 bg-red-500/10 border border-red-500/30 text-red-500 px-6 py-3 rounded-full text-xs font-medium backdrop-blur-md"
          >
            {error.message}
          </motion.div>
        )}
      </AnimatePresence>
      {/* Holographic Stage */}
      <div className="w-full max-w-2xl relative h-20 mb-16 flex items-center justify-center perspective-[1000px]">
        <div className="absolute top-0 w-3/4 h-full bg-gradient-to-b from-violet-neon/30 to-transparent rounded-t-[100%] filter blur-2xl transform rotateX(60deg) opacity-50" />
        <div className="absolute top-1/2 w-full h-[2px] bg-gradient-to-r from-transparent via-gold-400/60 to-transparent shadow-[0_0_40px_rgba(212,175,55,0.7)]" />
        <span className="text-gold-400 font-serif tracking-[0.5em] uppercase text-xs relative z-10 top-8 opacity-60">Architectural Stage</span>
      </div>

      {/* Grid */}
      <div className="flex flex-col gap-4 w-full overflow-x-auto pb-6 custom-scrollbar">
        <div className="min-w-max mx-auto flex flex-col gap-4 px-4">
          {ROWS.map(row => (
            <div key={row} className="flex items-center gap-6">
              <span className="text-gray-600 font-serif w-6 text-center text-sm font-bold">{row}</span>
              <div className="flex gap-2.5">
                {seats.filter(s => s.row === row).map((seat, idx) => {
                  const isSelected = selectedSeats.some(s => s.id === seat.id);
                  const isAisle = idx === 3 || idx === 7;
                  
                  return (
                    <React.Fragment key={seat.id}>
                      <motion.button
                        whileHover={!seat.isBooked ? { scale: 1.25, y: -5, z: 20 } : {}}
                        whileTap={!seat.isBooked ? { scale: 0.9 } : {}}
                        onClick={() => !seat.isBooked && onSeatClick(seat)}
                        disabled={seat.isBooked}
                        className={`
                          relative w-8 h-8 sm:w-10 sm:h-10 rounded-t-xl rounded-b-sm border transition-all duration-300
                          flex items-center justify-center text-[10px] font-bold
                          ${seat.isBooked 
                            ? 'bg-white/5 border-white/5 text-transparent cursor-not-allowed' 
                            : isSelected
                              ? 'bg-gold-400 border-gold-300 text-midnight-900 shadow-[0_0_25px_rgba(212,175,55,0.6)]'
                              : seat.tier === 'VIP'
                                ? 'bg-violet-neon/10 border-violet-neon/40 text-violet-neon/80 hover:bg-violet-neon/20'
                                : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'}
                        `}
                      >
                        <AnimatePresence>
                          {isSelected && (
                            <motion.div
                              initial={{ scale: 0, opacity: 0 }}
                              animate={{ scale: 1.5, opacity: 0 }}
                              exit={{ opacity: 0 }}
                              className="absolute inset-0 bg-gold-400 rounded-full blur-sm"
                            />
                          )}
                        </AnimatePresence>
                        <span className="relative z-10 hidden sm:block">{seat.number}</span>
                      </motion.button>
                      {isAisle && <div className="w-6" />}
                    </React.Fragment>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center justify-center gap-8 mt-12 px-8 py-4 bg-white/5 rounded-2xl border border-white/5">
        {[
          { color: 'bg-white/10 border-white/20', label: 'Regular ($85)' },
          { color: 'bg-violet-neon/20 border-violet-neon/50', label: 'VIP ($150)' },
          { color: 'bg-gold-400 border-gold-400', label: 'Selected' },
          { color: 'bg-white/5 border-white/5', label: 'Unavailable' }
        ].map((item, i) => (
          <div key={i} className="flex items-center gap-3">
             <div className={`w-4 h-4 rounded-t-sm ${item.color}`} />
             <span className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold">{item.label}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
};
