import { Route, Routes } from 'react-router-dom';

export function M1AccessRoutes() {
  return (
    <Routes>
      <Route
        index
        element={
          <div className="rounded-lg border bg-white p-6 shadow-sm">
            <h1 className="text-2xl font-bold text-[#0F3D5E]">
              Module 1 — User Access, NIC Verification &amp; Clubs
            </h1>
            <p className="mt-2 text-slate-600">Owner: N G Rangodage (245082F)</p>
          </div>
        }
      />
      {/* Add /login, /register, /nic-upload, /admin/verifications, /clubs here */}
    </Routes>
  );
}