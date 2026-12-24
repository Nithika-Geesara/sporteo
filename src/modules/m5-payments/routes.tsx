import { Route, Routes } from 'react-router-dom';

export function M5PaymentsRoutes() {
  return (
    <Routes>
      <Route
        index
        element={
          <div className="rounded-lg border bg-white p-6 shadow-sm">
            <h1 className="text-2xl font-bold text-[#0F3D5E]">
              Module 5 — Payments, Commissions, Refunds &amp; Reporting
            </h1>
            <p className="mt-2 text-slate-600">Owner: AMT Mandinu (245062U)</p>
          </div>
        }
      />
    </Routes>
  );
}