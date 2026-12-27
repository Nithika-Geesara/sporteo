
import { Bell, Search, ChevronDown } from "lucide-react";
import { useLocation } from "react-router-dom";

function PlayerNavbar() {
  const location = useLocation();

  const pageDetails: Record<string, { title: string; subtitle: string }> = {
    "/player/dashboard": {
      title: "Player Dashboard",
      subtitle: "Manage your sports journey",
    },
    "/player/coaches": {
      title: "Find Coaches",
      subtitle: "Discover and connect with verified sports coaches",
    },
    "/player/sessions": {
      title: "My Courses & Sessions",
      subtitle: "Track upcoming bookings and training history",
    },
    "/player/venues": {
      title: "Book Venues",
      subtitle: "Discover and reserve sports grounds and courts",
    },
    "/player/clubs": {
      title: "Sports Clubs & My Roster",
      subtitle: "Explore clubs, applications, and team schedules",
    },
    "/player/saved-coaches": {
      title: "Saved Coaches",
      subtitle: "Review and manage your bookmarked coaches",
    },
    "/player/payments": {
      title: "Payments & Loyalty",
      subtitle: "Manage transactions, receipts, and rewards",
    },
    "/player/profile": {
      title: "My Profile & Verification",
      subtitle: "Manage your account details and verification tasks",
    },
  };

  const currentPage = location.pathname.endsWith("/book")
    ? {
        title: "Book Coaching Session",
        subtitle: "Select session type, duration, date, and available time",
      }
    : location.pathname.startsWith("/player/coaches/bookings/")
      ? {
          title: "Booking Confirmation",
          subtitle: "Track coach confirmation status and M5 payment readiness",
        }
      : (pageDetails[location.pathname] ?? {
          title: "Player Portal",
          subtitle: "Manage your sports journey",
        });

  return (
    <header className="player-navbar">
      <div className="player-navbar-heading">
        <h2>{currentPage.title}</h2>
        <p>{currentPage.subtitle}</p>
      </div>

      <div className="player-navbar-actions">
        <div className="player-search">
          <Search size={17} />
          <input
            type="text"
            aria-label="Search player portal"
            placeholder="Search resources, members, bookings..."
          />
        </div>

        <button
          type="button"
          className="player-navbar-icon"
          aria-label="Notifications"
        >
          <Bell size={19} />
          <span className="player-notification-dot" />
        </button>

        <div className="player-navbar-divider" />

        <button type="button" className="player-profile">
          <div className="player-avatar">TM</div>

          <div className="player-profile-info">
            <strong>Player Name</strong>
            <span>Player Account</span>
          </div>

          <ChevronDown size={16} />
        </button>
      </div>
    </header>
  );
}

export default PlayerNavbar;
