import { Route, Routes } from 'react-router-dom';

export function M4SearchRoutes() {
  return (
    <Routes>
      <Route
        index
        element={
          <div className="rounded-lg border bg-white p-6 shadow-sm">
            <h1 className="text-2xl font-bold text-[#0F3D5E]">
              Module 4 — Coach Discovery, AI Assistant &amp; Notifications
            </h1>
            <p className="mt-2 text-slate-600">Owner: WMSD Weerasingha (245115R)</p>
          </div>
        }
      />
    </Routes>
  );
}