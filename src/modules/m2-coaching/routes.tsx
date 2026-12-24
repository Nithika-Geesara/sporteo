import { Route, Routes } from 'react-router-dom';

export function M2CoachingRoutes() {
  return (
    <Routes>
      <Route
        index
        element={
          <div className="rounded-lg border bg-white p-6 shadow-sm">
            <h1 className="text-2xl font-bold text-[#0F3D5E]">
              Module 2 — Coaching Services, Courses &amp; Scheduling
            </h1>
            <p className="mt-2 text-slate-600">Owner: JBAN Lakvindu (245128E)</p>
          </div>
        }
      />
    </Routes>
  );
}