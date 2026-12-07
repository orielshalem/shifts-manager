// מנוע חישוב שכר, שעות נוספות, שבת וחגי ישראל לפי חוק שעות עבודה ומנוחה

export const round2 = (num) => {
  if (!Number.isFinite(num)) return 0;
  return Math.round((num + Number.EPSILON) * 100) / 100;
};

const HEBREW_DAYS = ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'];

export function getHebrewDayName(dateStr) {
  if (!dateStr) return '';
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  return HEBREW_DAYS[dt.getDay()] || '';
}

function getHebrewCalendarParts(dateObj) {
  try {
    const parts = new Intl.DateTimeFormat('en-u-ca-hebrew', {
      month: 'long',
      day: 'numeric',
    }).formatToParts(dateObj);
    const month = parts.find((p) => p.type === 'month')?.value || '';
    const day = Number(parts.find((p) => p.type === 'day')?.value || 0);
    return { month, day };
  } catch {
    return { month: '', day: 0 };
  }
}

export function getIsraeliHolidayInfo(dateObj) {
  const { month, day } = getHebrewCalendarParts(dateObj);
  if (!month || !day) return { isHoliday: false, isErevHoliday: false, name: '' };

  // ימי שבתון רשמיים בישראל
  const holidays = [
    { month: 'Tishri', day: 1, name: 'ראש השנה א׳' },
    { month: 'Tishri', day: 2, name: 'ראש השנה ב׳' },
    { month: 'Tishri', day: 10, name: 'יום כיפור' },
    { month: 'Tishri', day: 15, name: 'סוכות' },
    { month: 'Tishri', day: 22, name: 'שמחת תורה' },
    { month: 'Nisan', day: 15, name: 'פסח (חג ראשון)' },
    { month: 'Nisan', day: 21, name: 'שביעי של פסח' },
    { month: 'Sivan', day: 6, name: 'שבועות' },
    { month: 'Iyar', day: 5, name: 'יום העצמאות' },
  ];

  const erevHolidays = [
    { month: 'Elul', day: 29, name: 'ערב ראש השנה' },
    { month: 'Tishri', day: 9, name: 'ערב יום כיפור' },
    { month: 'Tishri', day: 14, name: 'ערב סוכות' },
    { month: 'Tishri', day: 21, name: 'ערב שמחת תורה' },
    { month: 'Nisan', day: 14, name: 'ערב פסח' },
    { month: 'Nisan', day: 20, name: 'ערב שביעי של פסח' },
    { month: 'Sivan', day: 5, name: 'ערב שבועות' },
  ];

  const foundHoliday = holidays.find((h) => h.month === month && h.day === day);
  if (foundHoliday) {
    return { isHoliday: true, isErevHoliday: false, name: foundHoliday.name };
  }

  const foundErev = erevHolidays.find((h) => h.month === month && h.day === day);
  if (foundErev) {
    return { isHoliday: false, isErevHoliday: true, name: foundErev.name };
  }

  return { isHoliday: false, isErevHoliday: false, name: '' };
}

// שעת כניסת שבת משוערת בישראל לפי חודש (חורף 16:30, קיץ 17:30)
function getShabbatStartMinutes(month1to12) {
  const isSummer = month1to12 >= 4 && month1to12 <= 9;
  return isSummer ? 17 * 60 + 30 : 16 * 60 + 30;
}

function parseTimeToMinutes(timeStr) {
  if (!timeStr || !timeStr.includes(':')) return null;
  const [h, m] = timeStr.split(':').map(Number);
  if (Number.isNaN(h) || Number.isNaN(m)) return null;
  return h * 60 + m;
}

// חישוב דקות שחופפות לטווח הלילה 22:00 עד 06:00 (לפי חוק שעות עבודה ומנוחה)
function getNightMinutes(startMin, durationMin) {
  let nightMins = 0;
  for (let offset = 0; offset < durationMin; offset++) {
    const minuteOfDay = (startMin + offset) % 1440;
    if (minuteOfDay >= 22 * 60 || minuteOfDay < 6 * 60) {
      nightMins++;
    }
  }
  return nightMins;
}

export function calculateShiftDetails(shift, settings) {
  const baseRate = Number(settings?.baseRate ?? 40);
  const commissionPct = Number(settings?.commissionPct ?? 2);
  const regularDayCap = Number(settings?.regularDayCap ?? 8);
  const shortDayCap = Number(settings?.shortDayCap ?? 7);

  const { date, startTime, endTime, sales } = shift;
  const salesNum = Math.max(0, Number(sales) || 0);

  const startMin = parseTimeToMinutes(startTime);
  const endMinRaw = parseTimeToMinutes(endTime);

  if (!date || startMin === null || endMinRaw === null) {
    return {
      totalHours: 0,
      regularHours: 0,
      ot1Hours: 0,
      ot2Hours: 0,
      weekdayHours: 0,
      shabbatHours: 0,
      basePay: 0,
      overtimePay: 0,
      commissionPay: round2(salesNum * (commissionPct / 100)),
      totalPay: round2(salesNum * (commissionPct / 100)),
      effectiveHourlyWage: 0,
      isNightShift: false,
      isShabbatOrHoliday: false,
      isShortDay: false,
      dayCapUsed: regularDayCap,
      badges: [],
    };
  }

  let endMin = endMinRaw;
  if (endMin <= startMin) {
    endMin += 1440; // מעבר חצות
  }
  const durationMin = endMin - startMin;
  const totalHours = round2(durationMin / 60);

  const [y, m, d] = date.split('-').map(Number);
  const dateObj = new Date(y, m - 1, d);
  const dayOfWeek = dateObj.getDay(); // 0 = ראשון, 5 = שישי, 6 = שבת
  const nextDateObj = new Date(y, m - 1, d + 1);

  const holidayToday = getIsraeliHolidayInfo(dateObj);
  const holidayTomorrow = getIsraeliHolidayInfo(nextDateObj);

  const nightMins = getNightMinutes(startMin, durationMin);
  const isNightShift = nightMins >= 120; // לפחות שעתיים בין 22:00 ל-06:00
  const isFriday = dayOfWeek === 5;
  const isSaturday = dayOfWeek === 6;
  const isShortDay = isNightShift || isFriday || holidayToday.isErevHoliday;
  const dayCapUsed = isShortDay ? shortDayCap : regularDayCap;

  // בדיקה דקה-אחר-דקה אילו דקות חלות בשבת/חג (150%+) ואילו בחול (100%+)
  const shabbatEntryMin = getShabbatStartMinutes(m);
  const shabbatExitMin = 20 * 60 + 30; // מוצאי שבת/חג 20:30

  let shabbatMins = 0;
  let weekdayMins = 0;

  for (let offset = 0; offset < durationMin; offset++) {
    const absMin = startMin + offset;
    const isNextDay = absMin >= 1440;
    const minInDay = absMin % 1440;
    const curDow = isNextDay ? (dayOfWeek + 1) % 7 : dayOfWeek;
    const curHoliday = isNextDay ? holidayTomorrow : holidayToday;

    let isShabMin = false;
    if (curHoliday.isHoliday) {
      isShabMin = true;
    } else if (curHoliday.isErevHoliday && minInDay >= shabbatEntryMin) {
      isShabMin = true;
    } else if (curDow === 6 && minInDay < shabbatExitMin) {
      isShabMin = true;
    } else if (curDow === 5 && minInDay >= shabbatEntryMin) {
      isShabMin = true;
    }

    if (isShabMin) {
      shabbatMins++;
    } else {
      weekdayMins++;
    }
  }

  // חישוב שכר שעה-אחר-שעה כדי למנוע עיוות במשמרות שחוצות כניסת שבת
  let basePayRaw = 0;
  let overtimePayRaw = 0;
  let regMinsCount = 0;
  let ot1MinsCount = 0;
  let ot2MinsCount = 0;

  const capMins = dayCapUsed * 60;
  const ot1CapMins = (dayCapUsed + 2) * 60;

  for (let offset = 0; offset < durationMin; offset++) {
    const absMin = startMin + offset;
    const isNextDay = absMin >= 1440;
    const minInDay = absMin % 1440;
    const curDow = isNextDay ? (dayOfWeek + 1) % 7 : dayOfWeek;
    const curHoliday = isNextDay ? holidayTomorrow : holidayToday;

    const isShabMin =
      curHoliday.isHoliday ||
      (curHoliday.isErevHoliday && minInDay >= shabbatEntryMin) ||
      (curDow === 6 && minInDay < shabbatExitMin) ||
      (curDow === 5 && minInDay >= shabbatEntryMin);

    const shabAddon = isShabMin ? 0.5 : 0; // +50% בשבת/חג

    if (offset < capMins) {
      regMinsCount++;
      basePayRaw += (baseRate * (1 + shabAddon)) / 60;
    } else if (offset < ot1CapMins) {
      ot1MinsCount++;
      // שעתיים נוספות ראשונות: 125% בחול, 175% בשבת/חג
      overtimePayRaw += (baseRate * (1.25 + shabAddon)) / 60;
    } else {
      ot2MinsCount++;
      // שעה נוספת שלישית ואילך: 150% בחול, 200% בשבת/חג
      overtimePayRaw += (baseRate * (1.5 + shabAddon)) / 60;
    }
  }

  const regularHours = round2(regMinsCount / 60);
  const ot1Hours = round2(ot1MinsCount / 60);
  const ot2Hours = round2(ot2MinsCount / 60);
  const weekdayHours = round2(weekdayMins / 60);
  const shabbatHours = round2(shabbatMins / 60);

  const basePay = round2(basePayRaw);
  const overtimePay = round2(overtimePayRaw);
  const commissionPay = round2(salesNum * (commissionPct / 100));
  const totalPay = round2(basePay + overtimePay + commissionPay);
  const effectiveHourlyWage = totalHours > 0 ? round2(totalPay / totalHours) : 0;

  const badges = [];
  if (holidayToday.isHoliday) badges.push({ label: holidayToday.name + ' (150%)', color: 'amber' });
  else if (isSaturday && shabbatMins > 0) badges.push({ label: 'שבת (150%)', color: 'amber' });
  else if (shabbatMins > 0) badges.push({ label: 'כולל שעות שבת', color: 'amber' });

  if (isNightShift) badges.push({ label: 'משמרת לילה (תקן 7 שע׳)', color: 'indigo' });
  else if (isFriday || holidayToday.isErevHoliday) badges.push({ label: 'ערב שבת/חג (תקן 7 שע׳)', color: 'sky' });

  if (ot1Hours + ot2Hours > 0) {
    badges.push({ label: `נוספות: ${round2(ot1Hours + ot2Hours)} שע׳`, color: 'purple' });
  }

  return {
    totalHours,
    regularHours,
    ot1Hours,
    ot2Hours,
    weekdayHours,
    shabbatHours,
    basePay,
    overtimePay,
    commissionPay,
    totalPay,
    effectiveHourlyWage,
    isNightShift,
    isShabbatOrHoliday: shabbatMins > 0,
    isShortDay,
    dayCapUsed,
    badges,
  };
}
