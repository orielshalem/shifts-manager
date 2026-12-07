import React from 'react';
import { Wallet, Clock, TrendingUp, Award, Sparkles } from 'lucide-react';

export default function SummaryCards({ totals }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-5">
      {/* כרטיס 1: סה״כ הכנסות - ורוד נסיכותי זוהר */}
      <div className="rounded-3xl border border-pink-300/80 bg-gradient-to-br from-pink-100/80 via-rose-50/60 to-white p-4 sm:p-5 md:p-6 shadow-sm shadow-pink-100/50 dark:border-pink-800/60 dark:from-[#311138] dark:via-[#250d2c] dark:to-[#1a081f] transition-all">
        <div className="flex items-center justify-between">
          <span className="text-xs sm:text-sm md:text-base font-extrabold text-pink-900 dark:text-pink-200 flex items-center gap-1">
            <span>סה״כ הכנסות</span>
            <Sparkles className="h-3.5 w-3.5 text-pink-500" />
          </span>
          <div className="flex h-8 w-8 sm:h-9 sm:w-9 md:h-11 md:w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-500 to-rose-600 text-white shadow-md shadow-pink-400/30">
            <Wallet className="h-4 w-4 md:h-5 md:w-5" />
          </div>
        </div>
        <div className="mt-2.5 text-2xl sm:text-3xl md:text-4xl font-black text-pink-950 dark:text-pink-100 tracking-tight">
          <bdi dir="ltr">₪{totals.totalPay.toLocaleString('he-IL', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</bdi>
        </div>
        <div className="mt-1.5 text-xs sm:text-sm font-semibold text-pink-700 dark:text-pink-300">
          כולל ₪{totals.totalCommission.toFixed(2)} עמלות
        </div>
      </div>

      {/* כרטיס 2: שעתי משוקלל */}
      <div className="rounded-3xl border border-rose-300/80 bg-gradient-to-br from-rose-100/80 via-pink-50/60 to-white p-4 sm:p-5 md:p-6 shadow-sm shadow-pink-100/50 dark:border-pink-800/60 dark:from-[#35102d] dark:via-[#280c26] dark:to-[#1a081f] transition-all">
        <div className="flex items-center justify-between">
          <span className="text-xs sm:text-sm md:text-base font-extrabold text-rose-900 dark:text-pink-200">
            שעתי משוקלל
          </span>
          <div className="flex h-8 w-8 sm:h-9 sm:w-9 md:h-11 md:w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-500 to-pink-600 text-white shadow-md shadow-rose-400/30">
            <TrendingUp className="h-4 w-4 md:h-5 md:w-5" />
          </div>
        </div>
        <div className="mt-2.5 text-2xl sm:text-3xl md:text-4xl font-black text-rose-950 dark:text-pink-100 tracking-tight">
          <bdi dir="ltr">₪{totals.avgHourlyWage.toFixed(2)}</bdi>
        </div>
        <div className="mt-1.5 text-xs sm:text-sm font-semibold text-rose-700 dark:text-pink-300">
          ממוצע בפועל לשעה
        </div>
      </div>

      {/* כרטיס 3: סה״כ שעות */}
      <div className="rounded-3xl border border-pink-200/90 bg-white p-4 sm:p-5 md:p-6 shadow-sm shadow-pink-100/30 dark:border-pink-900/60 dark:bg-[#200d26] transition-all">
        <div className="flex items-center justify-between">
          <span className="text-xs sm:text-sm md:text-base font-extrabold text-slate-700 dark:text-pink-200">
            סה״כ שעות
          </span>
          <div className="flex h-8 w-8 sm:h-9 sm:w-9 md:h-11 md:w-11 items-center justify-center rounded-2xl bg-pink-100 text-pink-700 dark:bg-pink-950/80 dark:text-pink-300">
            <Clock className="h-4 w-4 md:h-5 md:w-5" />
          </div>
        </div>
        <div className="mt-2.5 text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
          {totals.totalHours.toFixed(2)}
        </div>
        <div className="mt-1.5 text-xs sm:text-sm font-medium text-slate-500 dark:text-pink-300/80">
          מתוכן {totals.totalOvertimeHours.toFixed(2)} נוספות
        </div>
      </div>

      {/* כרטיס 4: סה״כ מכירות */}
      <div className="rounded-3xl border border-pink-200/90 bg-white p-4 sm:p-5 md:p-6 shadow-sm shadow-pink-100/30 dark:border-pink-900/60 dark:bg-[#200d26] transition-all">
        <div className="flex items-center justify-between">
          <span className="text-xs sm:text-sm md:text-base font-extrabold text-slate-700 dark:text-pink-200">
            סה״כ מכירות
          </span>
          <div className="flex h-8 w-8 sm:h-9 sm:w-9 md:h-11 md:w-11 items-center justify-center rounded-2xl bg-pink-100 text-pink-700 dark:bg-pink-950/80 dark:text-pink-300">
            <Award className="h-4 w-4 md:h-5 md:w-5" />
          </div>
        </div>
        <div className="mt-2.5 text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
          <bdi dir="ltr">₪{totals.totalSales.toLocaleString('he-IL', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</bdi>
        </div>
        <div className="mt-1.5 text-xs sm:text-sm font-medium text-slate-500 dark:text-pink-300/80">
          {totals.shiftCount} {totals.shiftCount === 1 ? 'משמרת רשומה' : 'משמרות רשומות'}
        </div>
      </div>
    </div>
  );
}
