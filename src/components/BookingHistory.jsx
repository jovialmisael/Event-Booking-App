import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CalendarDays, Ticket, Shield, Trophy, Star, Crown, Zap, Flame, Gift, Sparkles, Gem } from 'lucide-react';

const BADGE_DATA = [
  { id: 1, name: "Social Catalyst", desc: "First share completed", icon: Zap, unlocked: true, date: "Apr 2, 2026", type: "core" },
  { id: 2, name: "Event Ambassador", desc: "3 shares in a month", icon: Shield, unlocked: false, progress: "1/3", type: "core" },
  { id: 3, name: "Share Streak", desc: "Consecutive bookings shared", icon: Flame, unlocked: false, progress: "1/2", type: "core" },
  { id: 4, name: "Referral Champion", desc: "1 successful referral booking", icon: Crown, unlocked: false, progress: "0/1", type: "core" },
  { id: 5, name: "Spring Soirée Insider", desc: "Book & Share in Spring", icon: Star, unlocked: true, date: "Apr 8, 2026", type: "seasonal" },
  { id: 6, name: "Platinum Vault", desc: "5+ bookings with sustained sharing", icon: Trophy, unlocked: false, progress: "1/5", type: "loyalty" }
];

const SilverAscensionCinematic = ({ onComplete }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] bg-midnight-900 flex flex-col items-center justify-center p-6 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-tr from-violet-neon/20 via-midnight-900 to-midnight-900 opacity-60" />
      
      {/* Falling Particle / Crystallization Effect */}
      <motion.div 
        initial={{ y: -500, scale: 0, opacity: 0 }}
        animate={{ y: 0, scale: 1, opacity: 1 }}
        transition={{ type: 'spring', bounce: 0.6, duration: 1.5 }}
        className="relative z-10 w-40 h-40 rounded-full bg-gradient-to-tr from-white/10 to-transparent border border-white/20 backdrop-blur-md flex items-center justify-center shadow-[0_0_80px_rgba(138,43,226,0.3)] mb-8 before:absolute before:inset-0 before:rounded-full before:bg-violet-neon/10 before:animate-pulse"
      >
        <Shield className="w-16 h-16 text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.8)]" />
      </motion.div>

      <motion.h2 
        initial={{ y: 20, opacity: 0, filter: 'blur(10px)' }}
        animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
        transition={{ delay: 1, duration: 1 }}
        className="font-serif text-3xl md:text-5xl text-white tracking-widest text-center mb-6 relative z-10 uppercase"
      >
        Silver Ascension
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="text-gray-400 text-lg md:text-xl text-center max-w-lg mb-12 relative z-10"
      >
        Your influence crystallizes into rank. You have successfully unlocked Silver tier privileges and exclusive aesthetic markers.
      </motion.p>

      <motion.button
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 3, duration: 0.5 }}
        onClick={onComplete}
        className="relative z-10 px-8 py-3 bg-white/10 hover:bg-white/20 border border-white/20 text-white uppercase tracking-[0.2em] text-sm rounded-full transition-colors backdrop-blur-md group overflow-hidden"
      >
        <span className="relative z-10">Step Into The Atelier</span>
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-[150%] skew-x-[-45deg] group-hover:animate-[shimmer_2s_infinite]" />
      </motion.button>
    </motion.div>
  );
};

export default function BookingHistory({ isOpen, onClose, history }) {
  const [activeTab, setActiveTab] = useState('portfolio');
  const [showRitual, setShowRitual] = useState(false);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-midnight-900/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ x: '100%', opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0 }}
            transition={{ type: 'spring', bounce: 0, duration: 0.5 }}
            className="fixed inset-y-0 right-0 z-50 w-full max-w-lg bg-midnight-800 border-l border-white/10 shadow-2xl flex flex-col"
          >
            <div className="flex flex-col p-6 border-b border-white/5 bg-midnight-900/50">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-serif text-white">Your Sanctuary</h2>
                <button 
                  onClick={onClose}
                  className="p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-full transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex gap-4 overflow-x-auto custom-scrollbar pb-2">
                <button 
                  onClick={() => setActiveTab('portfolio')}
                  className={`text-sm tracking-widest uppercase transition-colors shrink-0 ${activeTab === 'portfolio' ? 'text-gold-400 font-bold border-b-2 border-gold-400 pb-1' : 'text-gray-500 hover:text-white pb-1'}`}
                >
                  Portfolio
                </button>
                <button 
                  onClick={() => setActiveTab('status')}
                  className={`text-sm tracking-widest uppercase transition-colors shrink-0 ${activeTab === 'status' ? 'text-gold-400 font-bold border-b-2 border-gold-400 pb-1' : 'text-gray-500 hover:text-white pb-1'}`}
                >
                  Elite Status
                </button>
                <button 
                  onClick={() => setActiveTab('benefits')}
                  className={`text-sm tracking-widest uppercase transition-colors shrink-0 ${activeTab === 'benefits' ? 'text-gold-400 font-bold border-b-2 border-gold-400 pb-1' : 'text-gray-500 hover:text-white pb-1'}`}
                >
                  Privileges
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
              
              {/* PORTFOLIO TAB */}
              {activeTab === 'portfolio' && (
                history.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center text-gray-500 opacity-50">
                    <Ticket className="w-16 h-16 mb-4" />
                    <p>Your event portfolio is currently empty.</p>
                  </div>
                ) : (
                  history.map((booking, idx) => (
                    <motion.div 
                      key={booking.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="glass-panel p-5 rounded-2xl border border-white/5 hover:border-gold-400/30 transition-colors group relative overflow-hidden"
                    >
                      <div className="absolute top-0 right-0 w-24 h-24 bg-gold-400/5 rounded-full blur-2xl transform translate-x-1/2 -translate-y-1/2 group-hover:bg-gold-400/10 transition-colors" />
                      
                      <div className="flex justify-between items-start mb-3 relative z-10">
                        <div>
                          <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Booking Ref: <span className="text-gold-400">{booking.id}</span></p>
                          <h4 className="text-white font-serif text-lg">Elite Premiere</h4>
                        </div>
                        <div className="text-right">
                          <p className="text-gold-400 font-serif text-lg">${booking.totalPrice.toFixed(2)}</p>
                        </div>
                      </div>
                      
                      <div className="flex flex-wrap gap-4 text-sm text-gray-300 relative z-10">
                        <div className="flex items-center gap-1.5 bg-white/5 px-2.5 py-1 rounded-md">
                          <CalendarDays className="w-4 h-4 text-violet-neon" />
                          <span>{new Date(booking.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                        </div>
                        <div className="flex items-center gap-1.5 bg-white/5 px-2.5 py-1 rounded-md">
                          <Ticket className="w-4 h-4 text-gold-400" />
                          <span>{booking.seats.length} Seat{booking.seats.length !== 1 ? 's' : ''}</span>
                        </div>
                      </div>
                    </motion.div>
                  ))
                )
              )}

              {/* STATUS TAB */}
              {activeTab === 'status' && (
                <div className="space-y-8 animate-fade-in relative">
                  
                  {/* Status Overview */}
                  <div className="text-center pb-6 border-b border-white/10 relative overflow-hidden">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-gold-500/10 rounded-full blur-xl pointer-events-none" />
                    <div className="relative w-20 h-20 mx-auto rounded-full bg-gradient-to-tr from-gold-500/20 to-violet-neon/20 border border-gold-400/50 flex items-center justify-center shadow-[0_0_30px_rgba(212,175,55,0.2)] mb-4">
                      <Shield className="w-10 h-10 text-gold-400" />
                    </div>
                    <h3 className="text-2xl font-serif text-white mb-1">Bronze Tier</h3>
                    <p className="text-sm text-gray-400 mb-4">2/6 Badges Unlocked</p>
                    
                    {/* Progress Bar */}
                    <div className="w-full max-w-xs mx-auto">
                      <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                         <motion.div initial={{ width: 0 }} animate={{ width: '33%' }} className="h-full bg-gradient-to-r from-violet-neon to-gold-400" />
                      </div>
                      <div className="flex justify-between items-center mt-2">
                        <p className="text-[10px] text-gray-500 uppercase tracking-widest">4 Badges to Silver</p>
                        <button 
                          onClick={() => setShowRitual(true)} 
                          className="text-[10px] bg-violet-neon/20 hover:bg-violet-neon/40 text-violet-neon px-2 py-1 rounded border border-violet-neon/30 transition-colors uppercase tracking-widest"
                        >
                          Simulate Ascension
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Badge Gallery */}
                  <div>
                    <h4 className="text-sm text-gray-400 uppercase tracking-widest mb-4">The Vault</h4>
                    <div className="grid grid-cols-2 gap-4">
                      {BADGE_DATA.map((badge, idx) => {
                        const Icon = badge.icon;
                        return (
                          <motion.div 
                            key={badge.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: idx * 0.1 }}
                            className={`
                              relative rounded-2xl p-4 flex flex-col items-center text-center transition-all group overflow-hidden
                              ${badge.unlocked 
                                ? 'bg-white/5 border border-white/10 hover:border-gold-400/50 hover:bg-white/10 cursor-pointer shadow-[0_4px_20px_rgba(0,0,0,0.5)]' 
                                : 'bg-midnight-900 border border-white/5 cursor-not-allowed opacity-60'}
                            `}
                          >
                            {badge.unlocked && (
                              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent -translate-x-[150%] skew-x-[-45deg] group-hover:animate-[shimmer_2s_infinite]" />
                            )}
                            
                            <div className={`
                              w-14 h-14 rounded-full flex items-center justify-center mb-3 relative z-10
                              ${badge.unlocked ? 'bg-gradient-to-br from-gold-500/20 to-violet-neon/20 border border-gold-400/50 text-gold-400' : 'bg-white/5 border border-white/10 text-gray-600'}
                            `}>
                              <Icon className="w-6 h-6" />
                              {badge.unlocked && <div className="absolute inset-0 rounded-full shadow-[0_0_15px_rgba(212,175,55,0.4)]" />}
                            </div>
                            
                            <h5 className={`font-serif text-sm mb-1 ${badge.unlocked ? 'text-white' : 'text-gray-500'}`}>{badge.name}</h5>
                            <p className="text-[10px] text-gray-400 leading-tight">
                              {badge.unlocked ? badge.desc : `Progress: ${badge.progress}`}
                            </p>
                            {badge.unlocked && <span className="text-[9px] text-gold-400/80 mt-2 uppercase tracking-wide">{badge.date}</span>}
                          </motion.div>
                        )
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* BENEFITS TIMELINE & REDEMPTION TAB */}
              {activeTab === 'benefits' && (
                <div className="space-y-8 animate-fade-in">
                  
                  {/* Point Economy Header */}
                  <div className="flex items-center justify-between p-5 bg-gradient-to-r from-gold-500/10 to-violet-neon/10 border border-gold-400/30 rounded-2xl">
                    <div>
                      <p className="text-[10px] text-gold-400 uppercase tracking-[0.2em] mb-1">Status Balance</p>
                      <div className="flex items-baseline gap-2">
                         <span className="font-serif text-4xl text-white">450</span>
                         <span className="text-gray-400 text-sm">Pts</span>
                      </div>
                    </div>
                    <Gem className="w-10 h-10 text-gold-400 opacity-80" />
                  </div>

                  {/* Cosmetic Enhancements */}
                  <div>
                    <h4 className="text-sm text-gray-400 uppercase tracking-widest mb-4">The Atelier (Cosmetics)</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-4 glass-panel border border-white/10 rounded-xl relative overflow-hidden group">
                         <div className="flex items-center gap-4 relative z-10">
                           <div className="w-10 h-10 rounded border border-white/20 bg-white/5 flex items-center justify-center">
                             <div className="w-6 h-6 border-2 border-gold-400 border-dashed animate-spin-slow" />
                           </div>
                           <div>
                             <h5 className="text-white text-sm">Gold Inlay Badge Frame</h5>
                             <p className="text-xs text-gray-400">Radiate authority in the directory.</p>
                           </div>
                         </div>
                         <button className="relative z-10 flex items-center gap-1.5 px-3 py-1.5 rounded bg-white/5 hover:bg-gold-500/20 hover:text-gold-400 border border-white/10 text-xs text-gray-300 transition-colors">
                           <span>300 Pts</span>
                         </button>
                      </div>

                      <div className="flex items-center justify-between p-4 glass-panel border border-white/10 rounded-xl relative overflow-hidden group opacity-60">
                         <div className="flex items-center gap-4 relative z-10">
                           <div className="w-10 h-10 rounded border border-white/20 bg-white/5 flex items-center justify-center relative">
                             <Sparkles className="w-5 h-5 text-violet-neon absolute" />
                           </div>
                           <div>
                             <h5 className="text-white text-sm">Floating Particles</h5>
                             <p className="text-xs text-gray-400">Animated profile ambience.</p>
                           </div>
                         </div>
                         <button className="relative z-10 flex items-center gap-1.5 px-3 py-1.5 rounded bg-white/5 border border-white/10 text-xs text-gray-500 cursor-not-allowed">
                           <span>800 Pts</span>
                         </button>
                      </div>
                    </div>
                  </div>

                  {/* Experiential Perks */}
                  <div>
                    <h4 className="text-sm text-gray-400 uppercase tracking-widest mb-4">Exclusives & Redemptions</h4>
                    
                    <div className="relative p-6 bg-midnight-900 border border-gold-400/20 rounded-2xl mb-4 overflow-hidden">
                       <div className="absolute top-0 right-0 p-4 opacity-10">
                         <Crown className="w-24 h-24 text-gold-400" />
                       </div>
                       <h5 className="text-gold-400 font-serif text-xl mb-2 relative z-10">15% Concierge Discount</h5>
                       <p className="text-sm text-gray-400 mb-6 relative z-10">Apply automatically at your next high-tier event checkout. Good for any seasonal premiere.</p>
                       <div className="flex items-center justify-between relative z-10">
                         <span className="text-xs text-gray-500 uppercase tracking-widest">Single Use</span>
                         <button className="px-5 py-2 bg-gold-400 text-midnight-900 font-bold text-xs uppercase tracking-widest rounded-lg hover:bg-white transition-colors">
                           Redeem - 1,000 Pts
                         </button>
                       </div>
                    </div>

                    <div className="relative p-6 bg-midnight-900 border border-violet-neon/20 rounded-2xl overflow-hidden">
                       <div className="absolute top-0 right-0 p-4 opacity-10">
                         <Gift className="w-24 h-24 text-violet-neon" />
                       </div>
                       <h5 className="text-white font-serif text-xl mb-2 relative z-10">Premium Seat Upgrade</h5>
                       <p className="text-sm text-gray-400 mb-6 relative z-10 max-w-[80%]">Secure a complimentary tier-upgrade for any standard reservation, subject to inventory.</p>
                       <div className="flex items-center justify-between relative z-10">
                         <span className="text-xs text-gray-500 uppercase tracking-widest">VIP Access</span>
                         <button className="px-5 py-2 bg-white/5 text-gray-400 font-bold text-xs uppercase tracking-widest rounded-lg border border-white/10 hover:border-violet-neon/50 hover:text-violet-neon transition-colors">
                           Redeem - 1,500 Pts
                         </button>
                       </div>
                    </div>

                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
      {showRitual && (
        <SilverAscensionCinematic 
          onComplete={() => {
            setShowRitual(false);
            setActiveTab('benefits'); // Automatically drop them into the Atelier/Benefits tab
          }} 
        />
      )}
    </AnimatePresence>
  );
}
