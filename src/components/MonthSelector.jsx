import React, { useMemo } from 'react';
import { ChevronRight, ChevronLeft, Calendar, Layers, Sparkles } from 'lucide-react';
import { formatMonthLabel, HEBREW_MONTHS } from '../utils/monthHelpers';

export { formatMonthLabel, HEBREW_MONTHS };

export default function MonthSelector({
  selectedMonth,
  onChangeMonth,
  allAvailableMonths = [],
  shiftsCount = 0,
}) {
  const currentMonthKey = useMemo(() => {
    const d = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}`;
  }, []);

  const handlePrevMonth = () => {
    if (selectedMonth === 'all') {
      onChangeMonth(currentMonthKey);
      return;
    }
    const [y, m] = selectedMonth.split('-').map(Number);
    const prevDate = new Date(y, m - 2, 1);
    const pad = (n) => String(n).padStart(2, '0');
    onChangeMonth(`${prevDate.getFullYear()}-${pad(prevDate.getMonth() + 1)}`);
  };

  const handleNextMonth = () => {
    if (selectedMonth === 'all') {
      onChangeMonth(currentMonthKey);
      return;
    }
    const [y, m] = selectedMonth.split('-').map(Number);
    const nextDate = new Date(y, m, 1);
    const pad = (n) => String(n).padStart(2, '0');
    onChangeMonth(`${nextDate.getFullYear()}-${pad(nextDate.getMonth() + 1)}`);
  };

  const dropdownOptions = useMemo(() => {
    const set = new Set(allAvailableMonths);
    set.add(currentMonthKey);
    const [currY, currM] = currentMonthKey.split('-').map(Number);
    for (let i = 0; i < 12; i++) {
      const d = new Date(currY, currM - 1 - i, 1);
      const pad = (n) => String(n).padStart(2, '0');
      set.add(`${d.getFullYear()}-${pad(d.getMonth() + 1)}`);
    }
    return Array.from(set).sort().reverse();
  }, [allAvailableMonths, currentMonthKey]);

  return (
    <div className="rounded-3xl border border-pink-200/90 bg-white p-3.5 sm:p-4 md:p-5 shadow-sm shadow-pink-100/40 dark:border-pink-900/60 dark:bg-[#200d26] transition-colors">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        {/* לחצני ניווט חודשיים עם טיפוגרפיה מוגדלת */}
        <div className="flex items-center justify-between sm:justify-start gap-2.5">
          {/* חודש קודם */}
          <button
            type="button"
            onClick={handlePrevMonth}
            title="חודש קודם"
            className="flex h-10 w-10 sm:h-11 sm:w-11 md:h-12 md:w-12 items-center justify-center rounded-2xl border border-pink-200 bg-pink-50/60 text-pink-700 transition hover:bg-pink-100 active:scale-95 dark:border-pink-800 dark:bg-pink-950/60 dark:text-pink-300 dark:hover:bg-pink-900/50"
          >
            <ChevronRight className="h-5 w-5 md:h-6 md:w-6" />
          </button>

          {/* כותרת החודש הנבחר */}
          <div className="relative flex items-center">
            <div className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-pink-100 via-rose-50 to-pink-100 px-4 py-2 md:py-2.5 text-pink-950 border border-pink-300/80 dark:from-pink-950/70 dark:via-[#2b0f2e] dark:to-pink-950/70 dark:border-pink-800/80 dark:text-pink-200 shadow-sm">
              <Calendar className="h-4 w-4 md:h-5 md:w-5 text-pink-600 dark:text-pink-400" />
              <span className="text-sm sm:text-base md:text-lg font-black tracking-tight">
                {formatMonthLabel(selectedMonth)}
              </span>
              <span className="rounded-full bg-pink-500 px-2.5 py-0.5 text-xs md:text-sm font-black text-white shadow-sm">
                {shiftsCount} {shiftsCount === 1 ? 'משמרת' : 'משמרות'}
              </span>
            </div>
          </div>

          {/* חודש הבא */}
          <button
            type="button"
            onClick={handleNextMonth}
            title="חודש הבא"
            className="flex h-10 w-10 sm:h-11 sm:w-11 md:h-12 md:w-12 items-center justify-center rounded-2xl border border-pink-200 bg-pink-50/60 text-pink-700 transition hover:bg-pink-100 active:scale-95 dark:border-pink-800 dark:bg-pink-950/60 dark:text-pink-300 dark:hover:bg-pink-900/50"
          >
            <ChevronLeft className="h-5 w-5 md:h-6 md:w-6" />
          </button>
        </div>

        {/* בחירה מהירה ודרופדאון */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
          {selectedMonth !== currentMonthKey && selectedMonth !== 'all' && (
            <button
              type="button"
              onClick={() => onChangeMonth(currentMonthKey)}
              className="rounded-2xl border border-pink-200 bg-pink-50/70 px-3 py-2 md:px-4 md:py-2.5 text-xs sm:text-sm font-extrabold text-pink-800 hover:bg-pink-100 active:scale-95 dark:border-pink-800 dark:bg-pink-950/70 dark:text-pink-200 dark:hover:bg-pink-900/60 transition"
            >
              החודש הנוכחי
            </button>
          )}

          <button
            type="button"
            onClick={() => onChangeMonth(selectedMonth === 'all' ? currentMonthKey : 'all')}
            className={`flex items-center gap-1.5 rounded-2xl border px-3.5 py-2 md:px-4 md:py-2.5 text-xs sm:text-sm font-extrabold transition active:scale-95 ${
              selectedMonth === 'all'
                ? 'border-pink-500 bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-md shadow-pink-400/30'
                : 'border-pink-200 bg-pink-50/70 text-pink-800 hover:bg-pink-100 dark:border-pink-800 dark:bg-pink-950/70 dark:text-pink-200 dark:hover:bg-pink-900/60'
            }`}
          >
            <Layers className="h-4 w-4" />
            <span>{selectedMonth === 'all' ? 'צפייה לפי חודש' : 'הכל'}</span>
          </button>

          {/* דרופדאון מעבר מהיר לחודש */}
          <select
            value={selectedMonth}
            onChange={(e) => onChangeMonth(e.target.value)}
            className="rounded-2xl border border-pink-200 bg-pink-50/70 px-3 py-2 md:px-4 md:py-2.5 text-xs sm:text-sm font-extrabold text-pink-900 hover:bg-pink-100 focus:outline-none focus:ring-2 focus:ring-pink-400 dark:border-pink-800 dark:bg-pink-950/70 dark:text-pink-200 dark:hover:bg-pink-900/60 cursor-pointer"
          >
            <option value="all">כל הזמנים (כל החודשים)</option>
            {dropdownOptions.map((mKey) => (
              <option key={mKey} value={mKey}>
                {formatMonthLabel(mKey)} {mKey === currentMonthKey ? '★ (נוכחי)' : ''}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
