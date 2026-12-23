import { Route, Routes } from 'react-router-dom';

export function M3VenuesRoutes() {
  return (
    <Routes>
      <Route
        index
        element={
          <div className="rounded-lg border bg-white p-6 shadow-sm">
            <h1 className="text-2xl font-bold text-[#0F3D5E]">
              Module 3 — Venue Reservations &amp; Match Coordination
            </h1>
            <p className="mt-2 text-slate-600">Owner: KPVM Pathirana (245073E)</p>
          </div>
        }
      />
    </Routes>
  );
}