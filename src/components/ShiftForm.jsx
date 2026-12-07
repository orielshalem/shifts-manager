import React, { useMemo } from 'react';
import { PlusCircle, Sparkles, Calendar, Clock, Banknote, Crown } from 'lucide-react';
import { calculateShiftDetails, getHebrewDayName } from '../utils/israeliLaborLaw';

export default function ShiftForm({ draft, setDraft, settings, onAddShift }) {
  const preview = useMemo(() => calculateShiftDetails(draft, settings), [draft, settings]);
  const dayName = useMemo(() => getHebrewDayName(draft.date), [draft.date]);

  const handleQuickAddSales = (amount) => {
    const current = Number(draft.sales) || 0;
    setDraft((prev) => ({ ...prev, sales: String(current + amount) }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!draft.date || !draft.startTime || !draft.endTime) return;
    onAddShift({
      id: Date.now().toString(),
      date: draft.date,
      startTime: draft.startTime,
      endTime: draft.endTime,
      sales: Number(draft.sales) || 0,
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-pink-200/90 bg-white p-5 sm:p-6 md:p-8 shadow-sm shadow-pink-100/40 dark:border-pink-900/60 dark:bg-[#200d26] transition-colors"
    >
      <div className="mb-4 md:mb-5 flex items-center justify-between">
        <h2 className="text-lg sm:text-xl md:text-2xl font-black text-slate-900 dark:text-pink-100 flex items-center gap-2">
          <span>הזנת משמרת חדשה</span>
          <Crown className="h-5 w-5 md:h-6 md:w-6 text-pink-500" />
        </h2>
        {dayName && (
          <span className="rounded-2xl bg-gradient-to-r from-pink-100 to-rose-100 px-3.5 py-1 md:px-4 md:py-1.5 text-xs sm:text-sm md:text-base font-black text-pink-900 dark:from-pink-950/80 dark:to-rose-950/80 dark:text-pink-200 border border-pink-300/80 dark:border-pink-800/80 shadow-sm">
            יום {dayName}
          </span>
        )}
      </div>

      {/* תגיות זיהוי אוטומטי לפי חוק */}
      {preview.badges.length > 0 && (
        <div className="mb-4 flex flex-wrap gap-2">
          {preview.badges.map((b, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-1.5 rounded-xl border border-pink-300 bg-pink-50 px-3 py-1 text-xs md:text-sm font-extrabold text-pink-900 dark:border-pink-800 dark:bg-pink-950/60 dark:text-pink-200"
            >
              <Sparkles className="h-3.5 w-3.5 text-pink-500" />
              {b.label}
            </span>
          ))}
        </div>
      )}

      <div className="space-y-4 md:space-y-5">
        {/* תאריך */}
        <div>
          <label className="mb-1.5 flex items-center gap-2 text-xs sm:text-sm md:text-base font-extrabold text-pink-950 dark:text-pink-200 text-start">
            <Calendar className="h-4 w-4 md:h-5 md:w-5 text-pink-500" />
            <span>תאריך משמרת</span>
          </label>
          <input
            type="date"
            required
            dir="ltr"
            value={draft.date}
            onChange={(e) => setDraft({ ...draft, date: e.target.value })}
            className="w-full rounded-2xl border border-pink-200 bg-pink-50/50 px-4 py-3 md:py-3.5 text-sm sm:text-base md:text-lg font-bold text-slate-900 focus:border-pink-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-pink-300/40 dark:border-pink-800 dark:bg-[#2c1234] dark:text-white dark:focus:border-pink-400 transition"
          />
        </div>

        {/* שעת כניסה ויציאה */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:gap-5">
          <div>
            <label className="mb-1.5 flex items-center gap-2 text-xs sm:text-sm md:text-base font-extrabold text-pink-950 dark:text-pink-200 text-start">
              <Clock className="h-4 w-4 md:h-5 md:w-5 text-pink-500" />
              <span>שעת כניסה</span>
            </label>
            <input
              type="time"
              required
              dir="ltr"
              value={draft.startTime}
              onChange={(e) => setDraft({ ...draft, startTime: e.target.value })}
              className="w-full rounded-2xl border border-pink-200 bg-pink-50/50 px-4 py-3 md:py-3.5 text-center text-sm sm:text-base md:text-lg font-bold text-slate-900 focus:border-pink-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-pink-300/40 dark:border-pink-800 dark:bg-[#2c1234] dark:text-white dark:focus:border-pink-400 transition"
            />
          </div>

          <div>
            <label className="mb-1.5 flex items-center gap-2 text-xs sm:text-sm md:text-base font-extrabold text-pink-950 dark:text-pink-200 text-start">
              <Clock className="h-4 w-4 md:h-5 md:w-5 text-pink-500" />
              <span>שעת יציאה</span>
            </label>
            <input
              type="time"
              required
              dir="ltr"
              value={draft.endTime}
              onChange={(e) => setDraft({ ...draft, endTime: e.target.value })}
              className="w-full rounded-2xl border border-pink-200 bg-pink-50/50 px-4 py-3 md:py-3.5 text-center text-sm sm:text-base md:text-lg font-bold text-slate-900 focus:border-pink-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-pink-300/40 dark:border-pink-800 dark:bg-[#2c1234] dark:text-white dark:focus:border-pink-400 transition"
            />
          </div>
        </div>

        {/* סה"כ מכירות + כפתורי הוספה מהירה */}
        <div>
          <label className="mb-1.5 flex items-center gap-2 text-xs sm:text-sm md:text-base font-extrabold text-pink-950 dark:text-pink-200 text-start">
            <Banknote className="h-4 w-4 md:h-5 md:w-5 text-pink-500" />
            <span>סה״כ מכירות במשמרת (₪)</span>
          </label>
          <input
            type="number"
            inputMode="decimal"
            min="0"
            step="0.01"
            placeholder="0"
            dir="ltr"
            value={draft.sales}
            onChange={(e) => setDraft({ ...draft, sales: e.target.value })}
            className="w-full rounded-2xl border border-pink-200 bg-pink-50/50 px-4 py-3 md:py-3.5 text-base sm:text-lg md:text-xl font-black text-slate-900 focus:border-pink-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-pink-300/40 dark:border-pink-800 dark:bg-[#2c1234] dark:text-white dark:focus:border-pink-400 transition"
          />
          <div className="mt-2.5 flex gap-2 sm:gap-3">
            {[500, 1000, 2500].map((amt) => (
              <button
                key={amt}
                type="button"
                onClick={() => handleQuickAddSales(amt)}
                className="flex-1 rounded-2xl border border-pink-200 bg-pink-50/70 py-2 md:py-2.5 text-xs sm:text-sm md:text-base font-extrabold text-pink-900 transition hover:bg-pink-100 active:scale-95 dark:border-pink-800 dark:bg-pink-950/70 dark:text-pink-200 dark:hover:bg-pink-900/60 shadow-sm"
              >
                +₪{amt.toLocaleString()}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* תצוגה מקדימה חיה של המשמרת - ארמון נסיכותי */}
      <div className="mt-5 md:mt-6 rounded-3xl bg-gradient-to-br from-pink-950 via-[#3d0a27] to-slate-950 p-4 sm:p-5 md:p-6 text-white shadow-xl shadow-pink-950/30 border border-pink-800/40">
        <div className="grid grid-cols-3 gap-2 sm:gap-3 text-center">
          <div>
            <div className="text-xs sm:text-sm text-pink-200 font-semibold">סה״כ שעות</div>
            <div className="text-lg sm:text-xl md:text-2xl font-black mt-1">
              {preview.totalHours.toFixed(2)}
            </div>
          </div>
          <div className="border-x border-pink-800/60">
            <div className="text-xs sm:text-sm text-pink-200 font-semibold">סה״כ למשמרת</div>
            <div className="text-lg sm:text-xl md:text-2xl font-black text-pink-300 mt-1">
              <bdi dir="ltr">₪{preview.totalPay.toFixed(2)}</bdi>
            </div>
          </div>
          <div>
            <div className="text-xs sm:text-sm text-pink-200 font-semibold">שעתי משוקלל</div>
            <div className="text-lg sm:text-xl md:text-2xl font-black text-amber-300 mt-1">
              <bdi dir="ltr">₪{preview.effectiveHourlyWage.toFixed(2)}</bdi>
            </div>
          </div>
        </div>

        <div className="mt-3.5 flex justify-between border-t border-pink-800/60 pt-3 text-xs sm:text-sm font-semibold text-pink-200">
          <span>בסיס: ₪{preview.basePay.toFixed(2)}</span>
          <span>נוספות: ₪{preview.overtimePay.toFixed(2)}</span>
          <span>עמלה: ₪{preview.commissionPay.toFixed(2)}</span>
        </div>
      </div>

      <button
        type="submit"
        className="mt-5 md:mt-6 flex w-full items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 py-3.5 md:py-4 text-base sm:text-lg md:text-xl font-black text-white shadow-lg shadow-pink-400/30 transition hover:from-pink-600 hover:to-rose-600 active:scale-[0.99] dark:shadow-pink-950/70"
      >
        <PlusCircle className="h-5 w-5 md:h-6 md:w-6" />
        <span>שמור משמרת</span>
      </button>
    </form>
  );
}
