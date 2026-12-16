import { Navigate, Route, Routes } from 'react-router-dom';
import { CoachShell } from './components/CoachShell';
import { M2StateProvider } from './context/M2StateContext';
import { AttendanceReviewsPage } from './pages/AttendanceReviewsPage';
import { AvailabilityPage } from './pages/AvailabilityPage';
import { ClubInvitesPage } from './pages/ClubInvitesPage';
import { CoachDashboardPage } from './pages/CoachDashboardPage';
import { CoachProfilePage } from './pages/CoachProfilePage';
import { CreateCoursePage } from './pages/CreateCoursePage';
import { EarningsPayoutsPage } from './pages/EarningsPayoutsPage';
import { GroupCoursesPage } from './pages/GroupCoursesPage';
import { SessionsPage } from './pages/SessionsPage';
import { VerificationCenterPage } from './pages/VerificationCenterPage';

export function ModuleRoutes() {
  return (
    <M2StateProvider>
      <CoachShell>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard/coach" replace />} />
          <Route path="/dashboard/coach" element={<CoachDashboardPage />} />
          <Route
            path="/dashboard/coach/availability"
            element={<AvailabilityPage />}
          />
          <Route path="/dashboard/coach/courses" element={<GroupCoursesPage />} />
          <Route
            path="/dashboard/coach/courses/new"
            element={<CreateCoursePage />}
          />
          <Route path="/dashboard/coach/sessions" element={<SessionsPage />} />
          <Route
            path="/dashboard/coach/attendance"
            element={<AttendanceReviewsPage />}
          />
          <Route path="/dashboard/coach/invites" element={<ClubInvitesPage />} />
          <Route
            path="/dashboard/coach/earnings"
            element={<EarningsPayoutsPage />}
          />
          <Route path="/dashboard/coach/profile" element={<CoachProfilePage />} />
          <Route
            path="/dashboard/coach/verification"
            element={<VerificationCenterPage />}
          />
          <Route
            path="*"
            element={<Navigate to="/dashboard/coach" replace />}
          />
        </Routes>
      </CoachShell>
    </M2StateProvider>
  );
}
