import React, { useState, useEffect } from 'react';
import { Play, Square, Clock, Sparkles } from 'lucide-react';

export default function LiveShiftTimer({ onCompleteShift }) {
  const [activeStart, setActiveStart] = useState(() => {
    try {
      return localStorage.getItem('roni_active_shift_start') || null;
    } catch {
      return null;
    }
  });
  const [elapsedSec, setElapsedSec] = useState(0);

  useEffect(() => {
    if (!activeStart) {
      setElapsedSec(0);
      return;
    }
    const update = () => {
      const diff = Math.max(0, Math.floor((Date.now() - Number(activeStart)) / 1000));
      setElapsedSec(diff);
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [activeStart]);

  const handleStart = () => {
    const now = String(Date.now());
    setActiveStart(now);
    try {
      localStorage.setItem('roni_active_shift_start', now);
    } catch {}
  };

  const handleStop = () => {
    if (!activeStart) return;
    const startDt = new Date(Number(activeStart));
    const endDt = new Date();

    const pad = (n) => String(n).padStart(2, '0');
    const dateStr = `${startDt.getFullYear()}-${pad(startDt.getMonth() + 1)}-${pad(startDt.getDate())}`;
    const startTimeStr = `${pad(startDt.getHours())}:${pad(startDt.getMinutes())}`;
    const endTimeStr = `${pad(endDt.getHours())}:${pad(endDt.getMinutes())}`;

    setActiveStart(null);
    try {
      localStorage.removeItem('roni_active_shift_start');
    } catch {}

    onCompleteShift({
      date: dateStr,
      startTime: startTimeStr,
      endTime: endTimeStr,
    });
  };

  const hrs = String(Math.floor(elapsedSec / 3600)).padStart(2, '0');
  const mins = String(Math.floor((elapsedSec % 3600) / 60)).padStart(2, '0');
  const secs = String(elapsedSec % 60).padStart(2, '0');

  return (
    <div className="rounded-3xl border border-pink-200/90 bg-white p-4 md:p-5 shadow-sm shadow-pink-100/40 dark:border-pink-900/60 dark:bg-[#200d26] transition-colors">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            className={`flex h-11 w-11 md:h-14 md:w-14 items-center justify-center rounded-2xl transition-all ${
              activeStart
                ? 'bg-gradient-to-br from-pink-500 to-rose-600 text-white animate-pulse shadow-md shadow-pink-500/40'
                : 'bg-pink-100 text-pink-600 dark:bg-pink-950 dark:text-pink-300'
            }`}
          >
            <Clock className="h-5 w-5 md:h-7 md:w-7" />
          </div>
          <div>
            <div className="text-xs sm:text-sm md:text-base font-extrabold text-pink-900 dark:text-pink-200 flex items-center gap-1">
              <span>שעון נוכחות חי</span>
              {activeStart && <Sparkles className="h-3.5 w-3.5 text-pink-500" />}
            </div>
            <div
              className="font-mono text-lg sm:text-xl md:text-2xl font-black tracking-wider text-slate-900 dark:text-white"
              dir="ltr"
            >
              {hrs}:{mins}:{secs}
            </div>
          </div>
        </div>

        {!activeStart ? (
          <button
            type="button"
            onClick={handleStart}
            className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 px-4 py-2.5 md:px-6 md:py-3.5 text-xs sm:text-sm md:text-base font-extrabold text-white shadow-md shadow-pink-300/40 transition hover:from-pink-600 hover:to-rose-600 active:scale-95 dark:shadow-pink-950/60"
          >
            <Play className="h-4 w-4 md:h-5 md:w-5 fill-current" />
            <span>התחל משמרת</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={handleStop}
            className="inline-flex items-center gap-2 rounded-2xl bg-rose-600 px-4 py-2.5 md:px-6 md:py-3.5 text-xs sm:text-sm md:text-base font-extrabold text-white shadow-md shadow-rose-600/30 transition hover:bg-rose-700 active:scale-95"
          >
            <Square className="h-4 w-4 md:h-5 md:w-5 fill-current" />
            <span>סיים ומלא</span>
          </button>
        )}
      </div>
    </div>
  );
}
