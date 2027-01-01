import { Navigate, Route, Routes } from 'react-router-dom';

import { CoachLayout } from './components/CoachLayout';
import { M2Provider } from './context/M2Context';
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

export function M2CoachingRoutes() {
  return (
    <M2Provider>
      <Routes>
        <Route element={<CoachLayout />}>
          <Route index element={<Navigate to="/coaching/dashboard" replace />} />
          <Route path="dashboard" element={<CoachDashboardPage />} />
          <Route path="availability" element={<AvailabilityPage />} />
          <Route path="courses" element={<GroupCoursesPage />} />
          <Route path="courses/new" element={<CreateCoursePage />} />
          <Route path="sessions" element={<SessionsPage />} />
          <Route path="attendance" element={<AttendanceReviewsPage />} />
          <Route path="invites" element={<ClubInvitesPage />} />
          <Route path="earnings" element={<EarningsPayoutsPage />} />
          <Route path="profile" element={<CoachProfilePage />} />
          <Route path="verification" element={<VerificationCenterPage />} />
          <Route path="*" element={<Navigate to="/coaching/dashboard" replace />} />
        </Route>
      </Routes>
    </M2Provider>
  );
}
