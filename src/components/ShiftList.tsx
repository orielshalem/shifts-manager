import React, { useState } from 'react';
import {
  Trash2,
  FileSpreadsheet,
  MessageCircle,
  CalendarDays,
  CalendarPlus,
  ExternalLink,
  Sparkles,
} from 'lucide-react';
import { getHebrewDayName } from '../utils/israeliLaborLaw';
import { exportShiftsToCSV, buildWhatsAppSummary } from '../utils/exportHelpers';
import { getGoogleCalendarUrl, openDirectAppleCalendar } from '../utils/calendarHelpers';
import { formatMonthLabel } from '../utils/monthHelpers';
import CalendarSyncModal from './CalendarSyncModal';

export default function ShiftList({
  enrichedShifts,
  totals,
  onDeleteShift,
  selectedMonth = 'all',
  onSelectAllMonths,
}) {
  const [waCopied, setWaCopied] = useState(false);
  const [isCalendarModalOpen, setIsCalendarModalOpen] = useState(false);

  const monthLabel = formatMonthLabel(selectedMonth);

  const handleWhatsAppShare = () => {
    const text = buildWhatsAppSummary(enrichedShifts, totals, monthLabel);
    const waUrl = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    setWaCopied(true);
    setTimeout(() => setWaCopied(false), 2000);
  };

  const handleExportCSV = () => {
    exportShiftsToCSV(enrichedShifts, monthLabel);
  };

  const handleOpenGoogle = (shift, calc) => {
    const url = getGoogleCalendarUrl(shift, calc);
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  const handleOpenApple = (shift, calc) => {
    openDirectAppleCalendar(shift, calc);
  };

  if (enrichedShifts.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-pink-300/80 bg-white p-8 sm:p-12 md:p-16 text-center dark:border-pink-900/60 dark:bg-[#200d26] transition-colors">
        <div className="mx-auto flex h-16 w-16 md:h-20 md:w-20 items-center justify-center rounded-3xl bg-pink-100 text-pink-500 dark:bg-pink-950/70 dark:text-pink-300">
          <CalendarDays className="h-8 w-8 md:h-10 md:w-10" />
        </div>
        <p className="mt-4 text-base sm:text-lg md:text-xl font-black text-slate-800 dark:text-pink-100">
          {selectedMonth === 'all'
            ? 'עדיין לא הוזנו משמרות'
            : `אין משמרות רשומות בחודש ${monthLabel}`}
        </p>
        <p className="mt-1.5 text-xs sm:text-sm md:text-base text-slate-500 dark:text-pink-300/80">
          {selectedMonth === 'all'
            ? 'הזיני משמרת חדשה והחישוב יתבצע אוטומטית לפי חוקי העבודה'
            : 'בחרי חודש אחר בלוח השנה למעלה או עברי לצפייה בכל המשמרות'}
        </p>
        {selectedMonth !== 'all' && onSelectAllMonths && (
          <button
            type="button"
            onClick={onSelectAllMonths}
            className="mt-5 inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-pink-500 to-rose-500 px-5 py-2.5 text-xs sm:text-sm md:text-base font-extrabold text-white shadow-md shadow-pink-300/40 hover:brightness-110 active:scale-95 transition"
          >
            <Sparkles className="h-4 w-4" />
            <span>הצג את כל המשמרות</span>
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* סרגל כפתורי פעולה מוגדל ונסיכותי */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 md:gap-4">
        {/* ייצוא לאקסל */}
        <button
          type="button"
          onClick={handleExportCSV}
          className="flex items-center justify-center gap-2 rounded-2xl border border-pink-200 bg-white py-3 px-4 text-xs sm:text-sm md:text-base font-extrabold text-pink-900 shadow-sm transition hover:bg-pink-50/80 active:scale-95 dark:border-pink-900/60 dark:bg-[#200d26] dark:text-pink-200 dark:hover:bg-pink-950/60"
        >
          <FileSpreadsheet className="h-4 w-4 md:h-5 md:w-5 text-emerald-600 dark:text-emerald-400" />
          <span>ייצוא לאקסל (CSV)</span>
        </button>

        {/* שלח בוואטסאפ */}
        <button
          type="button"
          onClick={handleWhatsAppShare}
          className="flex items-center justify-center gap-2 rounded-2xl bg-[#25D366] py-3 px-4 text-xs sm:text-sm md:text-base font-extrabold text-white shadow-md shadow-emerald-500/20 transition hover:brightness-105 active:scale-95"
        >
          <MessageCircle className="h-4 w-4 md:h-5 md:w-5" />
          <span>{waCopied ? 'נפתח בוואטסאפ...' : 'סיכום בוואטסאפ'}</span>
        </button>

        {/* הוסף ליומן (קפיצה ישירה ללא הורדת קובץ) */}
        <button
          type="button"
          onClick={() => setIsCalendarModalOpen(true)}
          className="flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 py-3 px-4 text-xs sm:text-sm md:text-base font-extrabold text-white shadow-md shadow-pink-300/40 transition hover:from-pink-600 hover:to-rose-600 active:scale-95 dark:shadow-pink-950/60"
        >
          <CalendarPlus className="h-4 w-4 md:h-5 md:w-5" />
          <span>הוסף ליומן (Google / Apple)</span>
        </button>
      </div>

      {/* רשימת כרטיסי משמרות */}
      <div className="space-y-3 md:space-y-4">
        {enrichedShifts.map(({ shift, calc }) => (
          <div
            key={shift.id}
            className="rounded-3xl border border-pink-200/90 bg-white p-4 sm:p-5 md:p-6 shadow-sm shadow-pink-100/40 transition hover:border-pink-300 dark:border-pink-900/60 dark:bg-[#200d26] dark:hover:border-pink-800"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              {/* פרטי תאריך ושעות */}
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="text-base sm:text-lg md:text-xl font-black text-slate-900 dark:text-white">
                    {shift.date.split('-').reverse().join('/')}
                  </span>
                  <span className="rounded-xl bg-pink-100 px-3 py-1 text-xs sm:text-sm md:text-base font-extrabold text-pink-900 dark:bg-pink-950/80 dark:text-pink-300 border border-pink-200/80 dark:border-pink-800/80">
                    יום {getHebrewDayName(shift.date)}
                  </span>
                </div>
                <div className="mt-1.5 text-xs sm:text-sm md:text-base font-semibold text-slate-600 dark:text-pink-200/80">
                  <span dir="ltr" className="font-extrabold text-pink-700 dark:text-pink-300">
                    {shift.startTime} – {shift.endTime}
                  </span>{' '}
                  ({calc.totalHours.toFixed(2)} שע׳) • מכירות: ₪
                  {(Number(shift.sales) || 0).toLocaleString()}
                </div>
              </div>

              {/* שכר כולל ושעתי משוקלל - שימוש ב-text-end במקום text-left (לפי הנחיות RTL) */}
              <div className="flex items-center justify-between sm:flex-col sm:items-end text-end border-t border-pink-100 sm:border-0 pt-2.5 sm:pt-0 dark:border-pink-900/60">
                <div className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-black text-pink-600 dark:text-pink-400">
                  <bdi dir="ltr">₪{calc.totalPay.toFixed(2)}</bdi>
                </div>
                <div className="text-xs sm:text-sm font-extrabold text-slate-500 dark:text-pink-300/80">
                  ₪{calc.effectiveHourlyWage.toFixed(2)} / שעה
                </div>
              </div>
            </div>

            {/* תגיות זיהוי (שבת, לילה, נוספות) */}
            {calc.badges.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {calc.badges.map((b, i) => (
                  <span
                    key={i}
                    className="rounded-xl bg-pink-50 px-2.5 py-1 text-xs md:text-sm font-extrabold text-pink-800 border border-pink-200/80 dark:bg-pink-950/60 dark:text-pink-300 dark:border-pink-900"
                  >
                    {b.label}
                  </span>
                ))}
              </div>
            )}

            {/* פירוט רכיבים וכפתורי פעולה */}
            <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 border-t border-pink-100 pt-3 text-xs sm:text-sm text-slate-600 dark:border-pink-900/60 dark:text-pink-200">
              <div className="flex flex-wrap gap-3 sm:gap-5 font-semibold">
                <span>בסיס: <strong className="text-pink-900 dark:text-pink-100 font-extrabold">₪{calc.basePay.toFixed(2)}</strong></span>
                <span>נוספות: <strong className="text-pink-900 dark:text-pink-100 font-extrabold">₪{calc.overtimePay.toFixed(2)}</strong></span>
                <span>עמלה: <strong className="text-pink-900 dark:text-pink-100 font-extrabold">₪{calc.commissionPay.toFixed(2)}</strong></span>
              </div>

              <div className="flex items-center gap-2 ms-auto sm:ms-0">
                {/* כפתור הוספה ישירה ל-Google Calendar - ללא הורדת קובץ! */}
                <button
                  type="button"
                  onClick={() => handleOpenGoogle(shift, calc)}
                  title="הקפץ ישירות ליומן Google ושמור"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-pink-500 to-rose-500 px-3 py-1.5 md:px-4 md:py-2 text-xs sm:text-sm font-extrabold text-white shadow-sm hover:from-pink-600 hover:to-rose-600 active:scale-95 transition"
                >
                  <span>הוסף ליומן Google</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </button>

                {/* כפתור הוספה ישירה ל-Apple Calendar */}
                <button
                  type="button"
                  onClick={() => handleOpenApple(shift, calc)}
                  title="הקפץ ישירות ליומן Apple / המכשיר"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-pink-300 bg-pink-50 px-3 py-1.5 md:px-4 md:py-2 text-xs sm:text-sm font-extrabold text-pink-900 hover:bg-pink-100 dark:border-pink-800 dark:bg-pink-950/70 dark:text-pink-200 active:scale-95 transition"
                >
                  <span>יומן Apple</span>
                </button>

                {/* מחיקה */}
                <button
                  type="button"
                  onClick={() => onDeleteShift(shift.id)}
                  title="מחק משמרת"
                  className="rounded-xl p-1.5 md:p-2 text-pink-400 transition hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/50 dark:hover:text-rose-400"
                >
                  <Trash2 className="h-4 w-4 md:h-5 md:w-5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* מודאל סנכרון ישיר ליומן */}
      <CalendarSyncModal
        isOpen={isCalendarModalOpen}
        onClose={() => setIsCalendarModalOpen(false)}
        enrichedShifts={enrichedShifts}
        selectedMonth={selectedMonth}
      />
    </div>
  );
}
