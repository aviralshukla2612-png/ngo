'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, X, Sparkles } from 'lucide-react';

interface PremiumDatePickerProps {
  value: string; // ISO date string 'YYYY-MM-DD'
  onChange: (dateStr: string) => void;
  label?: string;
  placeholder?: string;
  minYear?: number;
  maxYear?: number;
  required?: boolean;
  className?: string;
  showAge?: boolean;
}

const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const DAYS_SHORT = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

export const PremiumDatePicker: React.FC<PremiumDatePickerProps> = ({
  value,
  onChange,
  label,
  placeholder = 'Select date',
  minYear = 1940,
  maxYear = new Date().getFullYear(),
  required = false,
  className = '',
  showAge = true,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Parse initial selected date or default to current date
  const parsedDate = value ? new Date(value) : null;
  const validParsed = parsedDate && !isNaN(parsedDate.getTime()) ? parsedDate : null;

  const [viewYear, setViewYear] = useState<number>(
    validParsed ? validParsed.getFullYear() : 1990
  );
  const [viewMonth, setViewMonth] = useState<number>(
    validParsed ? validParsed.getMonth() : 4
  );

  // Sync view when value changes from outside
  useEffect(() => {
    if (value) {
      const d = new Date(value);
      if (!isNaN(d.getTime())) {
        setViewYear(d.getFullYear());
        setViewMonth(d.getMonth());
      }
    }
  }, [value]);

  // Close on outside click
  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleOutsideClick);
    }
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, [isOpen]);

  // Days in month calculation
  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  // Day of week of 1st day of month (0 = Sunday, 1 = Monday, etc.)
  const getFirstDayOfMonth = (year: number, month: number) => {
    const day = new Date(year, month, 1).getDay();
    // Adjust so 0 = Monday, 6 = Sunday
    return (day + 6) % 7;
  };

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((prev) => prev - 1);
    } else {
      setViewMonth((prev) => prev - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((prev) => prev + 1);
    } else {
      setViewMonth((prev) => prev + 1);
    }
  };

  const handleSelectDay = (day: number) => {
    const yStr = viewYear.toString();
    const mStr = (viewMonth + 1).toString().padStart(2, '0');
    const dStr = day.toString().padStart(2, '0');
    const selectedIso = `${yStr}-${mStr}-${dStr}`;
    onChange(selectedIso);
    setIsOpen(false);
  };

  const handleSelectToday = () => {
    const now = new Date();
    const yStr = now.getFullYear().toString();
    const mStr = (now.getMonth() + 1).toString().padStart(2, '0');
    const dStr = now.getDate().toString().padStart(2, '0');
    onChange(`${yStr}-${mStr}-${dStr}`);
    setViewYear(now.getFullYear());
    setViewMonth(now.getMonth());
    setIsOpen(false);
  };

  const handleClear = () => {
    onChange('');
    setIsOpen(false);
  };

  // Format display string
  const formatDisplay = (isoStr: string) => {
    if (!isoStr) return '';
    const d = new Date(isoStr);
    if (isNaN(d.getTime())) return isoStr;
    const day = d.getDate().toString().padStart(2, '0');
    const month = MONTH_NAMES[d.getMonth()].slice(0, 3);
    const year = d.getFullYear();
    return `${day} ${month} ${year}`;
  };

  // Calculate age if applicable
  const calculateAge = (isoStr: string) => {
    if (!isoStr) return null;
    const birth = new Date(isoStr);
    if (isNaN(birth.getTime())) return null;
    const today = new Date();
    let age = today.getFullYear() - birth.getFullYear();
    const m = today.getMonth() - birth.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    return age >= 0 ? age : null;
  };

  const age = showAge ? calculateAge(value) : null;

  // Year options list
  const yearOptions: number[] = [];
  for (let y = maxYear; y >= minYear; y--) {
    yearOptions.push(y);
  }

  // Days grid
  const daysInMonth = getDaysInMonth(viewYear, viewMonth);
  const firstDay = getFirstDayOfMonth(viewYear, viewMonth);

  const prevMonthDays = getDaysInMonth(viewYear, viewMonth - 1);
  const paddingBefore: number[] = [];
  for (let i = firstDay - 1; i >= 0; i--) {
    paddingBefore.push(prevMonthDays - i);
  }

  const days: number[] = [];
  for (let d = 1; d <= daysInMonth; d++) {
    days.push(d);
  }

  const isSelected = (day: number) => {
    if (!validParsed) return false;
    return (
      validParsed.getFullYear() === viewYear &&
      validParsed.getMonth() === viewMonth &&
      validParsed.getDate() === day
    );
  };

  const isToday = (day: number) => {
    const today = new Date();
    return (
      today.getFullYear() === viewYear &&
      today.getMonth() === viewMonth &&
      today.getDate() === day
    );
  };

  return (
    <div className={`relative ${className}`} ref={containerRef}>
      {label && (
        <label className="block text-xs font-semibold text-slate-700 mb-1">
          {label} {required && <span className="text-rose-500">*</span>}
        </label>
      )}

      {/* Input Trigger Button */}
      <div
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full pl-3 pr-9 py-2 border rounded-xl text-xs font-medium cursor-pointer transition-all flex items-center justify-between bg-white select-none ${
          isOpen
            ? 'border-[#C6973F] ring-2 ring-[#C6973F]/20 shadow-sm'
            : 'border-slate-300 hover:border-slate-400'
        }`}
      >
        <div className="flex items-center gap-2.5 truncate">
          <CalendarIcon className="w-4 h-4 text-[#C6973F] shrink-0" />
          {value ? (
            <span className="font-bold text-slate-800 tracking-wide">
              {formatDisplay(value)}
            </span>
          ) : (
            <span className="text-slate-400">{placeholder}</span>
          )}
          {age !== null && (
            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-50 text-[#C6973F] border border-amber-200">
              Age: {age} yrs
            </span>
          )}
        </div>

        {value && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleClear();
            }}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 hover:text-slate-600 rounded-full flex items-center justify-center transition-colors"
          >
            <X className="w-3 h-3" />
          </button>
        )}
      </div>

      {/* Premium Calendar Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 mt-2 z-50 w-72 bg-white rounded-2xl shadow-2xl border border-slate-200/90 p-3.5 space-y-3 animate-in fade-in zoom-in-95">
          {/* Header Bar with Month/Year selects & Arrows */}
          <div className="flex items-center justify-between gap-1 pb-2 border-b border-slate-100">
            <button
              type="button"
              onClick={handlePrevMonth}
              className="w-7 h-7 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-600 transition-colors"
              title="Previous Month"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-1.5">
              {/* Month Selector */}
              <select
                value={viewMonth}
                onChange={(e) => setViewMonth(Number(e.target.value))}
                className="px-2 py-1 text-xs font-bold text-slate-800 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#C6973F] cursor-pointer"
              >
                {MONTH_NAMES.map((m, idx) => (
                  <option key={m} value={idx}>
                    {m}
                  </option>
                ))}
              </select>

              {/* Year Selector */}
              <select
                value={viewYear}
                onChange={(e) => setViewYear(Number(e.target.value))}
                className="px-2 py-1 text-xs font-bold text-slate-800 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#C6973F] cursor-pointer"
              >
                {yearOptions.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={handleNextMonth}
              className="w-7 h-7 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-600 transition-colors"
              title="Next Month"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Days of Week Row */}
          <div className="grid grid-cols-7 gap-1 text-center">
            {DAYS_SHORT.map((day) => (
              <span
                key={day}
                className="text-[10px] font-bold text-slate-400 py-0.5 uppercase tracking-wider"
              >
                {day}
              </span>
            ))}
          </div>

          {/* Calendar Day Grid */}
          <div className="grid grid-cols-7 gap-1 text-center">
            {/* Previous month padding days */}
            {paddingBefore.map((pDay) => (
              <span
                key={`prev-${pDay}`}
                className="text-[11px] text-slate-300 py-1.5 rounded-lg select-none"
              >
                {pDay}
              </span>
            ))}

            {/* Current month days */}
            {days.map((day) => {
              const selected = isSelected(day);
              const today = isToday(day);

              return (
                <button
                  type="button"
                  key={`day-${day}`}
                  onClick={() => handleSelectDay(day)}
                  className={`text-xs py-1.5 rounded-xl font-bold transition-all relative ${
                    selected
                      ? 'bg-gradient-to-r from-[#17243B] to-[#263a5e] text-white shadow-md ring-1 ring-[#C6973F]'
                      : today
                      ? 'bg-amber-50 text-[#C6973F] border border-amber-200 hover:bg-amber-100'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {day}
                  {today && !selected && (
                    <span className="w-1 h-1 rounded-full bg-[#C6973F] absolute bottom-0.5 left-1/2 -translate-x-1/2"></span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Footer Quick Actions */}
          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] font-bold">
            <button
              type="button"
              onClick={handleClear}
              className="text-slate-400 hover:text-slate-600 px-2 py-1 rounded transition-colors"
            >
              Clear
            </button>

            <button
              type="button"
              onClick={handleSelectToday}
              className="text-[#C6973F] hover:text-[#b58632] px-2 py-1 rounded bg-amber-50 hover:bg-amber-100 transition-colors"
            >
              Select Today
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
