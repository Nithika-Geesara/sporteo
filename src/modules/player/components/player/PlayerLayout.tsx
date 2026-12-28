import { Outlet, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

import PlayerSidebar from "./PlayerSidebar";
import PlayerNavbar from "./PlayerNavbar";

import "../../styles/player.css";

function PlayerLayout() {
  const location = useLocation();

  return (
    <div className="player-layout">
      <PlayerSidebar />

      <div className="player-main">
        <PlayerNavbar />

        <main className="player-content">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.25 }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

export default PlayerLayout;