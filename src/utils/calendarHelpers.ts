// כלי עזר לסנכרון ישיר ליומן (Google Calendar, Apple Calendar, Outlook) - קפיצה ישירה ליומן ללא הורדת קבצים!

import { getHebrewDayName } from './israeliLaborLaw.js';

function formatICSDate(dateStr, timeStr) {
  // dateStr: YYYY-MM-DD, timeStr: HH:mm
  const [y, m, d] = dateStr.split('-');
  const [hh, mm] = timeStr.split(':');
  return `${y}${m}${d}T${hh}${mm}00`;
}

function getNextDayStr(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number);
  const nextDay = new Date(y, m - 1, d + 1);
  const pad = (n) => String(n).padStart(2, '0');
  return `${nextDay.getFullYear()}-${pad(nextDay.getMonth() + 1)}-${pad(nextDay.getDate())}`;
}

export function getGoogleCalendarUrl(shift, calc: Record<string, number | undefined> = {}) {
  if (!shift?.date || !shift?.startTime || !shift?.endTime) return '';

  const isOvernight = shift.endTime <= shift.startTime;
  const endDateStr = isOvernight ? getNextDayStr(shift.date) : shift.date;

  const startUtc = formatICSDate(shift.date, shift.startTime);
  const endUtc = formatICSDate(endDateStr, shift.endTime);

  const dayName = getHebrewDayName(shift.date);
  const totalHoursStr = calc.totalHours ? `${calc.totalHours.toFixed(2)} שע׳` : '';
  const totalPayStr = calc.totalPay ? `₪${calc.totalPay.toFixed(2)}` : '';
  const salesStr = Number(shift.sales) ? `₪${Number(shift.sales).toLocaleString()}` : '';

  const title = `משמרת רוני המלכה 👑 (${shift.startTime} - ${shift.endTime}${totalHoursStr ? ` • ${totalHoursStr}` : ''})`;

  const detailsLines = [
    `👑 משמרת רוני דוד המלכה`,
    `📅 תאריך: ${shift.date} (יום ${dayName})`,
    `⏱️ שעות: ${shift.startTime} – ${shift.endTime} (${totalHoursStr})`,
    salesStr ? `🛍️ מכירות במשמרת: ${salesStr}` : '',
    totalPayStr ? `💰 שכר משוער לתשלום: ${totalPayStr}` : '',
    calc.basePay ? `• בסיס: ₪${calc.basePay.toFixed(2)}` : '',
    calc.overtimePay ? `• שעות נוספות: ₪${calc.overtimePay.toFixed(2)}` : '',
    calc.commissionPay ? `• עמלות: ₪${calc.commissionPay.toFixed(2)}` : '',
  ].filter(Boolean);

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${startUtc}/${endUtc}`,
    details: detailsLines.join('\n'),
    location: 'עבודה',
    ctz: 'Asia/Jerusalem',
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function getOutlookCalendarUrl(shift, calc: Record<string, number | undefined> = {}) {
  if (!shift?.date || !shift?.startTime || !shift?.endTime) return '';

  const isOvernight = shift.endTime <= shift.startTime;
  const endDateStr = isOvernight ? getNextDayStr(shift.date) : shift.date;

  const startIso = `${shift.date}T${shift.startTime}:00`;
  const endIso = `${endDateStr}T${shift.endTime}:00`;

  const dayName = getHebrewDayName(shift.date);
  const totalHoursStr = calc.totalHours ? `${calc.totalHours.toFixed(2)} שע׳` : '';
  const title = `משמרת רוני המלכה 👑 (${shift.startTime} - ${shift.endTime})`;

  const details = `משמרת: ${shift.date} (יום ${dayName})\nשעות: ${shift.startTime} - ${shift.endTime} (${totalHoursStr})\nשכר משוער: ₪${calc.totalPay?.toFixed(2) || '0'}`;

  const params = new URLSearchParams({
    path: '/calendar/action/compose',
    rru: 'addevent',
    subject: title,
    startdt: startIso,
    enddt: endIso,
    body: details,
    location: 'עבודה',
  });

  return `https://outlook.live.com/calendar/0/deeplink/compose?${params.toString()}`;
}

export function openDirectAppleCalendar(shift, calc: Record<string, number | undefined> = {}) {
  if (!shift?.date || !shift?.startTime || !shift?.endTime) return;

  const isOvernight = shift.endTime <= shift.startTime;
  const endDateStr = isOvernight ? getNextDayStr(shift.date) : shift.date;

  const dtStart = formatICSDate(shift.date, shift.startTime);
  const dtEnd = formatICSDate(endDateStr, shift.endTime);

  const title = `משמרת רוני המלכה 👑 (${shift.startTime}-${shift.endTime})`;
  const dayName = getHebrewDayName(shift.date);
  const description = `משמרת יום ${dayName} (${shift.date})\\nשעות: ${shift.startTime} - ${shift.endTime}\\nשכר משוער: ₪${calc.totalPay?.toFixed(2) || '0'}`;

  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Roni Queen Shifts//HE',
    'BEGIN:VEVENT',
    `DTSTART;TZID=Asia/Jerusalem:${dtStart}`,
    `DTEND;TZID=Asia/Jerusalem:${dtEnd}`,
    `SUMMARY:${title}`,
    `DESCRIPTION:${description}`,
    'LOCATION:עבודה',
    'STATUS:CONFIRMED',
    'BEGIN:VALARM',
    'TRIGGER:-PT30M',
    'ACTION:DISPLAY',
    'DESCRIPTION:תזכורת למשמרת',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  // שימוש ב-Data URI להקפצת ממשק היומן ישירות במכשיר (iOS / macOS)
  const dataUri = `data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}`;
  window.open(dataUri, '_blank');
}
