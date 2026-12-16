import { ArrowUpRight, Wallet } from 'lucide-react';
import { useM2State } from '../context/useM2State';

export function EarningsPayoutsPage() {
  const { courses, sessions } = useM2State();

  const grossCourses = courses.reduce(
    (sum, c) => sum + c.enrolledSeats * c.priceLkr,
    0,
  );
  const grossSessions = sessions.reduce((sum, s) => sum + s.priceLkr, 0);
  const grossTotal = grossCourses + grossSessions;
  const platformFee = Math.round(grossTotal * 0.1);
  const netPayout = grossTotal - platformFee;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-[14px] border border-[#263246] bg-[#111827] p-5">
          <p className="text-[12px] text-[#96a4bb]">Gross Coaching Revenue</p>
          <p className="mt-2 text-[26px] font-bold text-[#f3f7ff]">
            LKR {grossTotal.toLocaleString()}
          </p>
        </div>

        <div className="rounded-[14px] border border-[#263246] bg-[#111827] p-5">
          <p className="text-[12px] text-[#96a4bb]">
            Sporteo Platform Fee (10%)
          </p>
          <p className="mt-2 text-[26px] font-bold text-[#f59e0b]">
            LKR {platformFee.toLocaleString()}
          </p>
        </div>

        <div className="rounded-[14px] border border-[#263246] bg-[#111827] p-5">
          <p className="text-[12px] text-[#96a4bb]">Coach Net Payout (90%)</p>
          <p className="mt-2 text-[26px] font-bold text-[#10b981]">
            LKR {netPayout.toLocaleString()}
          </p>
        </div>
      </div>

      <div className="rounded-[16px] border border-[#263246] bg-[#111827] p-6">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#172234] text-[#10b981]">
              <Wallet className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-[17px] font-bold text-[#f3f7ff]">
                90% Net Commission Split Breakdown
              </h2>
              <p className="text-[12px] text-[#96a4bb]">
                Synced with Module 5 PaymentOrder &amp; Commission Ledger during
                Sprint Integration
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1 rounded-lg border border-[#10b981]/50 bg-[#172234] px-3 py-1.5 text-[11px] font-bold text-[#10b981]">
            M5 Ledger Ready <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>

        <div className="mt-5 space-y-3">
          {courses.map((course) => {
            const gross = course.enrolledSeats * course.priceLkr;
            const net = Math.round(gross * 0.9);
            return (
              <div
                key={course.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-[12px] border border-[#263246] bg-[#172234] px-4 py-3 text-[13px]"
              >
                <div>
                  <p className="font-semibold text-[#f3f7ff]">{course.title}</p>
                  <p className="text-[12px] text-[#96a4bb]">
                    {course.enrolledSeats} enrolled × {course.priceLkr} LKR
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-[#10b981]">
                    LKR {net.toLocaleString()} net
                  </p>
                  <p className="text-[11px] text-[#96a4bb]">
                    Gross LKR {gross.toLocaleString()}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
