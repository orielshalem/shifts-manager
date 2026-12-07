import React, { useState } from 'react';
import { Crown, Share2, Check, Sun, Moon, Laptop, Calculator, ListOrdered, Settings, Sparkles } from 'lucide-react';

export default function Header({ activeTab, setActiveTab, shiftsCount = 0, theme, cycleTheme }) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const shareData = {
      title: 'רוני דוד המלכה 👑 — מחשבון משמרות ועמלות',
      text: 'מחשבון שכר משמרות, שעות נוספות ועמלות חכם לנסיכה רוני',
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {}
    }

    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {}
  };

  const getThemeIcon = () => {
    if (theme === 'dark') return <Moon className="h-4 w-4 md:h-5 md:w-5 text-pink-300" />;
    if (theme === 'light') return <Sun className="h-4 w-4 md:h-5 md:w-5 text-amber-300" />;
    return <Laptop className="h-4 w-4 md:h-5 md:w-5 text-pink-200" />;
  };

  const getThemeTitle = () => {
    if (theme === 'dark') return 'מצב לילה נסיכותי (לחץ לשינוי)';
    if (theme === 'light') return 'מצב יום נסיכותי (לחץ לשינוי)';
    return 'לפי מערכת (לחץ לשינוי)';
  };

  return (
    <header className="sticky top-0 z-30 border-b border-pink-800/40 bg-gradient-to-r from-pink-950 via-[#400925] to-slate-950 text-white shadow-lg shadow-pink-950/20 backdrop-blur dark:from-[#210925] dark:via-[#19061d] dark:to-[#120415] dark:border-pink-900/50">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 md:py-4">
        {/* לוגו וכותרת מוגדלים לדסקטופ */}
        <div className="flex items-center gap-3 md:gap-4">
          <div className="flex h-11 w-11 md:h-14 md:w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-300 via-pink-400 to-rose-500 text-white shadow-lg shadow-pink-500/30">
            <Crown className="h-6 w-6 md:h-8 md:w-8" strokeWidth={2.5} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl md:text-2xl lg:text-3xl font-black tracking-tight text-white flex items-center gap-1.5">
                <span>רוני דוד המלכה</span>
                <Sparkles className="h-4 w-4 md:h-5 md:w-5 text-pink-400" />
              </h1>
              <span className="hidden sm:inline-block rounded-full bg-pink-500/30 px-2.5 py-0.5 text-xs md:text-sm font-extrabold text-pink-200 border border-pink-400/40">
                PRINCESS PRO
              </span>
            </div>
            <p className="text-xs md:text-sm text-pink-200/90 font-medium">
              מעקב משמרות, שעות נוספות ועמלות
            </p>
          </div>
        </div>

        {/* ניווט דסקטופ מוגדל ונוח */}
        {setActiveTab && (
          <nav className="hidden md:flex items-center gap-2 rounded-2xl bg-black/30 p-1.5 border border-pink-800/40 backdrop-blur-md">
            <button
              type="button"
              onClick={() => setActiveTab('add')}
              className={`flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm lg:text-base font-extrabold transition-all ${
                activeTab === 'add'
                  ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-md shadow-pink-900/60 scale-[1.02]'
                  : 'text-pink-200 hover:text-white hover:bg-pink-900/40'
              }`}
            >
              <Calculator className="h-4 w-4 lg:h-5 lg:w-5" />
              <span>הזנת משמרת</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('history')}
              className={`flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm lg:text-base font-extrabold transition-all ${
                activeTab === 'history'
                  ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-md shadow-pink-900/60 scale-[1.02]'
                  : 'text-pink-200 hover:text-white hover:bg-pink-900/40'
              }`}
            >
              <ListOrdered className="h-4 w-4 lg:h-5 lg:w-5" />
              <span>משמרות ({shiftsCount})</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('settings')}
              className={`flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm lg:text-base font-extrabold transition-all ${
                activeTab === 'settings'
                  ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-md shadow-pink-900/60 scale-[1.02]'
                  : 'text-pink-200 hover:text-white hover:bg-pink-900/40'
              }`}
            >
              <Settings className="h-4 w-4 lg:h-5 lg:w-5" />
              <span>הגדרות</span>
            </button>
          </nav>
        )}

        {/* כפתורי פעולה מוגדלים */}
        <div className="flex items-center gap-2 md:gap-3">
          {/* כפתור החלפת ערכת נושא */}
          <button
            type="button"
            onClick={cycleTheme}
            title={getThemeTitle()}
            aria-label={getThemeTitle()}
            className="inline-flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-2xl bg-pink-950/60 text-pink-200 ring-1 ring-pink-700/50 transition hover:bg-pink-900/70 hover:text-white active:scale-95 shadow-sm"
          >
            {getThemeIcon()}
          </button>

          {/* כפתור שיתוף */}
          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 md:gap-2 rounded-2xl bg-gradient-to-r from-pink-600 to-rose-600 px-3.5 py-2 md:px-5 md:py-2.5 text-xs md:text-sm font-extrabold text-white ring-1 ring-pink-400/40 transition hover:brightness-110 active:scale-95 shadow-md shadow-pink-950/50"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-emerald-300" />
                <span className="text-emerald-200">הועתק</span>
              </>
            ) : (
              <>
                <Share2 className="h-4 w-4" />
                <span className="hidden sm:inline">שתף קישור</span>
                <span className="sm:hidden">שתף</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
