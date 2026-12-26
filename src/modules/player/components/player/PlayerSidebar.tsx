import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Search,
  CalendarDays,
  MapPin,
  Users,
  Heart,
  Wallet,
  UserRound,
  Trophy,
} from "lucide-react";

const navigation = [
  {
    title: "MAIN MENU",
    items: [
      { label: "Dashboard", path: "/player/dashboard", icon: LayoutDashboard },
      { label: "Find Coaches", path: "/player/coaches", icon: Search },
      { label: "My Courses & Sessions", path: "/player/sessions", icon: CalendarDays },
      { label: "Book Venues", path: "/player/venues", icon: MapPin },
      { label: "Sports Clubs & My Roster", path: "/player/clubs", icon: Users },
    ],
  },
  {
    title: "MY ACCOUNT",
    items: [
      { label: "Saved Coaches", path: "/player/saved-coaches", icon: Heart },
      { label: "Payments & Loyalty", path: "/player/payments", icon: Wallet },
      { label: "My Profile & Verification", path: "/player/profile", icon: UserRound },
    ],
  },
];

function PlayerSidebar() {
  return (
    <aside className="player-sidebar">
      <div className="player-brand">
        <div className="player-brand-icon">
          <Trophy size={22} />
        </div>

        <div>
          <h2>SPORTEO</h2>
          <span>PLAYER PORTAL</span>
        </div>
      </div>

      <nav className="player-navigation">
        {navigation.map((group) => (
          <div className="player-nav-group" key={group.title}>
            <p className="player-nav-heading">{group.title}</p>

            {group.items.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `player-nav-link ${isActive ? "active" : ""}`
                  }
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </div>
        ))}
      </nav>

      <div className="player-sidebar-footer">
        <div className="player-status-dot" />
        <span>Player Account Active</span>
      </div>
    </aside>
  );
}

export default PlayerSidebar;