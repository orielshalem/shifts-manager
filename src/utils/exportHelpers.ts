import { getHebrewDayName, round2 } from './israeliLaborLaw.js';

export function exportShiftsToCSV(enrichedShifts, monthLabel = '') {
  const headers = [
    'תאריך',
    'יום בשבוע',
    'שעת כניסה',
    'שעת יציאה',
    'סה״כ שעות',
    'שעות רגילות',
    'נוספות א׳ (125%/175%)',
    'נוספות ב׳ (150%/200%)',
    'סה״כ מכירות (₪)',
    'שכר בסיס (₪)',
    'שכר נוספות (₪)',
    'עמלת מכירות (₪)',
    'סה״כ למשמרת (₪)',
    'שכר שעתי משוקלל (₪)',
  ];

  const rows = enrichedShifts.map(({ shift, calc }) => [
    shift.date,
    getHebrewDayName(shift.date),
    shift.startTime,
    shift.endTime,
    calc.totalHours.toFixed(2),
    calc.regularHours.toFixed(2),
    calc.ot1Hours.toFixed(2),
    calc.ot2Hours.toFixed(2),
    round2(Number(shift.sales) || 0).toFixed(2),
    calc.basePay.toFixed(2),
    calc.overtimePay.toFixed(2),
    calc.commissionPay.toFixed(2),
    calc.totalPay.toFixed(2),
    calc.effectiveHourlyWage.toFixed(2),
  ]);

  const csvContent =
    '\uFEFF' +
    [headers, ...rows]
      .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
      .join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  const suffix = monthLabel ? `-${monthLabel.replace(/\s+/g, '-')}` : `-${new Date().toISOString().slice(0, 10)}`;
  link.download = `roni-shifts${suffix}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function buildWhatsAppSummary(enrichedShifts, totals, monthLabel = '') {
  const periodText = monthLabel ? ` (${monthLabel})` : '';
  const lines = [
    `👑 *סיכום משמרות — רוני דוד המלכה${periodText}*`,
    `📅 סה״כ משמרות: ${enrichedShifts.length}`,
    `⏱️ סה״כ שעות: ${totals.totalHours.toFixed(2)} (מתוכן ${totals.totalOvertimeHours.toFixed(2)} נוספות)`,
    `🛍️ סה״כ מכירות: ₪${totals.totalSales.toLocaleString('he-IL', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
    `💰 שכר בסיס + נוספות: ₪${round2(totals.totalBasePay + totals.totalOvertimePay).toLocaleString('he-IL', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
    `✨ עמלות מכירה: ₪${totals.totalCommission.toLocaleString('he-IL', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
    `🏆 *סה״כ לתשלום: ₪${totals.totalPay.toLocaleString('he-IL', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}*`,
    `⚡ ממוצע שעתי משוקלל: ₪${totals.avgHourlyWage.toFixed(2)}/שעה`,
  ];
  return lines.join('\n');
}
