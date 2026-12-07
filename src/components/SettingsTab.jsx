import React from 'react';
import { RotateCcw, ShieldCheck, Moon, Sun, Laptop, Crown, Sparkles, Smartphone } from 'lucide-react';

export default function SettingsTab({
  settings,
  setSettings,
  onResetAll,
  theme,
  setTheme,
}) {
  const handleResetWithConfirm = () => {
    if (window.confirm('האם את בטוחה שברצונך לאפס את כל המשמרות וההגדרות? הפעולה אינה ניתנת לביטול.')) {
      onResetAll();
    }
  };

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        {/* הגדרות שכר ועמלות */}
        <div className="rounded-3xl border border-pink-200/90 bg-white p-5 sm:p-6 md:p-8 shadow-sm shadow-pink-100/40 dark:border-pink-900/60 dark:bg-[#200d26] transition-colors">
          <h2 className="mb-4 text-lg sm:text-xl md:text-2xl font-black text-slate-900 dark:text-pink-100 flex items-center gap-2">
            <span>הגדרות שכר ועמלות</span>
            <Crown className="h-5 w-5 text-pink-500" />
          </h2>

          <div className="space-y-4 md:space-y-5">
            <div>
              <label className="mb-1.5 block text-xs sm:text-sm md:text-base font-extrabold text-pink-950 dark:text-pink-200 text-start">
                שכר בסיס לשעה (₪)
              </label>
              <input
                type="number"
                step="0.01"
                dir="ltr"
                value={settings.baseRate}
                onChange={(e) =>
                  setSettings({ ...settings, baseRate: Number(e.target.value) || 0 })
                }
                className="w-full rounded-2xl border border-pink-200 bg-pink-50/50 px-4 py-3 md:py-3.5 text-base sm:text-lg md:text-xl font-black text-slate-900 focus:border-pink-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-pink-300/40 dark:border-pink-800 dark:bg-[#2c1234] dark:text-white dark:focus:border-pink-400 transition"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs sm:text-sm md:text-base font-extrabold text-pink-950 dark:text-pink-200 text-start">
                אחוז עמלה ממכירות (%)
              </label>
              <input
                type="number"
                step="0.1"
                dir="ltr"
                value={settings.commissionPct}
                onChange={(e) =>
                  setSettings({ ...settings, commissionPct: Number(e.target.value) || 0 })
                }
                className="w-full rounded-2xl border border-pink-200 bg-pink-50/50 px-4 py-3 md:py-3.5 text-base sm:text-lg md:text-xl font-black text-slate-900 focus:border-pink-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-pink-300/40 dark:border-pink-800 dark:bg-[#2c1234] dark:text-white dark:focus:border-pink-400 transition"
              />
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div>
                <label className="mb-1.5 block text-xs sm:text-sm md:text-base font-extrabold text-pink-950 dark:text-pink-200 text-start">
                  תקן יום רגיל (שעות)
                </label>
                <input
                  type="number"
                  step="0.5"
                  dir="ltr"
                  value={settings.regularDayCap}
                  onChange={(e) =>
                    setSettings({ ...settings, regularDayCap: Number(e.target.value) || 8 })
                  }
                  className="w-full rounded-2xl border border-pink-200 bg-pink-50/50 px-4 py-3 md:py-3.5 text-base sm:text-lg md:text-xl font-black text-slate-900 focus:border-pink-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-pink-300/40 dark:border-pink-800 dark:bg-[#2c1234] dark:text-white dark:focus:border-pink-400 transition"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs sm:text-sm md:text-base font-extrabold text-pink-950 dark:text-pink-200 text-start">
                  תקן לילה / שישי (שעות)
                </label>
                <input
                  type="number"
                  step="0.5"
                  dir="ltr"
                  value={settings.shortDayCap}
                  onChange={(e) =>
                    setSettings({ ...settings, shortDayCap: Number(e.target.value) || 7 })
                  }
                  className="w-full rounded-2xl border border-pink-200 bg-pink-50/50 px-4 py-3 md:py-3.5 text-base sm:text-lg md:text-xl font-black text-slate-900 focus:border-pink-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-pink-300/40 dark:border-pink-800 dark:bg-[#2c1234] dark:text-white dark:focus:border-pink-400 transition"
                />
              </div>
            </div>
          </div>
        </div>

        {/* ערכת נושא וחוקי עבודה */}
        <div className="space-y-4 md:space-y-6">
          {/* בחירת ערכת נושא נסיכותית */}
          <div className="rounded-3xl border border-pink-200/90 bg-white p-5 sm:p-6 md:p-8 shadow-sm shadow-pink-100/40 dark:border-pink-900/60 dark:bg-[#200d26] transition-colors">
            <h2 className="mb-2 text-lg sm:text-xl md:text-2xl font-black text-slate-900 dark:text-pink-100 flex items-center gap-2">
              <span>מצב תצוגה נסיכותי</span>
              <Sparkles className="h-5 w-5 text-pink-500" />
            </h2>
            <p className="mb-4 text-xs sm:text-sm md:text-base text-slate-600 dark:text-pink-300/90">
              התאמת הממשק למצב יום ורוד, לילה נסיכותי או לפי הגדרת המערכת
            </p>

            <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={() => setTheme('system')}
                className={`flex flex-col items-center gap-2 rounded-2xl border p-3 md:p-4 text-xs sm:text-sm md:text-base font-extrabold transition active:scale-95 ${
                  theme === 'system'
                    ? 'border-pink-500 bg-pink-100/80 text-pink-950 dark:bg-pink-950/80 dark:border-pink-500 dark:text-pink-200 shadow-sm'
                    : 'border-pink-200 bg-pink-50/40 text-slate-600 hover:bg-pink-100/50 dark:border-pink-900 dark:bg-pink-950/30 dark:text-pink-300'
                }`}
              >
                <Laptop className="h-5 w-5 md:h-6 md:w-6 text-pink-500" />
                <span>לפי מערכת</span>
              </button>

              <button
                type="button"
                onClick={() => setTheme('light')}
                className={`flex flex-col items-center gap-2 rounded-2xl border p-3 md:p-4 text-xs sm:text-sm md:text-base font-extrabold transition active:scale-95 ${
                  theme === 'light'
                    ? 'border-pink-500 bg-pink-100/80 text-pink-950 dark:bg-pink-950/80 dark:border-pink-500 dark:text-pink-200 shadow-sm'
                    : 'border-pink-200 bg-pink-50/40 text-slate-600 hover:bg-pink-100/50 dark:border-pink-900 dark:bg-pink-950/30 dark:text-pink-300'
                }`}
              >
                <Sun className="h-5 w-5 md:h-6 md:w-6 text-amber-500" />
                <span>מצב יום</span>
              </button>

              <button
                type="button"
                onClick={() => setTheme('dark')}
                className={`flex flex-col items-center gap-2 rounded-2xl border p-3 md:p-4 text-xs sm:text-sm md:text-base font-extrabold transition active:scale-95 ${
                  theme === 'dark'
                    ? 'border-pink-500 bg-pink-100/80 text-pink-950 dark:bg-pink-950/80 dark:border-pink-500 dark:text-pink-200 shadow-sm'
                    : 'border-pink-200 bg-pink-50/40 text-slate-600 hover:bg-pink-100/50 dark:border-pink-900 dark:bg-pink-950/30 dark:text-pink-300'
                }`}
              >
                <Moon className="h-5 w-5 md:h-6 md:w-6 text-pink-300" />
                <span>מצב לילה</span>
              </button>
            </div>
          </div>

          {/* פירוט חוקי העבודה */}
          <div className="rounded-3xl border border-pink-800/40 bg-gradient-to-br from-pink-950 via-[#3d0a27] to-slate-950 p-5 sm:p-6 md:p-8 text-white shadow-xl shadow-pink-950/20">
            <div className="flex items-center gap-2.5 text-pink-300">
              <ShieldCheck className="h-5 w-5 md:h-6 md:w-6" />
              <h3 className="text-sm sm:text-base md:text-lg font-black">חוקי העבודה המובנים במערכת</h3>
            </div>
            <ul className="mt-3 space-y-2 text-xs sm:text-sm md:text-base text-pink-100/90">
              <li>• שבת וחגי ישראל מזוהים אוטומטית: 150% בסיס, 175% שעתיים נוספות ראשונות, 200% מהשעה השלישית.</li>
              <li>• משמרת לילה (לפחות שעתיים בין 22:00 ל-06:00) וערבי שישי/חג מקוצרים אוטומטית לתקן 7 שעות.</li>
              <li>• כל הסכומים והשעות מעוגלים עד 2 ספרות אחרי הנקודה העשרונית.</li>
            </ul>
          </div>
        </div>
      </div>

      {/* מדריך הוספה למסך הבית כמו אפליקציה */}
      <div className="rounded-3xl border border-pink-300/80 bg-gradient-to-r from-pink-100/70 via-rose-50/50 to-pink-50 p-5 sm:p-6 md:p-7 shadow-sm dark:border-pink-800/60 dark:from-[#2e0f33] dark:via-[#240b28] dark:to-[#1a071d] transition-colors">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-500 to-rose-600 text-white shadow-md shadow-pink-500/30">
            <Smartphone className="h-6 w-6" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg md:text-xl font-black text-pink-950 dark:text-pink-100">
              התקנת האפליקציה במסך הבית של הטלפון 📱
            </h3>
            <p className="text-xs sm:text-sm md:text-base text-pink-800 dark:text-pink-300 font-medium">
              כדי שהאתר ייפתח כמו אפליקציה אמיתית במסך מלא עם האייקון הנסיכותי החדש:
            </p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm md:text-base text-slate-700 dark:text-pink-200">
          <div className="rounded-2xl border border-pink-200/80 bg-white/90 p-4 shadow-sm dark:border-pink-900/60 dark:bg-[#1f0a25]">
            <strong className="block text-pink-900 dark:text-pink-300 font-extrabold mb-1">
              🍎 באייפון (Safari):
            </strong>
            <span>לחצי על כפתור השיתוף בתחתית המסך (<bdi dir="ltr">Share ⎋</bdi>) ולאחר מכן בחרי <strong>"הוסף למסך הבית" (Add to Home Screen)</strong>.</span>
          </div>

          <div className="rounded-2xl border border-pink-200/80 bg-white/90 p-4 shadow-sm dark:border-pink-900/60 dark:bg-[#1f0a25]">
            <strong className="block text-pink-900 dark:text-pink-300 font-extrabold mb-1">
              🤖 באנדרואיד (Chrome):
            </strong>
            <span>לחצי על 3 הנקודות בתפריט (<bdi dir="ltr">⋮</bdi>) ובחרי <strong>"התקן אפליקציה"</strong> או <strong>"הוסף למסך הבית"</strong>.</span>
          </div>
        </div>
      </div>

      {/* כפתור איפוס נתונים */}
      <button
        type="button"
        onClick={handleResetWithConfirm}
        className="flex w-full items-center justify-center gap-2 rounded-2xl border border-rose-200 bg-rose-50 py-3.5 md:py-4 text-xs sm:text-sm md:text-base font-extrabold text-rose-700 transition hover:bg-rose-100 active:scale-[0.99] dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-300 dark:hover:bg-rose-900/60"
      >
        <RotateCcw className="h-4 w-4 md:h-5 md:w-5" />
        <span>אפס את כל המשמרות וההגדרות</span>
      </button>
    </div>
  );
}
