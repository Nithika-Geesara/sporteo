import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';

import { CoachNavbar } from './CoachNavbar';
import { CoachSidebar } from './CoachSidebar';
import '../styles/coach.css';

export function CoachLayout() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="coach-portal-shell flex min-h-screen w-full bg-[#090d16] text-[#f3f7ff]">
      <CoachSidebar mobileOpen={mobileOpen} onCloseMobile={() => setMobileOpen(false)} />

      <div className="flex min-w-0 flex-1 flex-col px-4 py-[18px] sm:px-6 lg:px-7">
        <div className="mx-auto flex w-full max-w-[1000px] flex-1 flex-col gap-6">
          <CoachNavbar onOpenMobile={() => setMobileOpen(true)} />

          <main className="flex-1 pb-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={location.pathname}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
              >
                <Outlet />
              </motion.div>
            </AnimatePresence>
          </main>
        </div>
      </div>
    </div>
  );
}
