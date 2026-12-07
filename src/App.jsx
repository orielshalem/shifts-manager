import React, { useState, useEffect, useMemo } from 'react';
import { Calculator, ListOrdered, Settings, Sparkles } from 'lucide-react';
import Header from './components/Header';
import LiveShiftTimer from './components/LiveShiftTimer';
import ShiftForm from './components/ShiftForm';
import SummaryCards from './components/SummaryCards';
import ShiftList from './components/ShiftList';
import SettingsTab from './components/SettingsTab';
import MonthSelector, { formatMonthLabel } from './components/MonthSelector';
import { calculateShiftDetails, round2 } from './utils/israeliLaborLaw';
import { useTheme } from './utils/theme';

const DEFAULT_SETTINGS = {
  baseRate: 40,
  commissionPct: 2,
  regularDayCap: 8,
  shortDayCap: 7,
};

function getTodayStr() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function getCurrentMonthKey() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}`;
}

function computeTotals(items) {
  let totalHours = 0;
  let totalOvertimeHours = 0;
  let totalSales = 0;
  let totalBasePay = 0;
  let totalOvertimePay = 0;
  let totalCommission = 0;
  let totalPay = 0;

  for (const { shift, calc } of items) {
    totalHours = round2(totalHours + calc.totalHours);
    totalOvertimeHours = round2(totalOvertimeHours + calc.ot1Hours + calc.ot2Hours);
    totalSales = round2(totalSales + (Number(shift.sales) || 0));
    totalBasePay = round2(totalBasePay + calc.basePay);
    totalOvertimePay = round2(totalOvertimePay + calc.overtimePay);
    totalCommission = round2(totalCommission + calc.commissionPay);
    totalPay = round2(totalPay + calc.totalPay);
  }

  const avgHourlyWage = totalHours > 0 ? round2(totalPay / totalHours) : 0;

  return {
    shiftCount: items.length,
    totalHours,
    totalOvertimeHours,
    totalSales,
    totalBasePay,
    totalOvertimePay,
    totalCommission,
    totalPay,
    avgHourlyWage,
  };
}

export default function App() {
  const [activeTab, setActiveTab] = useState('add');
  const [selectedMonth, setSelectedMonth] = useState(getCurrentMonthKey);
  const { theme, setTheme, cycleTheme } = useTheme();

  const [settings, setSettings] = useState(() => {
    try {
      const saved = localStorage.getItem('roni_shift_settings');
      return saved ? { ...DEFAULT_SETTINGS, ...JSON.parse(saved) } : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  });

  const [shifts, setShifts] = useState(() => {
    try {
      const saved = localStorage.getItem('roni_shifts_list');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [draft, setDraft] = useState({
    date: getTodayStr(),
    startTime: '09:00',
    endTime: '17:00',
    sales: '',
  });

  useEffect(() => {
    try {
      localStorage.setItem('roni_shift_settings', JSON.stringify(settings));
    } catch {}
  }, [settings]);

  useEffect(() => {
    try {
      localStorage.setItem('roni_shifts_list', JSON.stringify(shifts));
    } catch {}
  }, [shifts]);

  const enrichedShifts = useMemo(
    () =>
      shifts.map((shift) => ({
        shift,
        calc: calculateShiftDetails(shift, settings),
      })),
    [shifts, settings]
  );

  const allAvailableMonths = useMemo(() => {
    const months = shifts
      .map((s) => (s.date ? s.date.slice(0, 7) : ''))
      .filter(Boolean);
    return Array.from(new Set(months)).sort().reverse();
  }, [shifts]);

  const filteredEnrichedShifts = useMemo(() => {
    if (selectedMonth === 'all') return enrichedShifts;
    return enrichedShifts.filter(
      ({ shift }) => shift.date && shift.date.startsWith(selectedMonth)
    );
  }, [enrichedShifts, selectedMonth]);

  const filteredTotals = useMemo(
    () => computeTotals(filteredEnrichedShifts),
    [filteredEnrichedShifts]
  );

  const currentMonthKey = getCurrentMonthKey();
  const currentMonthEnriched = useMemo(
    () =>
      enrichedShifts.filter(
        ({ shift }) => shift.date && shift.date.startsWith(currentMonthKey)
      ),
    [enrichedShifts, currentMonthKey]
  );
  const currentMonthTotals = useMemo(
    () => computeTotals(currentMonthEnriched),
    [currentMonthEnriched]
  );

  const handleAddShift = (newShift) => {
    setShifts((prev) => [newShift, ...prev]);
    setDraft((prev) => ({ ...prev, sales: '' }));
    if (newShift.date) {
      setSelectedMonth(newShift.date.slice(0, 7));
    }
    setActiveTab('history');
  };

  const handleDeleteShift = (id) => {
    setShifts((prev) => prev.filter((s) => s.id !== id));
  };

  const handleCompleteLiveShift = ({ date, startTime, endTime }) => {
    setDraft((prev) => ({ ...prev, date, startTime, endTime }));
    setActiveTab('add');
  };

  const handleResetAll = () => {
    setShifts([]);
    setSettings(DEFAULT_SETTINGS);
    try {
      localStorage.removeItem('roni_shifts_list');
      localStorage.removeItem('roni_shift_settings');
    } catch {}
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50/70 via-[#fff5f8] to-rose-50/40 text-slate-900 pb-24 md:pb-16 dark:from-[#140916] dark:via-[#190b1c] dark:to-[#110513] dark:text-pink-100 transition-colors duration-200">
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        shiftsCount={shifts.length}
        theme={theme}
        cycleTheme={cycleTheme}
      />

      <main className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-5 sm:pt-6 md:pt-8">
        {/* טאב 1: הזנת משמרת (רספונסיבי לדסקטופ ולמובייל) */}
        {activeTab === 'add' && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-7">
            <div className="md:col-span-5 lg:col-span-4 space-y-4 md:space-y-5">
              <LiveShiftTimer onCompleteShift={handleCompleteLiveShift} />

              {/* כרטיס סקירה מהירה לדסקטופ בעיצוב נסיכותי ורוד */}
              <div className="hidden md:block rounded-3xl border border-pink-200/90 bg-white p-6 shadow-sm shadow-pink-100/40 dark:border-pink-900/60 dark:bg-[#200d26] transition-colors">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-base lg:text-lg font-black text-slate-900 dark:text-white flex items-center gap-1.5">
                    <span>סקירת החודש הנוכחי</span>
                    <Sparkles className="h-4 w-4 text-pink-500" />
                  </h3>
                  <span className="rounded-full bg-pink-100 px-3 py-1 text-xs lg:text-sm font-black text-pink-900 dark:bg-pink-950 dark:text-pink-200 border border-pink-200 dark:border-pink-800">
                    {formatMonthLabel(currentMonthKey)}
                  </span>
                </div>
                <div className="space-y-3 text-sm lg:text-base text-slate-600 dark:text-pink-200/90">
                  <div className="flex justify-between py-1.5 border-b border-pink-100 dark:border-pink-900/50">
                    <span>משמרות בחודש:</span>
                    <strong className="text-slate-900 dark:text-white font-extrabold">
                      {currentMonthTotals.shiftCount}
                    </strong>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-pink-100 dark:border-pink-900/50">
                    <span>סה״כ שעות:</span>
                    <strong className="text-slate-900 dark:text-white font-extrabold">
                      {currentMonthTotals.totalHours.toFixed(2)}
                    </strong>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-pink-100 dark:border-pink-900/50">
                    <span>סה״כ מכירות:</span>
                    <strong className="text-slate-900 dark:text-white font-extrabold">
                      <bdi dir="ltr">₪{currentMonthTotals.totalSales.toLocaleString('he-IL', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</bdi>
                    </strong>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-pink-100 dark:border-pink-900/50">
                    <span>שכר משוער לתשלום:</span>
                    <strong className="text-pink-600 dark:text-pink-400 font-black">
                      <bdi dir="ltr">₪{currentMonthTotals.totalPay.toLocaleString('he-IL', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</bdi>
                    </strong>
                  </div>
                  <div className="flex justify-between pt-1.5">
                    <span>שעתי משוקלל:</span>
                    <strong className="text-rose-600 dark:text-rose-400 font-black">
                      <bdi dir="ltr">₪{currentMonthTotals.avgHourlyWage.toFixed(2)}</bdi>
                    </strong>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedMonth(currentMonthKey);
                    setActiveTab('history');
                  }}
                  className="mt-5 w-full rounded-2xl bg-gradient-to-r from-pink-500 to-rose-500 py-3 text-center text-sm lg:text-base font-extrabold text-white shadow-md shadow-pink-300/40 hover:brightness-110 transition active:scale-95"
                >
                  לכל המשמרות של החודש ←
                </button>
              </div>
            </div>

            <div className="md:col-span-7 lg:col-span-8">
              <ShiftForm
                draft={draft}
                setDraft={setDraft}
                settings={settings}
                onAddShift={handleAddShift}
              />
            </div>
          </div>
        )}

        {/* טאב 2: משמרות והיסטוריה חודשית */}
        {activeTab === 'history' && (
          <div className="space-y-4 md:space-y-6">
            {/* בורר חודשים */}
            <MonthSelector
              selectedMonth={selectedMonth}
              onChangeMonth={setSelectedMonth}
              allAvailableMonths={allAvailableMonths}
              shiftsCount={filteredEnrichedShifts.length}
            />

            {/* כרטיסי KPI */}
            <SummaryCards totals={filteredTotals} />

            {/* רשימת המשמרות והסנכרון הישיר ליומן */}
            <ShiftList
              enrichedShifts={filteredEnrichedShifts}
              totals={filteredTotals}
              onDeleteShift={handleDeleteShift}
              selectedMonth={selectedMonth}
              onSelectAllMonths={() => setSelectedMonth('all')}
            />
          </div>
        )}

        {/* טאב 3: הגדרות */}
        {activeTab === 'settings' && (
          <SettingsTab
            settings={settings}
            setSettings={setSettings}
            onResetAll={handleResetAll}
            theme={theme}
            setTheme={setTheme}
          />
        )}
      </main>

      {/* ניווט תחתון מותאם לנייד (מוסתר בדסקטופ) בעיצוב נסיכותי */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 border-t border-pink-200 bg-white/95 backdrop-blur dark:border-pink-900/60 dark:bg-[#1a081e]/95 transition-colors">
        <div className="mx-auto grid max-w-lg grid-cols-3">
          <button
            type="button"
            onClick={() => setActiveTab('add')}
            className={`flex flex-col items-center gap-1 py-3 text-xs font-black transition ${
              activeTab === 'add'
                ? 'text-pink-600 dark:text-pink-400'
                : 'text-slate-400 hover:text-slate-600 dark:text-pink-400/50 dark:hover:text-pink-300'
            }`}
          >
            <Calculator className={`h-5 w-5 ${activeTab === 'add' ? 'text-pink-500 scale-110' : ''}`} />
            <span>הזנת משמרת</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('history')}
            className={`relative flex flex-col items-center gap-1 py-3 text-xs font-black transition ${
              activeTab === 'history'
                ? 'text-pink-600 dark:text-pink-400'
                : 'text-slate-400 hover:text-slate-600 dark:text-pink-400/50 dark:hover:text-pink-300'
            }`}
          >
            <ListOrdered className={`h-5 w-5 ${activeTab === 'history' ? 'text-pink-500 scale-110' : ''}`} />
            <span>משמרות ({shifts.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('settings')}
            className={`flex flex-col items-center gap-1 py-3 text-xs font-black transition ${
              activeTab === 'settings'
                ? 'text-pink-600 dark:text-pink-400'
                : 'text-slate-400 hover:text-slate-600 dark:text-pink-400/50 dark:hover:text-pink-300'
            }`}
          >
            <Settings className={`h-5 w-5 ${activeTab === 'settings' ? 'text-pink-500 scale-110' : ''}`} />
            <span>הגדרות</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
