import React from 'react';
import { Calendar as CalendarIcon, X, ExternalLink, Sparkles, Smartphone, Check } from 'lucide-react';
import { getGoogleCalendarUrl, openDirectAppleCalendar } from '../utils/calendarHelpers';
import { formatMonthLabel } from '../utils/monthHelpers';
import { getHebrewDayName } from '../utils/israeliLaborLaw';

export default function CalendarSyncModal({ isOpen, onClose, enrichedShifts, selectedMonth }) {
  if (!isOpen) return null;

  const monthLabel = formatMonthLabel(selectedMonth);
  const shiftCount = enrichedShifts.length;
  const latestShift = enrichedShifts[0];

  const handleOpenGoogle = (shift, calc) => {
    const url = getGoogleCalendarUrl(shift, calc);
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  const handleOpenApple = (shift, calc) => {
    openDirectAppleCalendar(shift, calc);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-lg rounded-3xl border border-pink-200 bg-white p-5 sm:p-6 shadow-2xl dark:border-pink-900/60 dark:bg-[#200f24] transition-colors">
        {/* כפתור סגירה */}
        <button
          type="button"
          onClick={onClose}
          className="absolute inset-inline-end-4 top-4 rounded-xl p-2 text-pink-400 hover:bg-pink-50 hover:text-pink-600 dark:hover:bg-pink-950/60 dark:hover:text-pink-300 transition"
        >
          <X className="h-5 w-5" />
        </button>

        {/* כותרת נסיכותית */}
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-400 to-rose-500 text-white shadow-md shadow-pink-300/40 dark:shadow-pink-950/60">
            <CalendarIcon className="h-6 w-6" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h3 className="text-lg sm:text-xl font-black text-slate-900 dark:text-pink-100">
                הוספה מהירה ליומן
              </h3>
              <Sparkles className="h-4 w-4 text-pink-500" />
            </div>
            <p className="text-xs sm:text-sm text-pink-700 dark:text-pink-300">
              ללא הורדת קבצים • נפתח ישירות ביומן מוכן לשמירה!
            </p>
          </div>
        </div>

        {/* הסבר מהיר */}
        <div className="mt-4 rounded-2xl border border-pink-100 bg-pink-50/70 p-3.5 text-xs sm:text-sm text-pink-900 dark:border-pink-900/50 dark:bg-pink-950/40 dark:text-pink-200">
          <p className="font-bold flex items-center gap-1.5">
            <Smartphone className="h-4 w-4 text-pink-500" />
            <span>איך זה עובד?</span>
          </p>
          <p className="mt-1 text-slate-600 dark:text-pink-200/80">
            לחיצה על הכפתור מקפיצה אותך ישר ליומן כשהשעות, התאריך, המכירות והשכר כבר מלאים — כל מה שנשאר זה רק ללחוץ <strong>"שמור"</strong> (Save) או <strong>"הוסף"</strong>!
          </p>
        </div>

        {/* כפתור הוספה מהירה למשמרת האחרונה אם קיימת */}
        {latestShift && (
          <div className="mt-4">
            <button
              type="button"
              onClick={() => handleOpenGoogle(latestShift.shift, latestShift.calc)}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 py-3.5 px-4 text-sm sm:text-base font-extrabold text-white shadow-lg shadow-pink-300/40 hover:from-pink-600 hover:to-rose-600 active:scale-[0.98] transition dark:shadow-pink-950/70"
            >
              <ExternalLink className="h-4 w-4" />
              <span>הוסף את המשמרת האחרונה ל-Google Calendar</span>
            </button>
          </div>
        )}

        {/* רשימת המשמרות של החודש עם כפתורי הקפצה ישירים */}
        <div className="mt-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs sm:text-sm font-extrabold text-slate-800 dark:text-pink-200">
              משמרות {monthLabel} ({shiftCount})
            </span>
            <span className="text-[11px] text-pink-600 dark:text-pink-400 font-semibold">
              בחרי משמרת להוספה:
            </span>
          </div>

          <div className="max-h-56 overflow-y-auto space-y-2 pe-1">
            {enrichedShifts.length === 0 ? (
              <p className="text-center py-6 text-xs text-slate-500 dark:text-pink-300">
                אין משמרות רשומות בחודש זה
              </p>
            ) : (
              enrichedShifts.map(({ shift, calc }) => (
                <div
                  key={shift.id}
                  className="flex items-center justify-between gap-2 rounded-xl border border-pink-100 bg-white p-2.5 shadow-sm dark:border-pink-900/40 dark:bg-[#28132d]"
                >
                  <div>
                    <div className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">
                      {shift.date.split('-').reverse().join('/')} (יום {getHebrewDayName(shift.date)})
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-pink-300">
                      <span dir="ltr">{shift.startTime} – {shift.endTime}</span> • ₪{calc.totalPay.toFixed(2)}
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {/* כפתור Google Calendar */}
                    <button
                      type="button"
                      onClick={() => handleOpenGoogle(shift, calc)}
                      title="הקפץ ל-Google Calendar"
                      className="inline-flex items-center gap-1 rounded-xl bg-pink-500 px-2.5 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-pink-600 active:scale-95 transition"
                    >
                      <span>Google</span>
                      <ExternalLink className="h-3 w-3" />
                    </button>

                    {/* כפתור Apple Calendar */}
                    <button
                      type="button"
                      onClick={() => handleOpenApple(shift, calc)}
                      title="הקפץ ליומן Apple / המכשיר"
                      className="inline-flex items-center gap-1 rounded-xl border border-pink-200 bg-pink-50 px-2.5 py-1.5 text-xs font-bold text-pink-800 hover:bg-pink-100 dark:border-pink-800 dark:bg-pink-950/70 dark:text-pink-200 transition"
                    >
                      <span>Apple</span>
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* כפתור סגירה תחתון */}
        <div className="mt-5">
          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-2xl border border-pink-200 bg-pink-50/50 py-2.5 text-xs sm:text-sm font-bold text-pink-800 hover:bg-pink-100 dark:border-pink-900 dark:bg-pink-950/40 dark:text-pink-300 dark:hover:bg-pink-900/50 transition"
          >
            סגור
          </button>
        </div>
      </div>
    </div>
  );
}
