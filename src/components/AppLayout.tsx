import { Link, NavLink, Outlet } from 'react-router-dom';

const navItems = [
  { to: '/access', label: 'Access & Clubs (M1)' },
  { to: '/coaching', label: 'Coaching (M2)' },
  { to: '/venues', label: 'Venues (M3)' },
  { to: '/discover', label: 'Discover & AI (M4)' },
  { to: '/payments', label: 'Payments (M5)' },
];

export function AppLayout() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-[#0F3D5E] text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <Link to="/" className="text-xl font-extrabold tracking-tight">
            Sporteo
          </Link>
          <nav className="flex flex-wrap gap-2">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-md px-3 py-1.5 text-sm font-medium transition ${
                    isActive
                      ? 'bg-[#0D9488] text-white'
                      : 'text-slate-200 hover:bg-white/10'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8">
        <Outlet />
      </main>
    </div>
  );
}