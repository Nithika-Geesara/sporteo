import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AppLayout } from './components/AppLayout';
import { M1AccessRoutes } from './modules/m1-access/routes';
import { M2CoachingRoutes } from './modules/m2-coaching/routes';
import { M3VenuesRoutes } from './modules/m3-venues/routes';
import { M4SearchRoutes } from './modules/m4-search/routes';
import { M5PaymentsRoutes } from './modules/m5-payments/routes';

function HomePage() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
      <h1 className="text-3xl font-extrabold text-[#0F3D5E]">Welcome to Sporteo</h1>
      <p className="mt-2 text-slate-600">
        Island-wide Sports Resource &amp; Hub Platform — select a module in the top bar to begin.
      </p>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/access/*" element={<M1AccessRoutes />} />
          <Route path="/coaching/*" element={<M2CoachingRoutes />} />
          <Route path="/venues/*" element={<M3VenuesRoutes />} />
          <Route path="/discover/*" element={<M4SearchRoutes />} />
          <Route path="/payments/*" element={<M5PaymentsRoutes />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}