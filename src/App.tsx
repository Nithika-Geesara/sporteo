
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';

import { AppLayout } from './components/AppLayout';
import { M1AccessRoutes } from './modules/m1-access/routes';
import { M2CoachingRoutes } from './modules/m2-coaching/routes';
import { M3VenuesRoutes } from './modules/m3-venues/routes';
import { M4SearchRoutes } from './modules/m4-search/routes';
import { M5PaymentsRoutes } from './modules/m5-payments/routes';
import { PlayerRoutes } from './modules/player/routes';
import { LandingPage } from './pages/LandingPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />

        {/* Independent Player & Coach Portals */}
        <Route path="/player/*" element={<PlayerRoutes />} />
        <Route path="/coaching/*" element={<M2CoachingRoutes />} />

        {/* Shared application modules */}
        <Route element={<AppLayout />}>
          <Route path="/access/*" element={<M1AccessRoutes />} />
          <Route path="/venues/*" element={<M3VenuesRoutes />} />
          <Route path="/discover/*" element={<M4SearchRoutes />} />
          <Route path="/payments/*" element={<M5PaymentsRoutes />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
