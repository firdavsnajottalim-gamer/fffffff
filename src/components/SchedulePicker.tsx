import { useState } from 'react';
import { Doctor, Language, TimeSlot } from '../types';
import { translations } from '../translations';
import { getNext5Days } from '../data';
import { Clock, Calendar, AlertCircle, Info, Check, Dot } from 'lucide-react';
import { motion } from 'motion/react';

interface SchedulePickerProps {
  doctor: Doctor;
  selectedDate: string;
  selectedTime: string | null;
  onSelectDate: (dateStr: string) => void;
  onSelectTime: (timeStr: string) => void;
  onConfirm: () => void;
  lang: Language;
}

export default function SchedulePicker({
  doctor,
  selectedDate,
  selectedTime,
  onSelectDate,
  onSelectTime,
  onConfirm,
  lang,
}: SchedulePickerProps) {
  const t = translations[lang];
  const dates = getNext5Days();

  // Helper to format date label
  const formatDateLabel = (dateStr: string) => {
    const dateObj = new Date(dateStr);
    const today = new Date();
    
    if (dateObj.toDateString() === today.toDateString()) {
      return {
        day: lang === 'RU' ? 'Сегодня' : lang === 'ZH' ? '今天' : 'Today',
        sub: dateObj.toLocaleDateString(lang === 'RU' ? 'ru-RU' : lang === 'ZH' ? 'zh-CN' : 'en-US', { month: 'short', day: 'numeric' })
      };
    }
    
    const tomorrow = new Date();
    tomorrow.setDate(today.getDate() + 1);
    if (dateObj.toDateString() === tomorrow.toDateString()) {
      return {
        day: lang === 'RU' ? 'Завтра' : lang === 'ZH' ? '明天' : 'Tomorrow',
        sub: dateObj.toLocaleDateString(lang === 'RU' ? 'ru-RU' : lang === 'ZH' ? 'zh-CN' : 'en-US', { month: 'short', day: 'numeric' })
      };
    }

    return {
      day: dateObj.toLocaleDateString(lang === 'RU' ? 'ru-RU' : lang === 'ZH' ? 'zh-CN' : 'en-US', { weekday: 'short' }),
      sub: dateObj.toLocaleDateString(lang === 'RU' ? 'ru-RU' : lang === 'ZH' ? 'zh-CN' : 'en-US', { month: 'short', day: 'numeric' })
    };
  };

  const activeSlots: TimeSlot[] = doctor.slots[selectedDate] || [];
  const totalFreeSlots = activeSlots.filter(s => !s.isBooked).length;

  return (
    <div className="w-full bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm" id="schedule-picker-container">
      {/* Red team warning or informative live sync text */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6 flex-wrap gap-4" id="picker-headline-row">
        <div className="flex items-center gap-2.5" id="headline-wrapper">
          <Calendar className="w-5 h-5 text-blue-600" />
          <h3 className="text-lg font-bold text-slate-900" id="headline-title">{t.pickDateTime}</h3>
          <span className="text-[10px] uppercase font-mono bg-blue-50 text-blue-600 border border-blue-100 px-2.5 py-1 rounded-full font-bold ml-2">
            Step 3
          </span>
        </div>
        
        {/* Pulsating red live sync dot */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-rose-50 text-rose-700 text-xs font-semibold rounded-full border border-rose-100 animate-pulse" id="live-indicator">
          <span className="w-2 h-2 bg-rose-500 rounded-full"></span>
          <span className="text-[10px] uppercase tracking-wider font-mono">LIVE SCHEDULE SYNC</span>
        </div>
      </div>

      {/* Selected doctor info summarization card */}
      <div className="bg-slate-50 rounded-2xl p-4 mb-6 flex items-center justify-between border border-slate-100" id="selected-summary-card">
        <div className="flex items-center gap-3" id="meta-left">
          <img 
            src={doctor.avatarUrl} 
            alt={doctor.name} 
            className="w-12 h-12 rounded-xl object-cover border border-slate-200" 
            referrerPolicy="no-referrer"
            id="summary-avatar"
          />
          <div id="meta-text">
            <span className="text-xs text-slate-400 font-semibold">{t.selectedDoctor}</span>
            <h4 className="font-bold text-slate-800 text-sm">{doctor.name}</h4>
          </div>
        </div>
        <div className="text-right" id="meta-right">
          <span className="text-xs text-blue-600 font-bold bg-blue-100/40 border border-blue-100 px-3 py-1 rounded-full">{doctor.title[lang]}</span>
        </div>
      </div>

      {/* 5-Day selector */}
      <div className="mb-6" id="date-slider-section">
        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-3" id="date-slider-label">
          {t.appointmentDate}
        </label>
        <div className="grid grid-cols-5 gap-2" id="date-buttons-grid">
          {dates.map((dateStr) => {
            const isSelected = selectedDate === dateStr;
            const labels = formatDateLabel(dateStr);
            return (
              <button
                key={dateStr}
                onClick={() => onSelectDate(dateStr)}
                id={`date-btn-${dateStr}`}
                className={`py-3 px-1 rounded-xl flex flex-col items-center justify-center border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-500/10'
                    : 'bg-white border-slate-200 text-slate-600 hover:border-blue-200 hover:bg-slate-50'
                }`}
              >
                <span className={`text-xs font-bold block ${isSelected ? 'text-white' : 'text-slate-400'}`} id={`date-day-${dateStr}`}>
                  {labels.day}
                </span>
                <span className="text-sm font-extrabold mt-0.5" id={`date-sub-${dateStr}`}>
                  {labels.sub}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid Legend explanation block */}
      <div className="flex flex-wrap gap-4 items-center mb-6 bg-slate-50/50 p-3 rounded-xl border border-slate-100 text-xs text-slate-500" id="matrix-legend">
        <div className="flex items-center gap-1.5" id="legend-available">
          <span className="w-3.5 h-3.5 rounded-md border border-slate-200 bg-white inline-block"></span>
          <span>{t.statusAvailable}</span>
        </div>
        <div className="flex items-center gap-1.5" id="legend-booked">
          <span className="w-3.5 h-3.5 rounded-md border border-red-200 bg-red-100/70 inline-block text-[8px] flex items-center justify-center font-bold text-red-500">✕</span>
          <span>{t.statusBooked}</span>
        </div>
        <div className="flex items-center gap-1.5" id="legend-selected">
          <span className="w-3.5 h-3.5 rounded-md bg-blue-600 inline-block"></span>
          <span>{t.statusSelected}</span>
        </div>
      </div>

      {/* Live update disclaimer ribbon */}
      <div className="flex items-center gap-2 px-3 py-2.5 bg-blue-50/50 rounded-xl border border-blue-100/50 text-xs text-blue-800/80 mb-6" id="matrix-info">
        <Info className="w-4 h-4 text-blue-500 shrink-0" />
        <span className="leading-relaxed font-medium">{t.scheduleUpdateTip}</span>
      </div>

      {/* Slots grid */}
      <div className="mb-8" id="slots-matrix-grid-cnt">
        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-3" id="slots-matrix-label">
          {t.activeSchedule} ({t.timeText})
        </label>
        
        {totalFreeSlots === 0 ? (
          <div className="bg-amber-50 text-amber-800 text-sm font-medium border border-amber-200 rounded-xl p-4 flex items-start gap-2.5" id="no-slots-notice">
            <AlertCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
            <p>{t.noSlotsAvailable}</p>
          </div>
        ) : (
          <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 gap-2.5" id="slots-grid-itself">
            {activeSlots.map((slot) => {
              const isSelected = selectedTime === slot.time;
              const isBooked = slot.isBooked;

              return (
                <button
                  key={slot.time}
                  disabled={isBooked}
                  onClick={() => onSelectTime(slot.time)}
                  id={`slot-tile-${slot.time}`}
                  className={`py-3 px-1 rounded-xl border font-bold text-xs transition-all relative flex flex-col items-center justify-center ${
                    isBooked
                      ? 'bg-red-50/70 border-red-100 text-red-400 line-through cursor-not-allowed text-center'
                      : isSelected
                        ? 'bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-500/15 scale-105'
                        : 'bg-white border-slate-200 text-slate-700 hover:border-blue-400 hover:bg-slate-50 cursor-pointer'
                  }`}
                >
                  <span className="flex items-center gap-1 px-1 justify-center leading-none" id={`slot-clock-${slot.time}`}>
                    <Clock className="w-3.5 h-3.5" />
                    <span>{slot.time}</span>
                  </span>
                  
                  {isBooked ? (
                    <span className="text-[9px] uppercase tracking-wide mt-1.5 font-extrabold text-red-500 bg-red-100 px-1.5 py-0.5 rounded" id={`slot-lbl-busy-${slot.time}`}>
                      {slot.bookedBy ? slot.bookedBy.slice(0, 8) : 'Busy'}
                    </span>
                  ) : isSelected ? (
                    <span className="text-[9px] uppercase tracking-wide mt-1.5 font-extrabold text-white bg-blue-500 px-1.5 py-0.5 rounded flex items-center gap-0.5" id={`slot-lbl-selected-${slot.time}`}>
                      <Check className="w-2.5 h-2.5" /> {lang === 'RU' ? 'Ваш' : lang === 'ZH' ? '选择' : 'Mine'}
                    </span>
                  ) : (
                    <span className="text-[9px] uppercase tracking-wide mt-1.5 font-medium text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded" id={`slot-lbl-free-${slot.time}`}>
                      {lang === 'RU' ? 'Свободно' : lang === 'ZH' ? '空闲' : 'Free'}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Confirmation triggers */}
      <button
        disabled={!selectedTime}
        onClick={onConfirm}
        id="book-confirmation-btn"
        className={`w-full py-4 px-6 rounded-2xl font-bold text-sm tracking-wide transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer ${
          selectedTime
            ? 'bg-emerald-600 text-white shadow-emerald-500/10 hover:bg-emerald-700 hover:shadow-lg hover:shadow-emerald-500/20 active:scale-[0.98]'
            : 'bg-slate-100 text-slate-400 border border-slate-200/50 cursor-not-allowed shadow-none'
        }`}
      >
        <Check className="w-5 h-5" />
        {t.confirmBookingBtn}
      </button>
    </div>
  );
}
