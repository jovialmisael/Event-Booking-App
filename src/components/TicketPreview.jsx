import React from 'react';
import { motion } from 'framer-motion';
import { QrCode, Sparkles } from 'lucide-react';

export default function TicketPreview({ bookingRef, eventDate, seats, totalPrice, anonymizeOptions = {} }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 0.8, type: 'spring', bounce: 0.2, duration: 0.8 }}
      className="relative w-full max-w-sm mx-auto group perspective-[1000px]"
    >
      <div className="absolute inset-0 bg-gradient-to-tr from-gold-500/20 via-violet-neon/10 to-transparent blur-xl pointer-events-none group-hover:blur-2xl transition-all duration-500" />
      
      <div className="relative glass-panel rounded-2xl overflow-hidden border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.5)] transform-style-3d group-hover:rotate-x-2 group-hover:-translate-y-2 transition-transform duration-500 text-left">
        {/* Holographic header */}
        <div className="h-32 bg-midnight-900 relative overflow-hidden flex items-center justify-center border-b border-white/10">
          <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(212,175,55,0.1)_50%,transparent_75%,transparent_100%)] bg-[length:250%_250%,100%_100%] animate-[shimmer_3s_linear_infinite]" />
          <div className="absolute inset-0 bg-gradient-to-br from-violet-neon/20 to-gold-400/20 mix-blend-overlay" />
          <div className="relative z-10 flex flex-col items-center">
            <Sparkles className="text-gold-400 w-8 h-8 mb-2" />
            <h3 className="font-serif text-2xl text-white tracking-widest uppercase">Elite Premiere</h3>
          </div>
        </div>

        {/* Ticket Details */}
        <div className="p-6 bg-gradient-to-b from-white/5 to-transparent backdrop-blur-md">
          <div className="flex justify-between items-start mb-6">
            <div>
              <p className="text-[10px] text-gray-400 uppercase tracking-[0.2em] mb-1">Date & Time</p>
              <p className="font-serif text-lg text-white">
                {eventDate && new Date(eventDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
              </p>
              <p className="text-sm text-gray-300">8:00 PM</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] text-gray-400 uppercase tracking-[0.2em] mb-1">Booking Ref</p>
              <p className="font-mono text-sm tracking-widest text-gold-400">
                {anonymizeOptions.hideRef ? 'CONFIRMED' : bookingRef}
              </p>
            </div>
          </div>

          <div className="mb-6">
            <p className="text-[10px] text-gray-400 uppercase tracking-[0.2em] mb-1">Seats ({seats?.length})</p>
            <div className="flex flex-wrap gap-2 text-white">
              {anonymizeOptions.hideSeats ? (
                <span className="text-sm font-medium bg-white/10 px-3 py-1 rounded border border-white/5">Reserved Seating</span>
              ) : (
                seats?.map(seat => (
                  <span key={seat.id} className="text-sm font-medium bg-white/10 px-2 py-1 rounded border border-white/5">
                    {seat.id} <span className="text-gray-500 text-xs ml-1 capitalize">{seat.tier}</span>
                  </span>
                ))
              )}
            </div>
          </div>

          <div className="flex items-end justify-between border-t border-white/10 pt-6">
            <div>
               <p className="text-[10px] text-gray-400 uppercase tracking-[0.2em] mb-1">Total</p>
               <p className="font-serif text-xl text-gold-400">
                 {anonymizeOptions.hidePrice ? '***' : `$${totalPrice?.toFixed(2)}`}
               </p>
            </div>
            <QrCode className="text-white/80 w-12 h-12" strokeWidth={1} />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
