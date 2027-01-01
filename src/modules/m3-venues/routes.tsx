import { Navigate, Route, Routes } from 'react-router-dom';
import { VenueDashboardShell } from './components/VenueDashboardShell';
import { VenueOperationsProvider } from './context/VenueOperationsProvider';
import { BookingCalendarPage } from './pages/BookingCalendarPage';
import { VenueDashboardPage } from './pages/VenueDashboardPage';
import { VenueProfilePage } from './pages/VenueProfilePage';
import { VenueSectionPlaceholderPage } from './pages/VenueSectionPlaceholderPage';
import './styles/venues.css';

export function M3VenuesRoutes() {
  return (
    <VenueOperationsProvider>
      <Routes>
        <Route element={<VenueDashboardShell />}>
          <Route index element={<VenueDashboardPage />} />
          <Route path="profiles" element={<VenueProfilePage />} />
          <Route path="calendar" element={<BookingCalendarPage />} />
          <Route
            path="maintenance"
            element={<VenueSectionPlaceholderPage title="Maintenance" />}
          />
          <Route
            path="revenue"
            element={<VenueSectionPlaceholderPage title="Revenue & Payouts" />}
          />
          <Route
            path="verification"
            element={<VenueSectionPlaceholderPage title="Profile & Verification" />}
          />
          <Route path="*" element={<Navigate to="/venues" replace />} />
        </Route>
      </Routes>
    </VenueOperationsProvider>
  );
}
