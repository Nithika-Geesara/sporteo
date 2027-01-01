import { useM2 } from '../context/useM2';

function formatLkr(value: number) {
  return `LKR ${value.toLocaleString('en-LK')}`;
}

export function EarningsPayoutsPage() {
  const { state, searchQuery } = useM2();

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const entries = state.earnings.filter(
    (entry) =>
      !normalizedQuery ||
      entry.description.toLowerCase().includes(normalizedQuery) ||
      entry.source.toLowerCase().includes(normalizedQuery),
  );

  const grossTotal = state.earnings.reduce((s, e) => s + e.grossLkr, 0);
  const feeTotal = state.earnings.reduce((s, e) => s + e.platformFeeLkr, 0);
  const netTotal = state.earnings.reduce((s, e) => s + e.netPayoutLkr, 0);
  const pendingTotal = state.earnings
    .filter((e) => e.status === 'Pending')
    .reduce((s, e) => s + e.netPayoutLkr, 0);

  const summary = [
    { label: 'Gross Revenue', value: formatLkr(grossTotal), note: '100% total bookings' },
    { label: 'Platform Fee (10%)', value: formatLkr(feeTotal), note: 'Managed by Module 5' },
    { label: 'Net Coach Payout (90%)', value: formatLkr(netTotal), note: 'Your share after split' },
    { label: 'Pending Settlement', value: formatLkr(pendingTotal), note: 'Next payout cycle' },
  ];

  return (
    <div className="flex flex-col gap-6">
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {summary.map((item) => (
          <div
            key={item.label}
            className="flex flex-col justify-between rounded-[14px] border border-[#263246] bg-[#111827] p-5"
          >
            <p className="text-[12px] text-[#96a4bb]">{item.label}</p>
            <p className="mt-3 text-[22px] font-bold text-[#f3f7ff]">{item.value}</p>
            <p className="mt-2 text-[11px] text-[#10b981]">{item.note}</p>
          </div>
        ))}
      </section>

      <section className="rounded-[16px] border border-[#263246] bg-[#111827] p-5 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-[18px] font-semibold text-[#f3f7ff]">Payout Ledger</h2>
            <p className="text-[12px] text-[#96a4bb]">
              Automated 10% platform / 90% coach split synced from Sporteo Payments (M5)
            </p>
          </div>
        </div>

        <div className="coach-portal-scroll overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left text-[13px]">
            <thead>
              <tr className="border-b border-[#263246] text-[11px] uppercase tracking-wider text-[#96a4bb]">
                <th className="py-3 pr-4">Date</th>
                <th className="py-3 pr-4">Booking</th>
                <th className="py-3 pr-4">Source</th>
                <th className="py-3 pr-4 text-right">Gross</th>
                <th className="py-3 pr-4 text-right">Fee (10%)</th>
                <th className="py-3 pr-4 text-right">Net (90%)</th>
                <th className="py-3 text-right">Status</th>
              </tr>
            </thead>
            <tbody>
              {entries.map((entry) => (
                <tr key={entry.id} className="border-b border-[#1c2638] text-[#f3f7ff]">
                  <td className="py-3.5 pr-4 text-[#96a4bb]">{entry.date}</td>
                  <td className="py-3.5 pr-4 font-medium">{entry.description}</td>
                  <td className="py-3.5 pr-4 text-[#96a4bb]">{entry.source}</td>
                  <td className="py-3.5 pr-4 text-right tabular-nums">
                    {formatLkr(entry.grossLkr)}
                  </td>
                  <td className="py-3.5 pr-4 text-right tabular-nums text-[#96a4bb]">
                    {formatLkr(entry.platformFeeLkr)}
                  </td>
                  <td className="py-3.5 pr-4 text-right font-semibold tabular-nums text-[#10b981]">
                    {formatLkr(entry.netPayoutLkr)}
                  </td>
                  <td className="py-3.5 text-right">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        entry.status === 'Paid'
                          ? 'bg-[#10b981]/15 text-[#10b981]'
                          : 'bg-[#f59e0b]/15 text-[#f59e0b]'
                      }`}
                    >
                      {entry.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
