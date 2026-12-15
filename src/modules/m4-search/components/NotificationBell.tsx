import { useEffect, useRef, useState } from 'react';
import { CheckCheck, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useM4State } from '../context/M4StateContext';
import type { AlertModule } from '../types';

const MODULE_BADGE_COLORS: Record<AlertModule, string> = {
  M1: 'bg-sky-500/20 text-sky-300 border-sky-500/40',
  M2: 'bg-[#10b981]/20 text-[#10b981] border-[#10b981]/40',
  M3: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
  M4: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40',
  M5: 'bg-purple-500/20 text-purple-300 border-purple-500/40',
};

export function NotificationBell() {
  const [open, setOpen] = useState(false);
  const { alerts, unreadAlertCount, markAlertRead, markAllAlertsRead } =
    useM4State();
  const containerRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    if (open) document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, [open]);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Toggle cross-module notifications"
        className="relative flex h-[38px] w-[38px] items-center justify-center rounded-lg border border-transparent transition hover:border-[#263246] hover:bg-[#172234]"
      >
        <img
          src="/assets/m4/notification-unread.svg"
          alt="Notifications"
          width={35}
          height={35}
          className="h-[30px] w-[30px]"
        />
        {unreadAlertCount > 0 && (
          <span className="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#10b981] px-1 text-[10px] font-bold text-[#090d16]">
            {unreadAlertCount}
          </span>
        )}
      </button>

      {open && (
        <div
          className="absolute right-0 top-[52px] z-50 w-[357px] max-w-[92vw] rounded-[32px] border-2 border-[#10b981] bg-[#111828] p-3 shadow-2xl"
          role="dialog"
          aria-label="Notifications feed"
        >
          <div className="mb-2.5 flex items-center justify-between px-3 pt-1">
            <div>
              <h4 className="text-sm font-bold text-[#f3f7ff]">
                Activity Alerts (M1–M5)
              </h4>
              <p className="text-[11px] text-[#96a4bb]">
                {unreadAlertCount} unread updates
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              {unreadAlertCount > 0 && (
                <button
                  type="button"
                  onClick={markAllAlertsRead}
                  className="inline-flex items-center gap-1 rounded-full border border-[#263246] bg-[#090d16] px-2.5 py-1 text-[11px] font-medium text-[#10b981] hover:border-[#10b981]"
                >
                  <CheckCheck className="h-3 w-3" />
                  <span>Read all</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close notifications"
                className="rounded-full p-1 text-[#96a4bb] hover:text-[#f3f7ff]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="max-h-[300px] space-y-2 overflow-y-auto pr-0.5">
            {alerts.map((alert, idx) => (
              <button
                key={alert.id}
                type="button"
                onClick={() => {
                  markAlertRead(alert.id);
                  if (alert.actionRoute) {
                    navigate(alert.actionRoute);
                    setOpen(false);
                  }
                }}
                className={`w-full border text-left transition ${
                  idx === 0
                    ? 'rounded-b-[12px] rounded-t-[22px]'
                    : 'rounded-[12px]'
                } ${
                  alert.read
                    ? 'border-[#263246]/60 bg-[#090d16]/70 opacity-75'
                    : 'border-[#10b981]/50 bg-[#090d16]'
                } px-3.5 py-3 hover:border-[#10b981]`}
              >
                <div className="mb-1 flex items-center justify-between gap-2">
                  <span
                    className={`rounded border px-1.5 py-0.5 text-[10px] font-bold ${
                      MODULE_BADGE_COLORS[alert.module]
                    }`}
                  >
                    {alert.module}
                  </span>
                  <span className="text-[10px] text-[#96a4bb]">
                    {alert.timestamp}
                  </span>
                </div>
                <p className="text-[14px] italic leading-snug text-white">
                  {alert.message}
                </p>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
