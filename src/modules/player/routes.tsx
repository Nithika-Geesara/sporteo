
import { Navigate, Route, Routes } from 'react-router-dom';

import PlayerLayout from './components/player/PlayerLayout';
import PlayerDashboard from './pages/player/PlayerDashboard';
import PlayerPayments from './pages/player/PlayerPayments';

export function PlayerRoutes() {
  return (
    <Routes>
      <Route element={<PlayerLayout />}>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<PlayerDashboard />} />
        <Route path="payments" element={<PlayerPayments />} />
        <Route path="*" element={<Navigate to="dashboard" replace />} />
      </Route>
    </Routes>
  );
}
