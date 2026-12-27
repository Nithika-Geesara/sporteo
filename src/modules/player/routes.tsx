
import { Navigate, Route, Routes } from 'react-router-dom';

import PlayerLayout from './components/player/PlayerLayout';
import BookingConfirmation from './pages/player/BookingConfirmation';
import CoachBooking from './pages/player/CoachBooking';
import FindCoaches from './pages/player/FindCoaches';
import PlayerDashboard from './pages/player/PlayerDashboard';
import PlayerPayments from './pages/player/PlayerPayments';
import SavedCoaches from './pages/player/SavedCoaches';

export function PlayerRoutes() {
  return (
    <Routes>
      <Route element={<PlayerLayout />}>
        <Route
          index
          element={<Navigate to="/player/dashboard" replace />}
        />
        <Route path="dashboard" element={<PlayerDashboard />} />
        <Route path="coaches" element={<FindCoaches />} />
        <Route path="saved-coaches" element={<SavedCoaches />} />
        <Route path="coaches/:coachId/book" element={<CoachBooking />} />
        <Route
          path="coaches/bookings/:bookingId"
          element={<BookingConfirmation />}
        />
        <Route path="payments" element={<PlayerPayments />} />
        <Route
          path="*"
          element={<Navigate to="/player/dashboard" replace />}
        />
      </Route>
    </Routes>
  );
}
