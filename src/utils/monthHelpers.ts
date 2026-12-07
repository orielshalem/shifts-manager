export const HEBREW_MONTHS = [
  'ינואר',
  'פברואר',
  'מרץ',
  'אפריל',
  'מאי',
  'יוני',
  'יולי',
  'אוגוסט',
  'ספטמבר',
  'אוקטובר',
  'נובמבר',
  'דצמבר',
];

export function formatMonthLabel(monthKey) {
  if (!monthKey || monthKey === 'all') return 'כל הזמנים';
  const [yearStr, monthStr] = monthKey.split('-');
  const monthIdx = parseInt(monthStr, 10) - 1;
  const monthName = HEBREW_MONTHS[monthIdx] || monthStr;
  return `${monthName} ${yearStr}`;
}
