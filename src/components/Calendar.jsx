import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const DAYS_OF_WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function Calendar({ onSelect, selectedDate }) {
  const [currentMonth, setCurrentMonth] = useState(() => {
    return selectedDate ? new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1) : new Date(new Date().getFullYear(), new Date().getMonth(), 1);
  });
  const [direction, setDirection] = useState(0);

  const getDaysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (year, month) => new Date(year, month, 1).getDay();

  const days = useMemo(() => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const daysInMonth = getDaysInMonth(year, month);
    const firstDay = getFirstDayOfMonth(year, month);
    
    const daysArray = [];
    for (let i = 0; i < firstDay; i++) {
        daysArray.push(null);
    }
    for (let i = 1; i <= daysInMonth; i++) {
        daysArray.push(new Date(year, month, i));
    }
    return daysArray;
  }, [currentMonth]);

  const handlePrevMonth = () => {
    setDirection(-1);
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setDirection(1);
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  const monthName = currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  // Animation variants
  const variants = {
    enter: (direction) => ({
      x: direction > 0 ? 50 : -50,
      opacity: 0,
      filter: 'blur(4px)'
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      filter: 'blur(0px)'
    },
    exit: (direction) => ({
      zIndex: 0,
      x: direction < 0 ? 50 : -50,
      opacity: 0,
      filter: 'blur(4px)'
    })
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.02
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    show: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 300, damping: 24 } }
  };

  return (
    <div className="glass-panel p-6 rounded-3xl border border-white/10 bg-midnight-800/80 backdrop-blur-2xl shadow-2xl relative overflow-hidden text-gray-200">
      <div className="flex items-center justify-between mb-8 relative z-10">
        <button 
          onClick={handlePrevMonth}
          className="p-2 hover:bg-white/5 rounded-full transition-colors text-gray-400 hover:text-white group"
        >
          <ChevronLeft className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" />
        </button>
        <AnimatePresence mode="popLayout" custom={direction}>
          <motion.h2 
            key={monthName}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: 'spring', bounce: 0, duration: 0.5 }}
            className="text-xl font-serif tracking-wide text-gold-400 m-0"
          >
            {monthName}
          </motion.h2>
        </AnimatePresence>
        <button 
          onClick={handleNextMonth}
          className="p-2 hover:bg-white/5 rounded-full transition-colors text-gray-400 hover:text-white group"
        >
          <ChevronRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-y-4 gap-x-2 text-center text-sm mb-4 relative z-10">
        {DAYS_OF_WEEK.map(day => (
          <div key={day} className="text-gray-500 font-medium tracking-wider text-xs uppercase">{day}</div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div 
          key={currentMonth.toISOString()}
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-7 gap-y-2 gap-x-2 relative z-10"
        >
          {days.map((date, index) => {
            if (!date) return <div key={`empty-${index}`} />;
            
            const isSelected = selectedDate && date.getTime() === selectedDate.getTime();
            const isPast = date < new Date(new Date().setHours(0,0,0,0));

            return (
              <motion.button
                key={date.toISOString()}
                variants={itemVariants}
                onClick={() => !isPast && onSelect(date)}
                disabled={isPast}
                className={`
                  relative h-10 w-full flex items-center justify-center rounded-full text-sm font-medium transition-colors
                  ${isPast ? 'text-gray-700 cursor-not-allowed opacity-50' : 'hover:bg-white/10 text-gray-300'}
                  ${isSelected ? 'text-midnight-900 bg-gold-400 hover:bg-gold-400' : ''}
                `}
              >
                <span className="relative z-10">{date.getDate()}</span>
                {isSelected && (
                  <motion.div 
                    layoutId="selected-date-ring"
                    className="absolute inset-0 bg-gold-400 rounded-full"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                  >
                    <motion.div 
                      className="absolute inset-0 bg-gold-400 rounded-full blur-md opacity-50"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    />
                  </motion.div>
                )}
              </motion.button>
            );
          })}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
