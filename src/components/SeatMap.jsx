import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

// Mock data generation
const generateSeats = () => {
  const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
  const seatsPerRow = 12;
  const seats = [];

  rows.forEach((row, rowIndex) => {
    for (let i = 1; i <= seatsPerRow; i++) {
        const id = `${row}${i}`;
        let tier = 'regular';
        let price = 85;
        
        // Rows A-C center are VIP
        if (rowIndex < 3 && i >= 4 && i <= 9) {
            tier = 'vip';
            price = 150;
        }

        // Mock some booked seats randomly (seeded by name for consistency or completely random)
        const isBooked = Math.random() < 0.2; // 20% booked

        seats.push({
            id,
            row,
            number: i,
            tier,
            price,
            isBooked
        });
    }
  });

  return seats;
};

export const SEAT_DATA = generateSeats();

const Seat = ({ seat, isSelected, onClick }) => {
  const isVip = seat.tier === 'vip';

  return (
    <motion.button
      whileHover={!seat.isBooked ? { 
        scale: 1.2, 
        y: -4, 
        boxShadow: isVip ? "0 10px 25px -5px rgba(212, 175, 55, 0.4)" : "0 10px 25px -5px rgba(255, 255, 255, 0.2)",
        transition: { type: 'spring', stiffness: 400, damping: 10 }
      } : {}}
      whileTap={!seat.isBooked ? { scale: 0.9 } : {}}
      onClick={() => !seat.isBooked && onClick(seat)}
      disabled={seat.isBooked}
      className={`
        relative w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 rounded-t-lg rounded-b-sm border transition-colors duration-200
        flex items-center justify-center text-[10px] font-bold perspective-[1000px]
        ${seat.isBooked 
          ? 'bg-white/5 border-white/5 text-transparent cursor-not-allowed' 
          : isSelected
            ? 'bg-gold-500 border-gold-400 text-midnight-900 shadow-[0_0_15px_rgba(212,175,55,0.6)]'
            : isVip 
              ? 'bg-violet-neon/20 border-violet-neon/50 text-violet-neon hover:bg-violet-neon/30'
              : 'bg-white/10 border-white/20 text-gray-400 hover:bg-white/20'}
      `}
      style={{
        transformStyle: 'preserve-3d',
      }}
    >
      {isSelected && (
        <motion.div
           layoutId={`burst-${seat.id}`}
           initial={{ scale: 0.5, opacity: 1 }}
           animate={{ scale: 2, opacity: 0 }}
           transition={{ duration: 0.5, ease: "easeOut" }}
           className="absolute inset-0 bg-gold-400 rounded-full pointer-events-none"
        />
      )}
      <span className="relative z-10 hidden sm:block">{seat.id}</span>
      
      {/* Front lip of seat for 3D effect */}
      <div className={`
        absolute bottom-0 left-0 right-0 h-1 sm:h-1.5 rounded-b-sm
        ${seat.isBooked ? 'bg-white/10' : isSelected ? 'bg-gold-400' : isVip ? 'bg-violet-neon/40' : 'bg-white/20'}
      `} 
      style={{ transform: 'translateZ(2px) translateY(50%) rotateX(-45deg)', transformOrigin: 'top' }}
      />
    </motion.button>
  );
};

export default function SeatMap({ selectedSeats, setSelectedSeats, selectedDate }) {
  // Use useMemo to persist mock data across renders so seats don't randomly change booking state
  const mockSeats = useMemo(() => SEAT_DATA, []);

  const handleSeatClick = (seat) => {
    setSelectedSeats(prev => {
      if (prev.find(s => s.id === seat.id)) {
        return prev.filter(s => s.id !== seat.id);
      } else {
        return [...prev, seat];
      }
    });
  };

  const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];

  return (
    <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/10 bg-midnight-800/80 backdrop-blur-2xl shadow-2xl relative overflow-hidden flex flex-col items-center">
      
      {/* Holographic Stage */}
      <div className="w-full max-w-2xl relative h-16 sm:h-24 mb-12 flex items-center justify-center perspective-[1000px]">
        <div className="absolute top-0 w-3/4 h-full bg-gradient-to-b from-violet-neon/20 to-transparent rounded-t-full filter blur-xl transform rotateX(60deg)" />
        <div className="absolute top-1/2 w-4/5 h-1 sm:h-2 bg-gradient-to-r from-transparent via-gold-400/50 to-transparent shadow-[0_0_30px_rgba(212,175,55,0.8)]" />
        <span className="text-gold-400 font-serif tracking-[0.3em] uppercase text-xs sm:text-sm relative z-10 top-2 sm:top-6 opacity-80">Stage</span>
      </div>

      {/* Seat Grid */}
      <div className="flex flex-col gap-3 sm:gap-4 w-full overflow-x-auto pb-4 custom-scrollbar">
        <div className="min-w-max mx-auto px-4 flex flex-col gap-3 sm:gap-4">
            {rows.map(row => (
                <div key={row} className="flex items-center gap-4 sm:gap-6">
                    <span className="text-gray-500 font-serif w-4 sm:w-6 text-center text-sm sm:text-base">{row}</span>
                    <div className="flex gap-2 sm:gap-3">
                        {mockSeats.filter(s => s.row === row).map((seat, index) => {
                            // Add aisle gaps
                            const isAisle = index === 3 || index === 7;
                            return (
                                <React.Fragment key={seat.id}>
                                    <Seat 
                                        seat={seat} 
                                        isSelected={selectedSeats.some(s => s.id === seat.id)}
                                        onClick={handleSeatClick}
                                    />
                                    {isAisle && <div className="w-4 sm:w-6" />}
                                </React.Fragment>
                            );
                        })}
                    </div>
                </div>
            ))}
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 mt-12 bg-white/5 py-3 px-6 rounded-2xl border border-white/5">
        <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-t-sm bg-white/10 border border-white/20" />
            <span className="text-xs text-gray-400 uppercase tracking-wider">Regular ($85)</span>
        </div>
        <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-t-sm bg-violet-neon/20 border border-violet-neon/50 shadow-[0_0_8px_rgba(138,43,226,0.3)]" />
            <span className="text-xs text-gray-400 uppercase tracking-wider">VIP ($150)</span>
        </div>
        <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-t-sm bg-gold-500 border border-gold-400 shadow-[0_0_8px_rgba(212,175,55,0.4)]" />
            <span className="text-xs text-gray-400 uppercase tracking-wider">Selected</span>
        </div>
        <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-t-sm bg-white/5 border border-white/5" />
            <span className="text-xs text-gray-600 uppercase tracking-wider">Booked</span>
        </div>
      </div>
    </div>
  );
}
