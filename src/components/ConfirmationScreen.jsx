import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Mail, ArrowLeft } from 'lucide-react';
import ParticleSystem from './ParticleSystem';
import TicketPreview from './TicketPreview';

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
    <div className="flex text-4xl sm:text-5xl font-serif mt-2">
      <span className="text-gold-400 mr-2">$</span>
      <div className="flex">
        <AnimatePresence mode="popLayout">
          {chars.map((char, index) => {
            const placement = chars.length - index;
            return <RollingDigit key={`col-${placement}`} value={char} placement={placement} />;
          })}
        </AnimatePresence>
      </div>
    </div>
  );
};

import SocialShare from './SocialShare';
import { Check } from 'lucide-react';

const ActionButton = ({ icon, label, successLabel }) => {
  const [status, setStatus] = React.useState('idle'); // idle, loading, success

  const handleClick = () => {
    if (status !== 'idle') return;
    setStatus('loading');
    setTimeout(() => {
      setStatus('success');
      setTimeout(() => setStatus('idle'), 3000);
    }, 1500);
  };

  return (
    <motion.button 
      onClick={handleClick}
      whileHover={status === 'idle' ? { scale: 1.02 } : {}}
      whileTap={status === 'idle' ? { scale: 0.98 } : {}}
      className={`
        flex items-center justify-center gap-2 px-6 py-3 rounded-xl border transition-all relative overflow-hidden
        ${status === 'success' 
          ? 'bg-gold-500/20 border-gold-400 text-gold-400' 
          : 'bg-white/5 border-white/10 hover:bg-white/10 text-white hover:border-white/30'}
      `}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        {status === 'idle' && (
          <motion.div key="idle" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="flex items-center gap-2">
            {icon}
            <span>{label}</span>
          </motion.div>
        )}
        {status === 'loading' && (
          <motion.div key="loading" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="flex items-center gap-2">
            <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span>Processing...</span>
          </motion.div>
        )}
        {status === 'success' && (
          <motion.div key="success" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="flex items-center gap-2">
            <Check className="w-5 h-5" />
            <span>{successLabel}</span>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Subtle pulse glow on success */}
      {status === 'success' && (
        <motion.div 
          initial={{ opacity: 0.5, scale: 1 }}
          animate={{ opacity: 0, scale: 1.5 }}
          transition={{ duration: 1, repeat: Infinity }}
          className="absolute inset-0 bg-gold-400 rounded-xl"
        />
      )}
    </motion.button>
  );
};

export default function ConfirmationScreen({ booking, onReset }) {
  const [anonymizeOptions, setAnonymizeOptions] = React.useState({
    hideRef: false,
    hideSeats: false,
    hidePrice: true
  });

  if (!booking) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed inset-0 z-40 bg-midnight-900/60 backdrop-blur-3xl overflow-y-auto w-full custom-scrollbar py-12 px-4 sm:px-6"
    >
      <ParticleSystem active={true} />

      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, type: 'spring' }}
        className="relative z-10 w-full max-w-6xl mx-auto glass-panel border border-violet-neon/30 bg-midnight-900/80 p-8 sm:p-12 rounded-[2rem] shadow-[0_0_50px_rgba(138,43,226,0.15)] flex flex-col gap-12 lg:gap-20 before:absolute before:inset-0 before:rounded-[2rem] before:border before:border-gold-400/20 before:animate-pulse pointer-events-auto"
      >
        
        {/* Top: Confirmation and Ticket */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center justify-center relative z-10">
          
          {/* Left Side: Copy and Actions */}
          <div className="flex-1 text-center lg:text-left">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.4, type: 'spring', bounce: 0.5 }}
              className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gold-500/20 text-gold-400 border border-gold-400/30 mb-8 mx-auto lg:mx-0 shadow-[0_0_20px_rgba(212,175,55,0.4)]"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-8 h-8 pointer-events-none">
                <motion.path 
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1, delay: 0.7 }}
                  strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" 
                />
              </svg>
            </motion.div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-white mb-4">
              Reservation <span className="text-gold-400 italic">Confirmed</span>
            </h1>
            <p className="text-gray-400 text-lg mb-8 max-w-lg mx-auto lg:mx-0">
              Your elite premiere experience is secured. A cinematic evening awaits you on{' '}
              <span className="text-white font-medium">{new Date(booking.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}</span>.
            </p>

            <div className="mb-12 flex flex-col items-center lg:items-start">
              <span className="text-xs text-gray-500 uppercase tracking-[0.2em] mb-1">Total Authorized</span>
              <RollingPrice price={booking.totalPrice} />
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start lg:items-center">
              <ActionButton 
                icon={<Download className="w-5 h-5" />} 
                label="Download PDF" 
                successLabel="Downloaded" 
              />
              <ActionButton 
                icon={<Mail className="w-5 h-5" />} 
                label="Email Receipt" 
                successLabel="Sent"
              />
              <button 
                onClick={onReset}
                className="flex items-center justify-center gap-2 text-sm text-gray-400 hover:text-gold-400 transition-colors uppercase tracking-[0.2em] group mt-4 sm:mt-0 sm:ml-4"
              >
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                <span>Book Another Event</span>
              </button>
            </div>
          </div>

          {/* Right Side: Ticket Preview */}
          <div className="flex-1 w-full max-w-md relative z-10">
            <TicketPreview 
              bookingRef={booking.id}
              eventDate={booking.date}
              seats={booking.seats}
              totalPrice={booking.totalPrice}
              anonymizeOptions={anonymizeOptions}
            />
          </div>
        </div>

        {/* Bottom: Social Share Ecosystem */}
        <div className="relative z-10">
          <SocialShare 
            booking={booking} 
            anonymizeOptions={anonymizeOptions} 
            setAnonymizeOptions={setAnonymizeOptions}
          />
        </div>

      </motion.div>
    </motion.div>
  );
}
