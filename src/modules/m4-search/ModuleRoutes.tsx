import { Link, Navigate, Route, Routes } from 'react-router-dom';
import { DiscoverCoachPage } from './pages/DiscoverCoachPage';
import { SavedCoachesPage } from './pages/SavedCoachesPage';

function SiblingModulePlaceholder({
  moduleId,
  owner,
  title,
}: {
  moduleId: string;
  owner: string;
  title: string;
}) {
  return (
    <div className="rounded-[16px] border border-[#263246] bg-[#172234] p-8">
      <span className="rounded bg-[#10b981]/15 px-2.5 py-1 text-xs font-bold text-[#10b981]">
        {moduleId} · Owned by {owner}
      </span>
      <h2 className="mt-3 text-xl font-bold text-[#f3f7ff]">{title}</h2>
      <p className="mt-2 max-w-xl text-sm text-[#96a4bb]">
        Per the Sporteo Execution Playbook, this route belongs to {moduleId}. When
        merged into <code className="text-[#10b981]">develop</code>, your
        teammate&apos;s <code className="text-[#10b981]">&lt;ModuleRoutes /&gt;</code>{' '}
        renders here.
      </p>
      <Link
        to="/coaches"
        className="mt-5 inline-flex h-[42px] items-center rounded-[8px] bg-[#10b981] px-5 text-sm font-semibold text-[#090d16]"
      >
        Back to Discover Coach (M4)
      </Link>
    </div>
  );
}

/**
 * Single exported Module 4 router block so src/App.tsx only imports <M4Routes />
 * (Playbook Section 2: Shared-File Coordination Rules).
 */
export function ModuleRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/coaches" replace />} />
      <Route path="/coaches" element={<DiscoverCoachPage />} />
      <Route path="/saved-coaches" element={<SavedCoachesPage />} />

      {/* Sibling module placeholders for standalone Module 4 sandbox testing */}
      <Route
        path="/courses"
        element={
          <SiblingModulePlaceholder
            moduleId="Module 2"
            owner="JBAN Lakvindu"
            title="Coaching Courses & 1-on-1 Scheduling"
          />
        }
      />
      <Route
        path="/venues"
        element={
          <SiblingModulePlaceholder
            moduleId="Module 3"
            owner="KPVM Pathirana"
            title="Venue Reservations & Match Coordination"
          />
        }
      />
      <Route
        path="/clubs"
        element={
          <SiblingModulePlaceholder
            moduleId="Module 1"
            owner="N G Rangodage"
            title="Sports Clubs & Official Roster"
          />
        }
      />
      <Route
        path="/payments"
        element={
          <SiblingModulePlaceholder
            moduleId="Module 5"
            owner="AMT Mandinu"
            title="Payments, 10% Split & Loyalty"
          />
        }
      />
      <Route
        path="/profile"
        element={
          <SiblingModulePlaceholder
            moduleId="Module 1"
            owner="N G Rangodage"
            title="My Profile & NIC Verification"
          />
        }
      />
      <Route path="*" element={<Navigate to="/coaches" replace />} />
    </Routes>
  );
}
