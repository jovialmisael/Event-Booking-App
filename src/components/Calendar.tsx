import React, { useState, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';

interface CalendarProps {
  selectedDate: Date | null;
  onDateSelect: (date: Date) => void;
  bookedDates?: string[]; // ISO strings of dates that are full
  isLoading?: boolean;
}

const DAYS_OF_WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const Calendar: React.FC<CalendarProps> = ({ selectedDate, onDateSelect, bookedDates = [] }) => {
  const [currentMonth, setCurrentMonth] = useState(() => {
    const init = selectedDate || new Date();
    return new Date(init.getFullYear(), init.getMonth(), 1);
  });
  const [direction, setDirection] = useState(0);

  const days = useMemo(() => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    
    const arr = [];
    for (let i = 0; i < firstDay; i++) arr.push(null);
    for (let i = 1; i <= daysInMonth; i++) arr.push(new Date(year, month, i));
    return arr;
  }, [currentMonth]);

  const handleMonthChange = useCallback((offset: number) => {
    setDirection(offset);
    setCurrentMonth(prev => new Date(prev.getFullYear(), prev.getMonth() + offset, 1));
  }, []);

  const variants = {
    enter: (d: number) => ({ x: d > 0 ? 30 : -30, opacity: 0, scale: 0.98 }),
    center: { x: 0, opacity: 1, scale: 1 },
    exit: (d: number) => ({ x: d < 0 ? 30 : -30, opacity: 0, scale: 0.98 })
  };

  return (
    <motion.div 
      layoutId="calendar-root"
      className="glass-panel p-6 sm:p-8 rounded-[2rem] border border-white/10 bg-midnight-800/80 backdrop-blur-3xl shadow-2xl relative overflow-hidden"
    >
      <div className="flex items-center justify-between mb-8 relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gold-400/10 flex items-center justify-center border border-gold-400/20">
            <CalendarIcon className="text-gold-400 w-5 h-5" />
          </div>
          <AnimatePresence mode="popLayout" custom={direction}>
            <motion.h2 
              key={currentMonth.toISOString()}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ type: 'spring', bounce: 0, duration: 0.4 }}
              className="text-xl font-serif text-white m-0"
            >
              {currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
            </motion.h2>
          </AnimatePresence>
        </div>
        <div className="flex gap-1">
          <button onClick={() => handleMonthChange(-1)} className="p-2.5 hover:bg-white/5 rounded-full text-gray-400 hover:text-white transition-all"><ChevronLeft size={20}/></button>
          <button onClick={() => handleMonthChange(1)} className="p-2.5 hover:bg-white/5 rounded-full text-gray-400 hover:text-white transition-all"><ChevronRight size={20}/></button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-y-6 gap-x-2 text-center relative z-10">
        {DAYS_OF_WEEK.map(day => (
          <div key={day} className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-500 mb-2">{day}</div>
        ))}
        
        {days.map((date, i) => {
          if (isLoading) {
            return <div key={`skeleton-${i}`} className="h-11 w-full bg-white/5 rounded-xl animate-pulse" style={{ animationDelay: `${i * 0.02}s` }} />;
          }
          if (!date) return <div key={`empty-${i}`} />;
          const isSelected = selectedDate && date.toDateString() === selectedDate.toDateString();
          const isToday = new Date().toDateString() === date.toDateString();
          const isPast = date < new Date(new Date().setHours(0,0,0,0));
          const isBooked = bookedDates.includes(date.toISOString().split('T')[0]);

          return (
            <motion.button
              key={date.toISOString()}
              whileHover={!(isPast || isBooked) ? { scale: 1.1 } : {}}
              whileTap={!(isPast || isBooked) ? { scale: 0.95 } : {}}
              onClick={() => !(isPast || isBooked) && onDateSelect(date)}
              disabled={isPast || isBooked}
              className={`
                relative h-11 w-full flex items-center justify-center rounded-xl text-sm font-medium transition-all
                ${isPast || isBooked ? 'text-gray-700 opacity-30 cursor-not-allowed' : 'text-gray-300 hover:bg-white/10'}
                ${isSelected ? 'bg-gold-400 text-midnight-900 shadow-[0_10px_20px_-5px_rgba(212,175,55,0.5)]' : ''}
              `}
            >
              <span className="relative z-10">{date.getDate()}</span>
              {isToday && !isSelected && <div className="absolute bottom-1.5 w-1 h-1 bg-gold-400 rounded-full" />}
              {isSelected && (
                <motion.div 
                  layoutId="selected-spot" 
                  className="absolute inset-0 bg-gold-400 rounded-xl"
                  transition={{ type: 'spring', bounce: 0.2 }}
                />
              )}
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
};
